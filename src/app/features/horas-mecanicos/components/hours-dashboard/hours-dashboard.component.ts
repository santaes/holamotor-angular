import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { combineLatest } from 'rxjs';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MechanicHoursEntry, MechanicHoursRecord, MechanicHoursSummary } from '../../models/mechanic-hours.model';
import { MechanicHoursService } from '../../services/mechanic-hours.service';
import { OrderService } from '../../../orden-reparacion/services/order.service';

@Component({
  selector: 'app-hours-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe, MatButtonModule, MatCardModule, MatDatepickerModule, MatFormFieldModule, MatIconModule, MatInputModule, MatNativeDateModule, MatTableModule],
  templateUrl: './hours-dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./hours-dashboard.component.css']
})
export class HoursDashboardComponent implements OnInit {
  form: FormGroup;
  summaries: MechanicHoursSummary[] = [];
  records: MechanicHoursRecord[] = [];
  displayedColumns = ['mecanicoNombre', 'fecha', 'descripcion', 'horas', 'origen', 'acciones'];
  totalHours = 0;
  selectedMechanicId = 0;

  constructor(
    private fb: FormBuilder,
    private hoursService: MechanicHoursService,
    private orderService: OrderService,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      mecanicoId: [null, [Validators.required, Validators.min(1)]],
      mecanicoNombre: ['', Validators.required],
      fecha: [new Date(), Validators.required],
      descripcion: ['', Validators.required],
      horas: [null, [Validators.required, Validators.min(0.25), Validators.max(24)]]
    });
  }

  ngOnInit(): void {
    combineLatest([this.hoursService.getSummary(), this.hoursService.getRecords(), this.orderService.getOrders()]).subscribe(([summaries, records]) => {
      this.summaries = summaries;
      this.records = records;
      this.totalHours = summaries.reduce((total, item) => total + item.horas, 0);
    });
  }

  addEntry(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value;
    const fecha = new Date(value.fecha);
    const entry: Omit<MechanicHoursEntry, 'id'> = {
      mecanicoId: Number(value.mecanicoId),
      mecanicoNombre: value.mecanicoNombre.trim(),
      descripcion: value.descripcion.trim(),
      horas: Number(value.horas),
      fecha: `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`
    };
    this.hoursService.addEntry(entry).subscribe({
      next: () => {
        this.form.reset({ fecha: new Date(), mecanicoId: null, horas: null });
        this.form.get('mecanicoNombre')?.reset('');
        this.form.get('descripcion')?.reset('');
        this.snackBar.open('Horas registradas', 'Cerrar', { duration: 2500 });
      },
      error: error => this.snackBar.open(error.message || 'No se pudieron registrar las horas', 'Cerrar', { duration: 4000 })
    });
  }

  deleteEntry(record: MechanicHoursRecord): void {
    if (!confirm('¿Eliminar este registro manual de horas?')) {
      return;
    }
    const id = Number(record.id.replace('manual-', ''));
    this.hoursService.deleteEntry(id).subscribe({
      next: () => this.snackBar.open('Registro eliminado', 'Cerrar', { duration: 2500 }),
      error: () => this.snackBar.open('No se pudo eliminar el registro', 'Cerrar', { duration: 4000 })
    });
  }

  selectMechanic(mechanicId: number): void {
    this.selectedMechanicId = mechanicId;
  }

  get displayedRecords(): MechanicHoursRecord[] {
    return this.selectedMechanicId ? this.records.filter(record => record.mecanicoId === this.selectedMechanicId) : this.records;
  }
}
