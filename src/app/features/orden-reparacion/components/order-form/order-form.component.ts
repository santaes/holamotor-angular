import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { FormArray, FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { RepairOrder } from '../../models/order.model';
import { OrderService } from '../../services/order.service';
import { InventoryService } from '../../../inventario/services/inventory.service';
import { InventoryItem } from '../../../inventario/models/inventory.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { StorageService } from '../../../../core/services/storage.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { merge, Subscription } from 'rxjs';
import { QuickCustomerDialogComponent } from '../../../../core/components/quick-customer-dialog/quick-customer-dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    TranslatePipe
  ],
  templateUrl: './order-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent implements OnInit, OnDestroy {
  orderForm: FormGroup;
  isEditMode = false;
  orderId: number | null = null;
  pageTitle = 'Nueva Orden de Reparación';

  private subs = new Subscription();

  constructor(
    private fb: FormBuilder,
    private storage: StorageService,
    private dialog: MatDialog,
    private settingsService: SettingsService,
    private router: Router,
    private route: ActivatedRoute,
    private orderService: OrderService,
    private inventoryService: InventoryService,
    private snackBar: MatSnackBar
  ) {
    this.orderForm = this.createForm();
    this.setupCustomerPicker();
  }

  ngOnInit(): void {
    this.inventoryService.getInventoryItems().subscribe(items => {
      this.inventoryItems = items;
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.orderId = +id;
      this.isEditMode = true;
      this.pageTitle = 'Editar Orden de Reparación';
      this.loadOrder(this.orderId);
    }
  }

  customers: any[] = [];
  vehicles: any[] = [];
  inventoryItems: InventoryItem[] = [];
  originalLabor: RepairOrder['labor'] = [];
  originalParts: RepairOrder['partesUsadas'] = [];

  private setupCustomerPicker(): void {
    this.customers = this.storage.getItem<any[]>('customers') || [];
    this.subs.add(this.storage.changes$.subscribe(key => {
      if (key === 'customers') {
        this.customers = this.storage.getItem<any[]>('customers') || [];
        const selected = this.customers.find(c => c.id === +this.orderForm.get('clienteId')?.value);
        this.vehicles = selected?.vehiculos || [];
      }
    }));
    this.subs.add(this.orderForm.get('clienteId')?.valueChanges.subscribe(id => {
      const customer = this.customers.find(c => c.id === +id);
      this.vehicles = customer?.vehiculos || [];
      if (customer) {
        this.orderForm.patchValue({ clienteNombre: `${customer.nombre} ${customer.apellido}` }, { emitEvent: false });
      }
    }));
    this.subs.add(this.orderForm.get('vehiculoId')?.valueChanges.subscribe(id => {
      const vehicle = this.vehicles.find(v => v.id === +id);
      if (vehicle) {
        this.orderForm.patchValue({ vehiculoInfo: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} · ${vehicle.placa}` }, { emitEvent: false });
      }
    }));
  }

  addCustomer(): void {
    this.dialog
      .open(QuickCustomerDialogComponent, { width: '560px', maxWidth: '95vw' })
      .afterClosed()
      .subscribe(customer => {
        if (!customer) {
          return;
        }
        this.customers = this.storage.getItem<any[]>('customers') || [];
        this.orderForm.patchValue({ clienteId: customer.id });
        if (customer.vehiculos?.length) {
          this.orderForm.patchValue({ vehiculoId: customer.vehiculos[0].id });
        }
        this.snackBar.open(t('Cliente creado y seleccionado'), t('Cerrar'), { duration: 3000 });
      });
  }

  createForm(): FormGroup {
    return this.fb.group({
      numeroOrden: ['', [Validators.required]],
      clienteId: ['', [Validators.required]],
      clienteNombre: ['', [Validators.required]],
      vehiculoId: ['', [Validators.required]],
      vehiculoInfo: ['', [Validators.required]],
      fechaIngreso: [new Date(), [Validators.required]],
      fechaEstimadaSalida: [''],
      fechaSalida: [''],
      estado: ['Pendiente', [Validators.required]],
      prioridad: ['Media', [Validators.required]],
      mecanicoAsignado: [''],
      mecanicoNombre: [''],
      descripcionProblema: ['', [Validators.required]],
      diagnostico: [''],
      trabajoRealizado: [''],
      costoEstimado: [0, [Validators.required, Validators.min(0)]],
      costoFinal: [0, [Validators.min(0)]],
      aprobadoPorCliente: [false],
      observaciones: [''],
      labor: this.fb.array([]),
      partesUsadas: this.fb.array([])
    });
  }

  get laborFormArray(): FormArray {
    return this.orderForm.get('labor') as FormArray;
  }

  get partsFormArray(): FormArray {
    return this.orderForm.get('partesUsadas') as FormArray;
  }

  addLaborEntry(): void {
    this.laborFormArray.push(this.fb.group({
      id: [null],
      mecanicoId: [this.orderForm.value.mecanicoAsignado || null, Validators.required],
      mecanicoNombre: [this.orderForm.value.mecanicoNombre || '', Validators.required],
      descripcion: ['', Validators.required],
      horas: [null, [Validators.required, Validators.min(0.25)]],
      tarifaPorHora: [0, [Validators.required, Validators.min(0)]],
      fecha: [new Date(), Validators.required]
    }));
  }

  removeLaborEntry(index: number): void {
    this.laborFormArray.removeAt(index);
  }

  addPartEntry(): void {
    this.partsFormArray.push(this.fb.group({
      id: [null],
      parteId: [null],
      nombre: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0)]],
      subtotal: [0]
    }));
  }

  removePartEntry(index: number): void {
    this.partsFormArray.removeAt(index);
  }

  selectInventoryPart(index: number): void {
    const control = this.partsFormArray.at(index);
    const parteId = Number(control.get('parteId')?.value);
    const item = this.inventoryItems.find(inventory => inventory.id === parteId);
    if (!item) {
      return;
    }
    control.patchValue({
      nombre: item.nombre,
      precioUnitario: item.precioVenta
    }, { emitEvent: false });
    this.updatePartSubtotal(index);
  }

  updatePartSubtotal(index: number): void {
    const control = this.partsFormArray.at(index);
    const cantidad = Number(control.get('cantidad')?.value) || 0;
    const precioUnitario = Number(control.get('precioUnitario')?.value) || 0;
    control.patchValue({ subtotal: cantidad * precioUnitario }, { emitEvent: false });
  }

  loadOrder(id: number): void {
    this.orderService.getOrderById(id).subscribe({
      next: (order) => {
        this.orderForm.patchValue({ ...order, labor: [], partesUsadas: [] });
        this.originalLabor = order.labor || [];
        this.originalParts = order.partesUsadas || [];
        (order.labor || []).forEach(labor => {
          this.laborFormArray.push(this.fb.group({
            id: [labor.id || null],
            mecanicoId: [labor.mecanicoId, Validators.required],
            mecanicoNombre: [labor.mecanicoNombre, Validators.required],
            descripcion: [labor.descripcion, Validators.required],
            horas: [labor.horas, [Validators.required, Validators.min(0.25)]],
            tarifaPorHora: [labor.tarifaPorHora, [Validators.required, Validators.min(0)]],
            fecha: [new Date(labor.fecha), Validators.required]
          }));
        });
        (order.partesUsadas || []).forEach(part => {
          this.partsFormArray.push(this.fb.group({
            id: [part.id || null],
            parteId: [part.parteId || null],
            nombre: [part.nombre, Validators.required],
            cantidad: [part.cantidad, [Validators.required, Validators.min(1)]],
            precioUnitario: [part.precioUnitario, [Validators.required, Validators.min(0)]],
            subtotal: [part.subtotal || 0]
          }));
        });
      },
      error: (error) => {
        console.error('Error loading order:', error);
        this.snackBar.open(t('Error al cargar orden'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  onSubmit(): void {
    if (this.orderForm.valid) {
      const order: RepairOrder = {
        ...this.orderForm.value,
        fechaIngreso: new Date(this.orderForm.value.fechaIngreso),
        fechaEstimadaSalida: this.orderForm.value.fechaEstimadaSalida ? new Date(this.orderForm.value.fechaEstimadaSalida) : undefined,
        fechaSalida: this.orderForm.value.fechaSalida ? new Date(this.orderForm.value.fechaSalida) : undefined,
        labor: this.laborFormArray.getRawValue().map((labor: Record<string, any>) => ({
          ...labor,
          id: labor.id || undefined,
          mecanicoId: Number(labor.mecanicoId),
          horas: Number(labor.horas),
          tarifaPorHora: Number(labor.tarifaPorHora),
          subtotal: Number(labor.horas) * Number(labor.tarifaPorHora),
          fecha: new Date(labor.fecha)
        })),
        partesUsadas: this.partsFormArray.getRawValue().map((part: Record<string, any>) => ({
          ...part,
          id: part.id || undefined,
          parteId: Number(part.parteId) || 0,
          cantidad: Number(part.cantidad),
          precioUnitario: Number(part.precioUnitario),
          subtotal: Number(part.cantidad) * Number(part.precioUnitario)
        }))
      };

      if (this.isEditMode && this.orderId) {
        this.orderService.updateOrder(this.orderId, order).subscribe({
          next: () => {
            this.snackBar.open(t('Orden actualizada exitosamente'), t('Cerrar'), { duration: 3000 });
            this.router.navigate(['/ordenes']);
          },
          error: (error) => {
            console.error('Error updating order:', error);
            this.snackBar.open(t('Error al actualizar orden'), t('Cerrar'), { duration: 3000 });
          }
        });
      } else {
        this.orderService.createOrder(order).subscribe({
          next: () => {
            this.snackBar.open(t('Orden creada exitosamente'), t('Cerrar'), { duration: 3000 });
            this.router.navigate(['/ordenes']);
          },
          error: (error) => {
            console.error('Error creating order:', error);
            this.snackBar.open(t('Error al crear orden'), t('Cerrar'), { duration: 3000 });
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/ordenes']);
  }

  getErrorMessage(field: string): string {
    const control = this.orderForm.get(field);
    if (control?.hasError('required')) {
      return t('Este campo es requerido');
    }
    if (control?.hasError('min')) {
      return t('Valor mínimo es 0');
    }
    return '';
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
