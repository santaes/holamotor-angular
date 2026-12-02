import { Component, inject, Inject, Optional, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { VehicleRepair } from '../../../cliente/models/customer.model';

export interface RepairDialogData {
  reparacion?: VehicleRepair;
}

@Component({
  selector: 'app-vehicle-repair-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    TranslatePipe
  ],
  templateUrl: './vehicle-repair-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./vehicle-repair-dialog.component.css']
})
export class VehicleRepairDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<VehicleRepairDialogComponent>);

  isEdit = false;

  form = this.fb.group({
    descripcion: ['', [Validators.required, Validators.minLength(2)]],
    fecha: [new Date() as Date | null, [Validators.required]],
    precio: [0, [Validators.required, Validators.min(0)]],
    notas: ['']
  });

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) data?: RepairDialogData
  ) {
    if (data?.reparacion) {
      this.isEdit = true;
      const r = data.reparacion;
      this.form.patchValue({
        descripcion: r.descripcion,
        fecha: r.fecha ? new Date(r.fecha) : new Date(),
        precio: r.precio,
        notas: r.notas || ''
      });
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const reparacion: VehicleRepair = {
      descripcion: v.descripcion!.trim(),
      fecha: v.fecha!,
      precio: Number(v.precio),
      notas: v.notas?.trim() || undefined
    };
    this.dialogRef.close(reparacion);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
