import { Component, OnInit } from '@angular/core';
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
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { Payment, RepairOrder } from '../../models/order.model';
import { InvoicePaymentDialogComponent } from '../../../facturacion/components/invoice-payment-dialog/invoice-payment-dialog.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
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
  styleUrls: ['./order-detail.component.css']
})
export class OrderDetailComponent implements OnInit {
  order: RepairOrder | null = null;
  isLoading = true;
  selectedTab = 0;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private orderService: OrderService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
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
      this.orderService.approveOrder(this.order.id).subscribe({
        next: () => {
          this.snackBar.open(t('Orden aprobada'), t('Cerrar'), { duration: 3000 });
          this.loadOrder(this.order.id!);
        },
        error: (error) => {
          console.error('Error approving order:', error);
          this.snackBar.open(t('Error al aprobar orden'), t('Cerrar'), { duration: 3000 });
        }
      });
    }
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

  private persistOrder(updated: RepairOrder): void {
    this.orderService.updateOrder(this.order!.id!, updated).subscribe({
      next: () => {
        this.snackBar.open(t('Pago guardado'), t('Cerrar'), { duration: 2000 });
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
