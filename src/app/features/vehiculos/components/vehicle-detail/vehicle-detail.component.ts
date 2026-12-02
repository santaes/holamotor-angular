import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription, take } from 'rxjs';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { t } from '../../../../core/i18n/i18n';
import { VehicleService } from '../../services/vehicle.service';
import { VehicleWithOwner, VehicleProcedure } from '../../models/vehicle.model';
import { RepairOrder } from '../../../orden-reparacion/models/order.model';
import { Vehicle, VehicleMaintenance, VehicleRepair } from '../../../cliente/models/customer.model';
import { CarDiagnosis } from '../../../cliente/models/diagnosis.model';
import { DiagnosisService } from '../../../cliente/services/diagnosis.service';
import { PdfService } from '../../../../core/services/pdf.service';
import { Invoice, InvoiceItem } from '../../../facturacion/models/billing.model';
import { BillingService } from '../../../facturacion/services/billing.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { OrderService } from '../../../orden-reparacion/services/order.service';
import { AssignVehicleDialogComponent } from '../assign-vehicle-dialog/assign-vehicle-dialog.component';
import { VehicleMaintenanceDialogComponent, MaintenanceDialogData } from '../vehicle-maintenance-dialog/vehicle-maintenance-dialog.component';
import { VehicleRepairDialogComponent, RepairDialogData } from '../vehicle-repair-dialog/vehicle-repair-dialog.component';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatExpansionModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatTooltipModule,
    TranslatePipe,
    MoneyPipe
  ],
  templateUrl: './vehicle-detail.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./vehicle-detail.component.css']
})
export class VehicleDetailComponent implements OnInit, OnDestroy {
  vehicle: VehicleWithOwner | null = null;
  procedures: VehicleProcedure[] = [];
  diagnoses: CarDiagnosis[] = [];
  isLoading = true;
  isUploadingDiagnosis = false;
  expandedDiagnoses = new Set<number>();
  private diagnosesSub?: Subscription;
  customerId!: number;
  vehicleId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService,
    private diagnosisService: DiagnosisService,
    private pdfService: PdfService,
    private billingService: BillingService,
    private settingsService: SettingsService,
    private orderService: OrderService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.customerId = +this.route.snapshot.paramMap.get('customerId')!;
    this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId')!;
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.vehicleService.getVehicleById(this.customerId, this.vehicleId).subscribe({
      next: (vehicle) => {
        this.vehicle = vehicle;
        this.vehicleService.getVehicleHistory(this.customerId, this.vehicleId).subscribe({
          next: (procedures) => {
            this.procedures = procedures;
            this.isLoading = false;
          },
          error: () => {
            this.isLoading = false;
          }
        });
        this.loadDiagnoses();
      },
      error: () => {
        this.isLoading = false;
        this.router.navigate(['/vehiculos']);
      }
    });
  }

  get totalSpent(): number {
    return this.procedures.reduce((sum, p) => sum + p.total, 0);
  }

  getEstadoColor(estado: RepairOrder['estado']): string {
    const colors: Record<string, string> = {
      'Pendiente': '#f59e0b',
      'En Progreso': '#3b82f6',
      'Esperando Partes': '#8b5cf6',
      'Listo': '#10b981',
      'Entregado': '#6b7280',
      'Cancelado': '#ef4444'
    };
    return colors[estado] || '#6b7280';
  }

  get mantenimientos(): VehicleMaintenance[] {
    return [...(this.vehicle?.mantenimientos || [])].sort((a, b) => {
      const fa = new Date(a.fecha).getTime();
      const fb = new Date(b.fecha).getTime();
      if (fb !== fa) return fb - fa;
      return (b.kilometraje || 0) - (a.kilometraje || 0);
    });
  }

  /** 'vencido' | 'proximo' | 'ok' | null (no next-change data registered) */
  mantenimientoEstado(m: VehicleMaintenance): 'vencido' | 'proximo' | 'ok' | null {
    let estado: 'vencido' | 'proximo' | 'ok' | null = null;
    if (m.proximoCambioKm != null && this.vehicle) {
      const kmRestantes = m.proximoCambioKm - this.vehicle.kilometraje;
      if (kmRestantes <= 0) return 'vencido';
      if (kmRestantes <= 1000) estado = 'proximo';
      else estado = 'ok';
    }
    if (m.proximoCambioFecha) {
      const dias = Math.ceil((new Date(m.proximoCambioFecha).getTime() - Date.now()) / 86400000);
      if (dias <= 0) return 'vencido';
      if (dias <= 30) return estado === 'vencido' ? estado : 'proximo';
      if (estado === null) estado = 'ok';
    }
    return estado;
  }

  mantenimientoDetalle(m: VehicleMaintenance): string {
    const partes: string[] = [];
    if (m.proximoCambioKm != null && this.vehicle) {
      const km = m.proximoCambioKm - this.vehicle.kilometraje;
      partes.push(km > 0
        ? t('Quedan') + ` ${km.toLocaleString('es-ES')} km`
        : t('Vencido por kilometraje'));
    }
    if (m.proximoCambioFecha) {
      const dias = Math.ceil((new Date(m.proximoCambioFecha).getTime() - Date.now()) / 86400000);
      partes.push(dias > 0
        ? t('Quedan') + ` ${dias} ${t('días')}`
        : t('Vencido por fecha'));
    }
    return partes.join(' · ');
  }

  private loadDiagnoses(): void {
    this.diagnosesSub?.unsubscribe();
    this.diagnosesSub = this.diagnosisService.getDiagnoses().subscribe({
      next: (all) => {
        // Prefer plate matching: vehicle ids are only unique per customer,
        // so the same id can belong to different cars across owners.
        this.diagnoses = all
          .filter(d => {
            if (d.vehiculoPlaca) {
              return d.vehiculoPlaca === this.vehicle?.placa;
            }
            return d.vehiculoId === this.vehicleId &&
              (this.customerId ? d.clienteId === this.customerId : !d.clienteId);
          })
          .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
      },
      error: () => {}
    });
  }

  ngOnDestroy(): void {
    this.diagnosesSub?.unsubscribe();
  }

  onDiagnosisFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !this.vehicle) return;

    if (file.type !== 'application/pdf') {
      this.snackBar.open(t('Por favor seleccione un archivo PDF'), t('Cerrar'), { duration: 3000 });
      return;
    }

    this.isUploadingDiagnosis = true;
    this.pdfService.uploadPdf(file).subscribe({
      next: (result) => {
        if (!result?.success) {
          this.isUploadingDiagnosis = false;
          this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
          return;
        }
        const diagnosis: CarDiagnosis = {
          fecha: new Date(),
          titulo: file.name.replace(/\.pdf$/i, ''),
          pdfFilename: result.filename,
          pdfUrl: result.url,
          textoOriginal: '',
          idiomaOriginal: 'auto',
          clienteId: this.customerId || undefined,
          clienteNombre: this.vehicle?.customerName || undefined,
          vehiculoId: this.vehicleId,
          vehiculoInfo: this.vehicle ? `${this.vehicle.marca} ${this.vehicle.modelo} (${this.vehicle.anio})` : undefined,
          vehiculoPlaca: this.vehicle?.placa
        };
        try {
          this.diagnosisService.createDiagnosis(diagnosis).subscribe({
            next: () => {
              this.isUploadingDiagnosis = false;
              this.snackBar.open(t('Diagnóstico subido'), t('Cerrar'), { duration: 3000 });
              this.loadDiagnoses();
            },
            error: () => {
              this.isUploadingDiagnosis = false;
              this.snackBar.open(t('Error al guardar diagnóstico'), t('Cerrar'), { duration: 3000 });
            }
          });
        } catch (err) {
          console.error('Error saving diagnosis:', err);
          this.isUploadingDiagnosis = false;
          this.snackBar.open(t('Error al guardar diagnóstico'), t('Cerrar'), { duration: 3000 });
        }
      },
      error: () => {
        this.isUploadingDiagnosis = false;
        this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  viewDiagnosis(diagnosis: CarDiagnosis): void {
    if (diagnosis.pdfUrl) {
      window.open(diagnosis.pdfUrl, '_blank');
    }
  }

  toggleDiagnosisText(diagnosis: CarDiagnosis): void {
    const id = diagnosis.id!;
    if (this.expandedDiagnoses.has(id)) {
      this.expandedDiagnoses.delete(id);
    } else {
      this.expandedDiagnoses.add(id);
    }
  }

  deleteDiagnosis(diagnosis: CarDiagnosis): void {
    if (!diagnosis.id || !confirm(t('¿Eliminar este diagnóstico?'))) return;
    this.diagnosisService.deleteDiagnosis(diagnosis.id).subscribe({
      next: () => {
        this.snackBar.open(t('Diagnóstico eliminado'), t('Cerrar'), { duration: 2000 });
        this.loadDiagnoses();
      },
      error: () => {
        this.snackBar.open(t('Error al eliminar diagnóstico'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  openMaintenanceDialog(registro?: VehicleMaintenance): void {
    if (!this.vehicle) return;
    const data: MaintenanceDialogData = {
      kilometrajeActual: this.vehicle.kilometraje,
      registro
    };
    this.dialog
      .open(VehicleMaintenanceDialogComponent, { width: '560px', maxWidth: '95vw', data })
      .afterClosed()
      .subscribe((result?: VehicleMaintenance) => {
        if (!result) return;
        const list = [...(this.vehicle!.mantenimientos || [])];
        if (registro?.id != null) {
          const idx = list.findIndex(m => m.id === registro.id);
          if (idx !== -1) {
            list[idx] = { ...result, id: registro.id };
          }
        } else {
          const maxId = list.reduce((max, m) => Math.max(max, m.id || 0), 0);
          list.push({ ...result, id: maxId + 1 });
        }
        this.persistMantenimientos(list);
      });
  }

  deleteMaintenance(registro: VehicleMaintenance): void {
    if (!this.vehicle) return;
    if (!confirm(t('¿Eliminar este registro de mantenimiento?'))) return;
    const list = (this.vehicle.mantenimientos || []).filter(m => m.id !== registro.id);
    this.persistMantenimientos(list);
  }

  private persistMantenimientos(list: VehicleMaintenance[]): void {
    if (!this.vehicle) return;
    // Strip VehicleWithOwner-only fields before persisting
    const { customerName, customerEmail, customerPhone, orderCount, ...vehicle } = this.vehicle;
    const updated: Vehicle = { ...vehicle, mantenimientos: list };
    this.persistVehicleUpdate(updated, t('Mantenimiento guardado'));
  }

  get reparaciones(): VehicleRepair[] {
    return [...(this.vehicle?.reparaciones || [])].sort((a, b) => {
      const fa = new Date(a.fecha).getTime();
      const fb = new Date(b.fecha).getTime();
      if (fb !== fa) return fb - fa;
      return (a.id || 0) - (b.id || 0);
    });
  }

  get reparacionesPendientes(): VehicleRepair[] {
    return this.reparaciones.filter(r => !r.facturaId);
  }

  get totalReparacionesPendientes(): number {
    return this.reparacionesPendientes.reduce((sum, r) => sum + (r.precio || 0), 0);
  }

  openRepairDialog(reparacion?: VehicleRepair): void {
    if (!this.vehicle) return;
    const data: RepairDialogData = { reparacion };
    this.dialog
      .open(VehicleRepairDialogComponent, { width: '520px', maxWidth: '95vw', data })
      .afterClosed()
      .subscribe((result?: VehicleRepair) => {
        if (!result) return;
        const list = [...(this.vehicle!.reparaciones || [])];
        if (reparacion?.id != null) {
          const idx = list.findIndex(r => r.id === reparacion.id);
          const saved: VehicleRepair = { ...result, id: reparacion.id, ordenId: reparacion.ordenId, facturaId: reparacion.facturaId, facturaNumero: reparacion.facturaNumero };
          if (idx !== -1) {
            list[idx] = saved;
          } else {
            list.push(saved);
          }
          this.persistRepairs(list);
          this.syncLinkedOrder(saved);
        } else {
          const maxId = list.reduce((max, r) => Math.max(max, r.id || 0), 0);
          const saved: VehicleRepair = { ...result, id: maxId + 1 };
          list.push(saved);
          this.persistRepairs(list);
          this.createLinkedOrder(saved);
        }
      });
  }

  deleteRepair(reparacion: VehicleRepair): void {
    if (!this.vehicle) return;
    if (!confirm(t('¿Eliminar esta reparación?'))) return;
    const list = (this.vehicle.reparaciones || []).filter(r => r.id !== reparacion.id);
    this.persistRepairs(list);
    if (reparacion.ordenId) {
      this.orderService.deleteOrder(reparacion.ordenId).subscribe({ error: () => {} });
    }
  }

  /** Creates a completed repair order so the repair also appears in order history. */
  private createLinkedOrder(repair: VehicleRepair): void {
    if (!this.vehicle?.clienteId) return; // orders require an owner

    this.orderService.getOrders().pipe(take(1)).subscribe(orders => {
      const year = new Date().getFullYear();
      const prefix = `ORD-${year}-`;
      const maxNum = orders.reduce((max, o) => {
        if (!o.numeroOrden?.startsWith(prefix)) return max;
        const n = parseInt(o.numeroOrden.slice(prefix.length), 10);
        return isNaN(n) ? max : Math.max(max, n);
      }, 0);

      const fecha = repair.fecha ? new Date(repair.fecha) : new Date();
      const order: RepairOrder = {
        numeroOrden: `${prefix}${String(maxNum + 1).padStart(3, '0')}`,
        clienteId: this.vehicle!.clienteId,
        clienteNombre: this.vehicle!.customerName,
        vehiculoId: this.vehicleId,
        vehiculoInfo: `${this.vehicle!.marca} ${this.vehicle!.modelo} (${this.vehicle!.placa})`,
        fechaIngreso: fecha,
        estado: 'Entregado',
        prioridad: 'Media',
        descripcionProblema: repair.descripcion,
        trabajoRealizado: repair.descripcion,
        costoEstimado: repair.precio,
        costoFinal: repair.precio,
        aprobadoPorCliente: true,
        aprobadoPorClienteFecha: fecha,
        observaciones: repair.notas
      };

      this.orderService.createOrder(order).subscribe({
        next: (created) => {
          const list = (this.vehicle!.reparaciones || []).map(r =>
            r.id === repair.id ? { ...r, ordenId: created.id } : r
          );
          this.persistRepairs(list);
        },
        error: () => {
          this.snackBar.open(t('Reparación guardada, pero no se pudo crear la orden'), t('Cerrar'), { duration: 4000 });
        }
      });
    });
  }

  /** Keeps the linked order in sync when a repair is edited. */
  private syncLinkedOrder(repair: VehicleRepair): void {
    if (!repair.ordenId) {
      this.createLinkedOrder(repair);
      return;
    }
    this.orderService.getOrderById(repair.ordenId).subscribe({
      next: (order) => {
        this.orderService.updateOrder(repair.ordenId!, {
          ...order,
          descripcionProblema: repair.descripcion,
          trabajoRealizado: repair.descripcion,
          costoEstimado: repair.precio,
          costoFinal: order.pagos?.length ? order.costoFinal : repair.precio,
          observaciones: repair.notas
        }).subscribe({ error: () => {} });
      },
      error: () => {}
    });
  }

  private persistRepairs(list: VehicleRepair[]): void {
    if (!this.vehicle) return;
    const { customerName, customerEmail, customerPhone, orderCount, ...vehicle } = this.vehicle;
    const updated: Vehicle = { ...vehicle, reparaciones: list };
    this.persistVehicleUpdate(updated, t('Reparación guardada'));
  }

  private persistVehicleUpdate(updated: Vehicle, successMsg: string): void {
    this.vehicleService.updateVehicle(this.customerId, this.vehicleId, updated).subscribe({
      next: () => {
        this.snackBar.open(successMsg, t('Cerrar'), { duration: 2000 });
        this.loadData();
      },
      error: () => {
        this.snackBar.open(t('Error al guardar'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  /** Creates an invoice for the vehicle owner with all uninvoiced repairs. */
  generarFacturaReparaciones(): void {
    if (!this.vehicle?.clienteId || this.reparacionesPendientes.length === 0) return;

    this.vehicleService.getCustomers().pipe(take(1)).subscribe(customers => {
      const customer = customers.find(c => c.id === this.vehicle!.clienteId);
      const repairs = this.reparacionesPendientes;
      const subtotal = Math.round(repairs.reduce((sum, r) => sum + (r.precio || 0), 0) * 100) / 100;
      const taxRate = this.settingsService.value.taxRate;
      const impuestos = Math.round(subtotal * taxRate) / 100;
      const total = Math.round((subtotal + impuestos) * 100) / 100;
      const now = new Date();
      const vencimiento = new Date(now.getTime() + 30 * 86400000);

      const items: InvoiceItem[] = repairs.map((r, i) => ({
        id: i + 1,
        descripcion: r.notas ? `${r.descripcion} — ${r.notas}` : r.descripcion,
        cantidad: 1,
        precioUnitario: r.precio,
        subtotal: r.precio,
        tipo: 'Servicio'
      }));

      this.billingService.getInvoices().pipe(take(1)).subscribe(invoices => {
        const year = now.getFullYear();
        const prefix = `FAC-${year}-`;
        const maxNum = invoices.reduce((max, inv) => {
          if (!inv.numeroFactura?.startsWith(prefix)) return max;
          const n = parseInt(inv.numeroFactura.slice(prefix.length), 10);
          return isNaN(n) ? max : Math.max(max, n);
        }, 0);
        const numeroFactura = `${prefix}${String(maxNum + 1).padStart(3, '0')}`;

        const invoice: Invoice = {
          numeroFactura,
          clienteId: this.vehicle!.clienteId,
          clienteNombre: this.vehicle!.customerName,
          clienteNif: (customer as any)?.nif || (customer as any)?.documento || undefined,
          clienteDireccion: customer?.direccion || undefined,
          clienteCiudad: customer?.ciudad || undefined,
          clienteCodigoPostal: customer?.codigoPostal || undefined,
          clienteTelefono: customer?.telefono || undefined,
          clienteEmail: customer?.email || undefined,
          fechaEmision: now,
          fechaVencimiento: vencimiento,
          estado: 'Enviada',
          subtotal,
          impuestos,
          descuento: 0,
          total,
          metodoPago: undefined,
          notas: `Reparaciones — ${this.vehicle!.marca} ${this.vehicle!.modelo} (${this.vehicle!.placa})`,
          items,
          pagos: []
        };

        this.billingService.createInvoice(invoice).subscribe({
          next: (created) => {
            const list = (this.vehicle!.reparaciones || []).map(r =>
              repairs.includes(r)
                ? { ...r, facturaId: created.id, facturaNumero: numeroFactura }
                : r
            );
            this.persistRepairs(list);
            this.snackBar.open(t('Factura') + ` ${numeroFactura} ` + t('creada'), t('Cerrar'), { duration: 3000 });
            if (created.id) {
              this.router.navigate(['/facturacion', created.id]);
            }
          },
          error: () => {
            this.snackBar.open(t('Error al crear factura'), t('Cerrar'), { duration: 3000 });
          }
        });
      });
    });
  }

  openAssignDialog(): void {
    if (!this.vehicle?.id) return;
    this.dialog
      .open(AssignVehicleDialogComponent, {
        width: '480px',
        maxWidth: '95vw',
        data: {
          vehicleId: this.vehicle.id,
          vehicleLabel: `${this.vehicle.marca} ${this.vehicle.modelo} ${this.vehicle.anio}`
        }
      })
      .afterClosed()
      .subscribe(customerId => {
        if (!customerId) return;
        this.vehicleService.assignVehicle(this.vehicleId, customerId).subscribe({
          next: (created) => {
            this.snackBar.open(t('Vehículo asignado'), t('Cerrar'), { duration: 3000 });
            this.router.navigate(['/vehiculos', customerId, created.id ?? this.vehicleId]);
          },
          error: () => {
            this.snackBar.open(t('Error al asignar vehículo'), t('Cerrar'), { duration: 3000 });
          }
        });
      });
  }

  unassignVehicle(): void {
    if (!this.vehicle?.clienteId || this.procedures.length > 0) return;
    if (!confirm(t('¿Quitar el propietario de este vehículo?'))) return;
    this.vehicleService.unassignVehicle(this.customerId, this.vehicleId).subscribe({
      next: (moved) => {
        this.snackBar.open(t('Vehículo sin asignar'), t('Cerrar'), { duration: 3000 });
        this.router.navigate(['/vehiculos', 0, moved.id ?? this.vehicleId]);
      },
      error: () => {
        this.snackBar.open(t('Error al quitar el propietario'), t('Cerrar'), { duration: 3000 });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/vehiculos']);
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }
}
