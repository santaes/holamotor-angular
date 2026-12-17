import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription } from 'rxjs';
import { InvoiceItem, Quote, QuoteItem } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { StorageService } from '../../../../core/services/storage.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { InvoiceItemDialogComponent } from '../invoice-item-dialog/invoice-item-dialog.component';
import { Customer, Vehicle } from '../../../cliente/models/customer.model';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { t } from '../../../../core/i18n/i18n';

@Component({
  selector: 'app-quote-form',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatTooltipModule,
    TranslatePipe,
    MoneyPipe],
  templateUrl: './quote-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./quote-form.component.css']
})
export class QuoteFormComponent implements OnInit, OnDestroy {
  quoteForm: FormGroup;
  isEditMode = false;
  quoteId: number | null = null;
  pageTitle = 'Nuevo Presupuesto';
  quoteNumber = '';

  customers: Customer[] = [];
  vehicles: Vehicle[] = [];
  items: QuoteItem[] = [];

  subtotal = 0;
  impuestos = 0;
  total = 0;

  private subs = new Subscription();

  constructor(
    private fb: FormBuilder,
    private storage: StorageService,
    private dialog: MatDialog,
    private settingsService: SettingsService,
    private router: Router,
    private route: ActivatedRoute,
    private billingService: BillingService,
    private snackBar: MatSnackBar
  ) {
    this.quoteForm = this.createForm();
    this.setupCustomerPicker();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.quoteId = +id;
      this.isEditMode = true;
      this.pageTitle = 'Editar Presupuesto';
      this.loadQuote(this.quoteId);
    }
  }

  private createForm(): FormGroup {
    const today = new Date();
    const validUntil = new Date(today.getTime() + 15 * 24 * 60 * 60 * 1000);
    return this.fb.group({
      clienteId: [null],
      clienteNombre: [''],
      clienteTelefono: [''],
      clienteEmail: [''],
      vehiculoId: [null],
      vehiculoInfo: [''],
      fechaEmision: [today, [Validators.required]],
      fechaValidoHasta: [validUntil, [Validators.required]],
      estado: ['Borrador', [Validators.required]],
      descuento: [0, [Validators.required, Validators.min(0)]],
      notas: ['']
    });
  }

  private setupCustomerPicker(): void {
    this.customers = this.storage.getItem<Customer[]>('customers') || [];
    this.subs.add(this.storage.changes$.subscribe(key => {
      if (key === 'customers') {
        this.customers = this.storage.getItem<Customer[]>('customers') || [];
      }
    }));

    this.subs.add(this.quoteForm.get('clienteId')?.valueChanges.subscribe(id => {
      const customer = this.customers.find(c => c.id === +id);
      this.vehicles = customer?.vehiculos || [];
      if (customer) {
        this.quoteForm.patchValue({
          clienteNombre: `${customer.nombre} ${customer.apellido || ''}`.trim(),
          clienteTelefono: customer.telefono || '',
          clienteEmail: customer.email || ''
        }, { emitEvent: false });
      } else {
        this.vehicles = [];
        this.quoteForm.patchValue({ vehiculoId: null }, { emitEvent: false });
      }
      this.quoteForm.get('vehiculoId')?.setValue(null, { emitEvent: false });
    }));

    this.subs.add(this.quoteForm.get('vehiculoId')?.valueChanges.subscribe(id => {
      if (id === null || id === undefined || id === '') {
        return;
      }
      const vehicle = this.vehicles.find(v => v.id === +id);
      if (vehicle) {
        this.quoteForm.patchValue({ vehiculoInfo: this.vehicleLabel(vehicle) }, { emitEvent: false });
      }
    }));

    this.subs.add(this.quoteForm.get('descuento')?.valueChanges.subscribe(() => {
      this.recalculateTotals();
    }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  vehicleLabel(vehicle: Vehicle): string {
    return [vehicle.marca, vehicle.modelo, vehicle.anio, vehicle.placa].filter(Boolean).join(' ');
  }

  loadQuote(id: number): void {
    this.billingService.getQuoteById(id).subscribe({
      next: (quote) => {
        this.quoteNumber = quote.numeroCotizacion || '';
        this.items = [...(quote.items || [])];
        this.quoteForm.patchValue({
          clienteId: quote.clienteId ?? null,
          clienteNombre: quote.clienteNombre || '',
          clienteTelefono: quote.clienteTelefono || '',
          clienteEmail: quote.clienteEmail || '',
          vehiculoId: quote.vehiculoId ?? null,
          vehiculoInfo: quote.vehiculoInfo || '',
          fechaEmision: quote.fechaEmision ? new Date(quote.fechaEmision) : new Date(),
          fechaValidoHasta: quote.fechaValidoHasta ? new Date(quote.fechaValidoHasta) : new Date(),
          estado: quote.estado,
          descuento: quote.descuento || 0,
          notas: quote.notas || ''
        });
        // Populate vehicle list for the selected customer
        if (quote.clienteId) {
          const customer = this.customers.find(c => c.id === quote.clienteId);
          this.vehicles = customer?.vehiculos || [];
        }
        this.recalculateTotals();
      },
      error: (error) => {
        console.error('Error loading quote:', error);
        this.snackBar.open(t('Error al cargar presupuesto'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  recalculateTotals(): void {
    const itemsSubtotal = this.items.reduce((sum, item) => sum + (item.subtotal || item.cantidad * item.precioUnitario || 0), 0);
    const descuento = Number(this.quoteForm.get('descuento')?.value) || 0;
    const taxRate = this.settingsService.value.taxRate;
    this.subtotal = Math.round(itemsSubtotal * 100) / 100;
    this.impuestos = Math.round(this.subtotal * taxRate) / 100;
    this.total = Math.max(0, Math.round((this.subtotal + this.impuestos - descuento) * 100) / 100);
  }

  addItem(): void {
    const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((item) => {
      if (item) {
        const quoteItem: QuoteItem = {
          ...item,
          id: this.items.length > 0 ? Math.max(...this.items.map(i => i.id || 0)) + 1 : 1,
          subtotal: item.cantidad * item.precioUnitario
        };
        this.items = [...this.items, quoteItem];
        this.recalculateTotals();
        this.snackBar.open(t('Posición agregada'), t('Cerrar'), { duration: 2000 });
      }
    });
  }

  editItem(index: number): void {
    const item = this.items[index];
    if (!item) return;
    const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: item
    });

    dialogRef.afterClosed().subscribe((updated: InvoiceItem) => {
      if (updated) {
        const items = [...this.items];
        items[index] = {
          ...updated,
          id: item.id,
          subtotal: updated.cantidad * updated.precioUnitario
        };
        this.items = items;
        this.recalculateTotals();
        this.snackBar.open(t('Posición actualizada'), t('Cerrar'), { duration: 2000 });
      }
    });
  }

  removeItem(index: number): void {
    if (!confirm(t('¿Eliminar esta posición del presupuesto?'))) return;
    this.items = this.items.filter((_, i) => i !== index);
    this.recalculateTotals();
    this.snackBar.open(t('Posición eliminada'), t('Cerrar'), { duration: 2000 });
  }

  onSubmit(): void {
    this.saveQuote(false);
  }

  printQuote(): void {
    this.saveQuote(true);
  }

  private saveQuote(printAfter: boolean): void {
    if (!this.quoteForm.valid) {
      this.quoteForm.markAllAsTouched();
      this.snackBar.open(t('Completa los datos del presupuesto'), t('Cerrar'), { duration: 3000 });
      return;
    }

    const v = this.quoteForm.value;
    const quote: Quote = {
      numeroCotizacion: this.quoteNumber,
      clienteId: v.clienteId ? +v.clienteId : undefined,
      clienteNombre: (v.clienteNombre || '').trim() || undefined,
      clienteTelefono: (v.clienteTelefono || '').trim() || undefined,
      clienteEmail: (v.clienteEmail || '').trim() || undefined,
      vehiculoId: v.vehiculoId ? +v.vehiculoId : undefined,
      vehiculoInfo: (v.vehiculoInfo || '').trim() || undefined,
      fechaEmision: new Date(v.fechaEmision),
      fechaValidoHasta: new Date(v.fechaValidoHasta),
      estado: v.estado,
      subtotal: this.subtotal,
      impuestos: this.impuestos,
      descuento: Number(v.descuento) || 0,
      total: this.total,
      notas: v.notas || undefined,
      items: this.items
    };

    const onSaved = (saved?: Quote) => {
      this.snackBar.open(
        printAfter
          ? t('Presupuesto guardado. Abriendo impresión...')
          : t(this.isEditMode ? 'Presupuesto actualizado exitosamente' : 'Presupuesto creado exitosamente'),
        t('Cerrar'),
        { duration: 3000 }
      );
      if (printAfter && saved?.id !== undefined) {
        this.router.navigate(['/facturacion/cotizaciones', saved.id], { queryParams: { print: true } });
      } else {
        this.router.navigate(['/facturacion/cotizaciones']);
      }
    };

    if (this.isEditMode && this.quoteId !== null) {
      this.billingService.updateQuote(this.quoteId, quote).subscribe({
        next: (saved) => onSaved(saved),
        error: (error) => {
          console.error('Error updating quote:', error);
          this.snackBar.open(t('Error al actualizar presupuesto'), t('Cerrar'), { duration: 3000 });
        }
      });
    } else {
      this.billingService.createQuote(quote).subscribe({
        next: (saved) => onSaved(saved),
        error: (error) => {
          console.error('Error creating quote:', error);
          this.snackBar.open(t('Error al crear presupuesto'), t('Cerrar'), { duration: 3000 });
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/facturacion/cotizaciones']);
  }

  getErrorMessage(field: string): string {
    const control = this.quoteForm.get(field);
    if (control?.hasError('required')) {
      return t('Este campo es requerido');
    }
    if (control?.hasError('min')) {
      return t('Valor mínimo es 0');
    }
    return '';
  }
}
