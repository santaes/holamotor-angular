import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { Payment, RepairOrder, OrderLabor, OrderPart } from '../../models/order.model';
import { InventoryService } from '../../../inventario/services/inventory.service';
import { InventoryItem } from '../../../inventario/models/inventory.model';
import { InvoicePaymentDialogComponent } from '../../../facturacion/components/invoice-payment-dialog/invoice-payment-dialog.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTabsModule,
    MatChipsModule,
    TranslatePipe,
    MoneyPipe,
    MatProgressSpinnerModule,
    MatTableModule],
  templateUrl: './order-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {
  order: RepairOrder | null = null;
  isLoading = true;
  selectedTab = 0;
  laborForm: FormGroup;
  partForm: FormGroup;
  inventoryItems: InventoryItem[] = [];

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private orderService: OrderService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private inventoryService: InventoryService
  ) {
    this.laborForm = this.fb.group({
      mecanicoId: [null, [Validators.required, Validators.min(1)]],
      mecanicoNombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      horas: [null, [Validators.required, Validators.min(0.25)]],
      tarifaPorHora: [0, [Validators.required, Validators.min(0)]],
      fecha: [new Date().toISOString().slice(0, 10), Validators.required]
    });
    this.partForm = this.fb.group({
      parteId: [null],
      nombre: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.inventoryService.getInventoryItems().subscribe(items => {
      this.inventoryItems = items;
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadOrder(+id);
    }
  }

  loadOrder(id: number): void {
    this.isLoading = true;
    this.orderService.getOrderById(id).subscribe({
      next: (order) => {
        this.order = order;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading order:', error);
        this.snackBar.open(t('Error al cargar orden'), t('Cerrar'), { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  editOrder(): void {
    if (this.order?.id) {
      this.router.navigate(['/ordenes', this.order.id, 'edit']);
    }
  }

  deleteOrder(): void {
    if (!this.order?.id || !confirm(t('¿Eliminar esta orden de reparación?'))) return;
    this.orderService.deleteOrder(this.order.id).subscribe({
      next: () => {
        this.snackBar.open(t('Orden eliminada'), t('Cerrar'), { duration: 3000 });
        this.router.navigate(['/ordenes']);
      },
      error: () => {
        this.snackBar.open(t('Error al eliminar orden'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  approveOrder(): void {
    if (this.order?.id) {
      const orderId = this.order.id;
      this.orderService.approveOrder(orderId).subscribe({
        next: () => {
          this.snackBar.open(t('Orden aprobada'), t('Cerrar'), { duration: 3000 });
          this.loadOrder(orderId);
        },
        error: (error) => {
          console.error('Error approving order:', error);
          this.snackBar.open(t('Error al aprobar orden'), t('Cerrar'), { duration: 3000 });
        }
      });
    }
  }

  selectInventoryPart(): void {
    const parteId = Number(this.partForm.get('parteId')?.value);
    const item = this.inventoryItems.find(inventory => inventory.id === parteId);
    if (!item) {
      return;
    }
    this.partForm.patchValue({
      nombre: item.nombre,
      precioUnitario: item.precioVenta
    }, { emitEvent: false });
  }

  addLabor(): void {
    if (!this.order?.id || this.laborForm.invalid) {
      this.laborForm.markAllAsTouched();
      return;
    }
    const value = this.laborForm.value;
    const labor: OrderLabor = {
      id: this.nextEntryId(this.order.labor?.map(item => item.id) || []),
      mecanicoId: Number(value.mecanicoId),
      mecanicoNombre: value.mecanicoNombre.trim(),
      descripcion: value.descripcion.trim(),
      horas: Number(value.horas),
      tarifaPorHora: Number(value.tarifaPorHora),
      subtotal: Number(value.horas) * Number(value.tarifaPorHora),
      fecha: new Date(value.fecha)
    };
    this.persistOrder({ ...this.order, labor: [...(this.order.labor || []), labor] }, 'Trabajo registrado');
    this.laborForm.reset({ fecha: new Date().toISOString().slice(0, 10), mecanicoId: null, horas: null, tarifaPorHora: 0 });
  }

  addPart(): void {
    if (!this.order?.id || this.partForm.invalid) {
      this.partForm.markAllAsTouched();
      return;
    }
    const value = this.partForm.value;
    const cantidad = Number(value.cantidad);
    const precioUnitario = Number(value.precioUnitario);
    const part: OrderPart = {
      id: this.nextEntryId(this.order.partesUsadas?.map(item => item.id) || []),
      parteId: Number(value.parteId) || 0,
      nombre: value.nombre.trim(),
      cantidad,
      precioUnitario,
      subtotal: cantidad * precioUnitario
    };
    this.persistOrder({ ...this.order, partesUsadas: [...(this.order.partesUsadas || []), part] }, 'Parte registrada');
    this.partForm.reset({ parteId: null, cantidad: 1, precioUnitario: 0 });
  }

  deleteLabor(labor: OrderLabor): void {
    if (!this.order?.id || !confirm(t('¿Eliminar este trabajo registrado?'))) return;
    const laborEntries = (this.order.labor || []).filter(item => item !== labor);
    this.persistOrder({ ...this.order, labor: laborEntries }, 'Trabajo eliminado');
  }

  deletePart(part: OrderPart): void {
    if (!this.order?.id || !confirm(t('¿Eliminar esta parte registrada?'))) return;
    const parts = (this.order.partesUsadas || []).filter(item => item !== part);
    this.persistOrder({ ...this.order, partesUsadas: parts }, 'Parte eliminada');
  }

  private nextEntryId(ids: Array<number | undefined>): number {
    return ids.length ? Math.max(...ids.map(id => id || 0)) + 1 : 1;
  }

  paymentColumns = ['monto', 'metodo', 'fecha', 'referencia', 'acciones'];

  get totalPagado(): number {
    return (this.order?.pagos || []).reduce((sum, p) => sum + (p.monto || 0), 0);
  }

  openPaymentDialog(payment?: Payment): void {
    if (!this.order?.id) return;
    this.dialog
      .open(InvoicePaymentDialogComponent, { width: '480px', maxWidth: '95vw', data: payment })
      .afterClosed()
      .subscribe((result?: Payment) => {
        if (!result) return;
        const pagos = [...(this.order!.pagos || [])];
        if (payment?.id != null) {
          const idx = pagos.findIndex(p => p.id === payment.id);
          const saved = { ...result, id: payment.id };
          if (idx !== -1) {
            pagos[idx] = saved;
          } else {
            pagos.push(saved);
          }
        } else {
          const maxId = pagos.reduce((max, p) => Math.max(max, p.id || 0), 0);
          pagos.push({ ...result, id: maxId + 1 });
        }
        this.persistOrder({ ...this.order!, pagos });
      });
  }

  deletePayment(payment: Payment): void {
    if (!this.order?.id || payment.id == null) return;
    if (!confirm(t('¿Eliminar este pago?'))) return;
    const pagos = (this.order.pagos || []).filter(p => p.id !== payment.id);
    this.persistOrder({ ...this.order, pagos });
  }

  private persistOrder(updated: RepairOrder, message = 'Pago guardado'): void {
    this.orderService.updateOrder(this.order!.id!, updated).subscribe({
      next: () => {
        this.snackBar.open(t(message), t('Cerrar'), { duration: 2500 });
        this.loadOrder(this.order!.id!);
      },
      error: () => {
        this.snackBar.open(t('Error al guardar'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  getEstadoColor(estado: string): string {
    switch (estado) {
      case 'Pendiente': return '#ff9800';
      case 'En Progreso': return '#2196f3';
      case 'Esperando Partes': return '#9c27b0';
      case 'Listo': return '#4caf50';
      case 'Entregado': return '#009688';
      case 'Cancelado': return '#f44336';
      default: return '#999';
    }
  }

  getPrioridadColor(prioridad: string): string {
    switch (prioridad) {
      case 'Baja': return '#4caf50';
      case 'Media': return '#ff9800';
      case 'Alta': return '#f44336';
      case 'Urgente': return '#d32f2f';
      default: return '#999';
    }
  }
}
