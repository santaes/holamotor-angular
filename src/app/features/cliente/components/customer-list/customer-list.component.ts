import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { t } from '../../../../core/i18n/i18n';
import { Router } from '@angular/router';
import { Customer } from '../../models/customer.model';
import { CustomerService } from '../../services/customer.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule,
    RouterModule,
    FormsModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatChipsModule,
    MatMenuModule,
    MatTooltipModule,
    TranslatePipe,
    MatProgressSpinnerModule],
  templateUrl: './customer-list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  displayedColumns: string[] = ['nombre', 'email', 'telefono', 'nivelLealtad', 'estado', 'acciones'];
  isLoading = true;
  searchTerm = '';

  constructor(
    private customerService: CustomerService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.isLoading = true;
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
        this.snackBar.open(t('Error al cargar clientes'), t('Cerrar'), { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  search(): void {
    if (this.searchTerm.trim()) {
      this.customerService.searchCustomers(this.searchTerm).subscribe({
        next: (data) => {
          this.customers = data;
        },
        error: (error) => {
          console.error('Error searching customers:', error);
        }
      });
    } else {
      this.loadCustomers();
    }
  }

  viewCustomer(id: number): void {
    this.router.navigate(['/clientes', id]);
  }

  editCustomer(id: number): void {
    this.router.navigate(['/clientes', id, 'edit']);
  }

  deleteCustomer(id: number): void {
    if (confirm(t('¿Está seguro de eliminar este cliente?'))) {
      this.customerService.deleteCustomer(id).subscribe({
        next: () => {
          this.snackBar.open(t('Cliente eliminado exitosamente'), t('Cerrar'), { duration: 3000 });
          this.loadCustomers();
        },
        error: (error) => {
          console.error('Error deleting customer:', error);
          this.snackBar.open(t('Error al eliminar cliente'), t('Cerrar'), { duration: 3000 });
        }
      });
    }
  }

  getLoyaltyColor(level: string): string {
    switch (level) {
      case 'Bronce': return '#b45309';
      case 'Plata': return '#64748b';
      case 'Oro': return '#ca8a04';
      case 'Platino': return '#2563eb';
      default: return '#999';
    }
  }

  getEstadoColor(estado: string): string {
    return estado === 'Activo' ? '#4caf50' : '#f44336';
  }
}
