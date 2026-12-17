import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Router } from '@angular/router';
import { Quote } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-quote-list',
  standalone: true,
  imports: [CommonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    TranslatePipe,
    MoneyPipe],
  templateUrl: './quote-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./quote-list.component.css']
})
export class QuoteListComponent implements OnInit {
  quotes: Quote[] = [];
  displayedColumns: string[] = ['numeroCotizacion', 'cliente', 'vehiculo', 'fechaEmision', 'fechaValidoHasta', 'total', 'estado', 'acciones'];
  isLoading = true;
  searchText = '';
  sortField: 'fechaEmision' | 'fechaValidoHasta' | 'total' | 'numeroCotizacion' = 'fechaEmision';
  sortDirection: 'asc' | 'desc' = 'desc';

  get displayedQuotes(): Quote[] {
    const term = this.searchText.trim().toLowerCase();
    const filtered = term
      ? this.quotes.filter(q =>
          (q.numeroCotizacion || '').toLowerCase().includes(term) ||
          (q.clienteNombre || '').toLowerCase().includes(term) ||
          (q.clienteTelefono || '').toLowerCase().includes(term) ||
          (q.vehiculoInfo || '').toLowerCase().includes(term))
      : this.quotes;

    const dir = this.sortDirection === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (this.sortField) {
        case 'total':
          cmp = (a.total || 0) - (b.total || 0);
          break;
        case 'numeroCotizacion':
          cmp = (a.numeroCotizacion || '').localeCompare(b.numeroCotizacion || '');
          break;
        case 'fechaValidoHasta':
          cmp = new Date(a.fechaValidoHasta).getTime() - new Date(b.fechaValidoHasta).getTime();
          break;
        default:
          cmp = new Date(a.fechaEmision).getTime() - new Date(b.fechaEmision).getTime();
      }
      return cmp * dir;
    });
  }

  setSortField(field: typeof this.sortField): void {
    if (this.sortField === field) {
      this.toggleSortDirection();
    } else {
      this.sortField = field;
      this.sortDirection = field === 'numeroCotizacion' ? 'asc' : 'desc';
    }
  }

  toggleSortDirection(): void {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  }

  constructor(
    private billingService: BillingService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadQuotes();
  }

  loadQuotes(): void {
    this.isLoading = true;
    this.billingService.getQuotes().subscribe({
      next: (data) => {
        this.quotes = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading quotes:', error);
        this.snackBar.open(t('Error al cargar presupuestos'), t('Cerrar'), { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  createQuote(): void {
    this.router.navigate(['/facturacion/cotizaciones/new']);
  }

  viewQuote(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/facturacion/cotizaciones', id]);
    }
  }

  printQuote(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/facturacion/cotizaciones', id], { queryParams: { print: true } });
    }
  }

  editQuote(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/facturacion/cotizaciones', id, 'edit']);
    }
  }

  deleteQuote(quote: Quote): void {
    if (quote.id === undefined || !confirm(t('¿Eliminar este presupuesto?'))) return;
    this.billingService.deleteQuote(quote.id).subscribe({
      next: () => {
        this.snackBar.open(t('Presupuesto eliminado'), t('Cerrar'), { duration: 3000 });
        this.loadQuotes();
      },
      error: (error) => {
        console.error('Error deleting quote:', error);
        this.snackBar.open(t('Error al eliminar presupuesto'), t('Cerrar'), { duration: 3000 });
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
