import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { ActivatedRoute, Router } from '@angular/router';
import { InvoiceItem, Quote, QuoteItem } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { InvoiceItemDialogComponent } from '../invoice-item-dialog/invoice-item-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-quote-detail',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    TranslatePipe,
    MoneyPipe],
  templateUrl: './quote-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./quote-detail.component.css']
})
export class QuoteDetailComponent implements OnInit {
  quote: Quote | null = null;
  isLoading = true;
  editingTotals = false;
  editImpuestos = 0;
  editDescuento = 0;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private billingService: BillingService,
    private settingsService: SettingsService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadQuote(+id);
    }
    if (this.route.snapshot.queryParams['print']) {
      setTimeout(() => this.printQuote(), 500);
    }
  }

  loadQuote(id: number): void {
    this.isLoading = true;
    this.billingService.getQuoteById(id).subscribe({
      next: (quote) => {
        this.quote = quote;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading quote:', error);
        this.snackBar.open(t('Error al cargar presupuesto'), t('Cerrar'), { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  editQuote(): void {
    if (this.quote?.id !== undefined) {
      this.router.navigate(['/facturacion/cotizaciones', this.quote.id, 'edit']);
    }
  }

  printQuote(): void {
    window.print();
  }

  sendWhatsApp(): void {
    if (!this.quote) return;
    const phone = (this.quote.clienteTelefono || '').replace(/[^\d]/g, '');
    const text = this.buildShareText();
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
    } else {
      this.copyToClipboard(text);
    }
  }

  private buildShareText(): string {
    const q = this.quote!;
    const lines = [
      `Presupuesto ${q.numeroCotizacion}`,
      q.clienteNombre ? `Cliente: ${q.clienteNombre}` : '',
      q.vehiculoInfo ? `Vehículo: ${q.vehiculoInfo}` : '',
      `Total: ${(q.total || 0).toFixed(2)} €`,
      `Válido hasta: ${q.fechaValidoHasta ? new Date(q.fechaValidoHasta).toLocaleDateString('es-ES') : '-'}`,
      q.notas ? `Notas: ${q.notas}` : ''
    ];
    return lines.filter(Boolean).join('\n');
  }

  private copyToClipboard(text: string): void {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => this.snackBar.open(t('Presupuesto copiado al portapapeles'), t('Cerrar'), { duration: 3000 }),
        () => this.fallbackCopy(text)
      );
    } else {
      this.fallbackCopy(text);
    }
  }

  private fallbackCopy(text: string): void {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    this.snackBar.open(t('Presupuesto copiado al portapapeles'), t('Cerrar'), { duration: 3000 });
  }

  addItem(): void {
    if (!this.quote?.id) return;
    const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((item: InvoiceItem) => {
      if (item && this.quote) {
        const items = [...(this.quote.items || [])];
        items.push({
          ...item,
          id: items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1,
          subtotal: item.cantidad * item.precioUnitario
        });
        this.saveItems(items);
        this.snackBar.open(t('Posición agregada'), t('Cerrar'), { duration: 2000 });
      }
    });
  }

  editItem(index: number): void {
    const item = this.quote?.items?.[index];
    if (!item || !this.quote?.id) return;

    const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
      width: '560px',
      maxWidth: '95vw',
      data: item
    });

    dialogRef.afterClosed().subscribe((updated: InvoiceItem) => {
      if (updated && this.quote?.id) {
        const items = [...(this.quote.items || [])];
        items[index] = { ...updated, id: item.id, subtotal: updated.cantidad * updated.precioUnitario };
        this.saveItems(items);
        this.snackBar.open(t('Posición actualizada'), t('Cerrar'), { duration: 2000 });
      }
    });
  }

  removeItem(index: number): void {
    if (!this.quote?.id) return;
    if (!confirm(t('¿Eliminar esta posición del presupuesto?'))) return;
    const items = (this.quote.items || []).filter((_, i) => i !== index);
    this.saveItems(items);
    this.snackBar.open(t('Posición eliminada'), t('Cerrar'), { duration: 2000 });
  }

  private saveItems(items: QuoteItem[]): void {
    if (!this.quote?.id) return;

    const subtotal = Math.round(items.reduce((sum, item) => sum + (item.subtotal || item.cantidad * item.precioUnitario || 0), 0) * 100) / 100;
    const impuestos = Math.round(subtotal * this.settingsService.value.taxRate) / 100;
    const descuento = this.quote.descuento || 0;
    const total = Math.max(0, Math.round((subtotal + impuestos - descuento) * 100) / 100);

    const updatedQuote: Quote = { ...this.quote, items, subtotal, impuestos, total };
    this.billingService.updateQuote(this.quote.id, updatedQuote).subscribe({
      next: () => {
        this.loadQuote(this.quote!.id!);
      },
      error: (error) => {
        console.error('Error updating quote items:', error);
        this.snackBar.open(t('Error al actualizar presupuesto'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  get editTotal(): number {
    const subtotal = this.quote?.subtotal || 0;
    return Math.max(0, Math.round((subtotal + this.editImpuestos - this.editDescuento) * 100) / 100);
  }

  startEditTotals(): void {
    this.editImpuestos = this.quote?.impuestos || 0;
    this.editDescuento = this.quote?.descuento || 0;
    this.editingTotals = true;
  }

  cancelEditTotals(): void {
    this.editingTotals = false;
  }

  saveTotals(): void {
    if (!this.quote?.id) return;
    const impuestos = Math.round(this.editImpuestos * 100) / 100;
    const descuento = Math.max(0, Math.round(this.editDescuento * 100) / 100);
    const total = Math.max(0, Math.round(((this.quote.subtotal || 0) + impuestos - descuento) * 100) / 100);
    const updated: Quote = { ...this.quote, impuestos, descuento, total };
    this.billingService.updateQuote(this.quote.id, updated).subscribe({
      next: () => {
        this.editingTotals = false;
        this.loadQuote(this.quote!.id!);
        this.snackBar.open(t('Totales actualizados'), t('Cerrar'), { duration: 2000 });
      },
      error: (error) => {
        console.error('Error updating quote totals:', error);
        this.snackBar.open(t('Error al actualizar presupuesto'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  convertToInvoice(): void {
    if (!this.quote?.id) return;
    this.billingService.convertQuoteToInvoice(this.quote.id).subscribe({
      next: (invoice) => {
        this.snackBar.open(t('Factura creada desde el presupuesto'), t('Cerrar'), { duration: 3000 });
        this.router.navigate(['/facturacion', invoice.id]);
      },
      error: (error) => {
        console.error('Error converting quote:', error);
        this.snackBar.open(t('Error al convertir presupuesto'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  getEstadoColor(estado: string): string {
    switch (estado) {
      case 'Borrador': return '#9e9e9e';
      case 'Enviada': return '#2196f3';
      case 'Aceptada': return '#4caf50';
      case 'Rechazada': return '#f44336';
      case 'Expirada': return '#ff9800';
      default: return '#999';
    }
  }
}
