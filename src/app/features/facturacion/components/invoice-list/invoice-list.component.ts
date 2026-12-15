import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Router } from '@angular/router';
import { Invoice } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { ExcelParserService } from '../../services/excel-parser.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  imports: [CommonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule,
    MatButtonModule,
    TranslatePipe,
    MoneyPipe],
  templateUrl: './invoice-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./invoice-list.component.css']
})
export class InvoiceListComponent implements OnInit {
  invoices: Invoice[] = [];
  displayedColumns: string[] = ['numeroFactura', 'clienteNombre', 'fechaEmision', 'total', 'estado', 'acciones'];
  isLoading = true;
  filterStatus = '';
  isImporting = false;

  constructor(
    private billingService: BillingService,
    private excelParserService: ExcelParserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadInvoices();
  }

  loadInvoices(): void {
    this.isLoading = true;
    this.billingService.getInvoices().subscribe({
      next: (data) => {
        this.invoices = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading invoices:', error);
        this.snackBar.open(t('Error al cargar facturas'), t('Cerrar'), { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  createInvoice(): void {
    this.router.navigate(['/facturacion/new']);
  }

  goToSandbox(): void {
    this.router.navigate(['/facturacion/sandbox']);
  }

  goToPayments(): void {
    this.router.navigate(['/facturacion/payments']);
  }

  goToQuotes(): void {
    this.router.navigate(['/facturacion/cotizaciones']);
  }

  viewInvoice(id: number): void {
    this.router.navigate(['/facturacion', id]);
  }

  printInvoice(id: number): void {
    this.router.navigate(['/facturacion', id], { queryParams: { print: true } });
  }

  editInvoice(id: number): void {
    this.router.navigate(['/facturacion', id, 'edit']);
  }

  deleteInvoice(id: number): void {
    if (confirm(t('¿Está seguro de eliminar esta factura?'))) {
      this.billingService.deleteInvoice(id).subscribe({
        next: () => {
          this.snackBar.open(t('Factura eliminada exitosamente'), t('Cerrar'), { duration: 3000 });
          this.loadInvoices();
        },
        error: (error) => {
          console.error('Error deleting invoice:', error);
          this.snackBar.open(t('Error al eliminar factura'), t('Cerrar'), { duration: 3000 });
        }
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.importInvoiceFromExcel(file);
    }
  }

  importInvoiceFromExcel(file: File): void {
    this.isImporting = true;
    this.excelParserService.parseInvoiceFromExcel(file).then(
      (invoice) => {
        this.billingService.createInvoice(invoice).subscribe({
          next: (createdInvoice) => {
            this.snackBar.open(t('Factura importada exitosamente'), t('Cerrar'), { duration: 3000 });
            this.loadInvoices();
            this.isImporting = false;
          },
          error: (error) => {
            console.error('Error creating invoice:', error);
            this.snackBar.open(t('Error al crear factura importada'), t('Cerrar'), { duration: 3000 });
            this.isImporting = false;
          }
        });
      },
      (error) => {
        console.error('Error parsing Excel file:', error);
        this.snackBar.open(t('Error al procesar archivo Excel'), t('Cerrar'), { duration: 3000 });
        this.isImporting = false;
      }
    );
  }

  getEstadoColor(estado: string): string {
    switch (estado) {
      case 'Borrador': return '#9e9e9e';
      case 'Enviada': return '#2196f3';
      case 'Pagada': return '#4caf50';
      case 'Vencida': return '#f44336';
      case 'Cancelada': return '#757575';
      default: return '#999';
    }
  }
}
