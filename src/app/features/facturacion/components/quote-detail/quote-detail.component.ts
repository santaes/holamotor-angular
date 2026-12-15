import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { ActivatedRoute, Router } from '@angular/router';
import { Quote } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-quote-detail',
  standalone: true,
  imports: [CommonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatButtonModule,
    TranslatePipe,
    MoneyPipe],
  templateUrl: './quote-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./quote-detail.component.css']
})
export class QuoteDetailComponent implements OnInit {
  quote: Quote | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private billingService: BillingService,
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
