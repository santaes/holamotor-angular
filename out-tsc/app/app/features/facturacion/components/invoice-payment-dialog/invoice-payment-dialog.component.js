import { Component, inject, Inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/select";
function InvoicePaymentDialogComponent_mat_error_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function InvoicePaymentDialogComponent_mat_error_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Valor m\u00EDnimo es 0.01"));
} }
function InvoicePaymentDialogComponent_mat_error_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function InvoicePaymentDialogComponent_mat_error_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function toDateInputValue(d) {
    const date = d instanceof Date ? d : new Date(d);
    if (isNaN(date.getTime()))
        return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
export class InvoicePaymentDialogComponent {
    fb = inject(FormBuilder);
    dialogRef = inject((MatDialogRef));
    isEdit = false;
    form = this.fb.group({
        monto: [0, [Validators.required, Validators.min(0.01)]],
        metodo: ['Efectivo', [Validators.required]],
        fecha: [toDateInputValue(new Date()), [Validators.required]],
        referencia: [''],
        notas: ['']
    });
    constructor(data) {
        if (data) {
            this.isEdit = true;
            this.form.patchValue({
                monto: data.monto,
                metodo: data.metodo,
                fecha: toDateInputValue(data.fecha),
                referencia: data.referencia || '',
                notas: data.notas || ''
            });
        }
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const payment = {
            monto: Number(v.monto),
            metodo: v.metodo,
            fecha: new Date(v.fecha),
            referencia: v.referencia?.trim() || undefined,
            notas: v.notas?.trim() || undefined
        };
        this.dialogRef.close(payment);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function InvoicePaymentDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoicePaymentDialogComponent)(i0.ɵɵdirectiveInject(MAT_DIALOG_DATA, 8)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoicePaymentDialogComponent, selectors: [["app-invoice-payment-dialog"]], decls: 56, vars: 42, consts: [["mat-dialog-title", ""], [3, "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "monto", "type", "number", "min", "0.01", "step", "0.01", "required", ""], [4, "ngIf"], ["formControlName", "metodo", "required", ""], ["value", "Efectivo"], ["value", "Tarjeta"], ["value", "Transferencia"], ["value", "Cheque"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "fecha", "type", "datetime-local", "required", ""], ["matInput", "", "formControlName", "referencia"], ["matInput", "", "formControlName", "notas", "rows", "2"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"]], template: function InvoicePaymentDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 0);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "mat-dialog-content")(4, "form", 1)(5, "div", 2)(6, "mat-form-field", 3)(7, "mat-label");
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(10, "input", 4);
            i0.ɵɵtemplate(11, InvoicePaymentDialogComponent_mat_error_11_Template, 3, 3, "mat-error", 5)(12, InvoicePaymentDialogComponent_mat_error_12_Template, 3, 3, "mat-error", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "mat-form-field", 3)(14, "mat-label");
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "mat-select", 6)(18, "mat-option", 7);
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "mat-option", 8);
            i0.ɵɵtext(22);
            i0.ɵɵpipe(23, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "mat-option", 9);
            i0.ɵɵtext(25);
            i0.ɵɵpipe(26, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "mat-option", 10);
            i0.ɵɵtext(28);
            i0.ɵɵpipe(29, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(30, InvoicePaymentDialogComponent_mat_error_30_Template, 3, 3, "mat-error", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "mat-form-field", 11)(32, "mat-label");
            i0.ɵɵtext(33);
            i0.ɵɵpipe(34, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(35, "input", 12);
            i0.ɵɵtemplate(36, InvoicePaymentDialogComponent_mat_error_36_Template, 3, 3, "mat-error", 5);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "mat-form-field", 11)(38, "mat-label");
            i0.ɵɵtext(39);
            i0.ɵɵpipe(40, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(41, "input", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "mat-form-field", 11)(43, "mat-label");
            i0.ɵɵtext(44);
            i0.ɵɵpipe(45, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(46, "textarea", 14);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(47, "mat-dialog-actions", 15)(48, "button", 16);
            i0.ɵɵlistener("click", function InvoicePaymentDialogComponent_Template_button_click_48_listener() { return ctx.cancel(); });
            i0.ɵɵtext(49);
            i0.ɵɵpipe(50, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "button", 17);
            i0.ɵɵlistener("click", function InvoicePaymentDialogComponent_Template_button_click_51_listener() { return ctx.save(); });
            i0.ɵɵelementStart(52, "mat-icon");
            i0.ɵɵtext(53);
            i0.ɵɵelementEnd();
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "t");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            let tmp_3_0;
            let tmp_4_0;
            let tmp_10_0;
            let tmp_12_0;
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 18, ctx.isEdit ? "Editar Pago" : "Agregar Pago"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 20, "Monto"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_3_0 = ctx.form.get("monto")) == null ? null : tmp_3_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_4_0 = ctx.form.get("monto")) == null ? null : tmp_4_0.hasError("min"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 22, "M\u00E9todo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 24, "Efectivo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 26, "Tarjeta"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(26, 28, "Transferencia"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(29, 30, "Cheque"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (tmp_10_0 = ctx.form.get("metodo")) == null ? null : tmp_10_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(34, 32, "Fecha"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_12_0 = ctx.form.get("fecha")) == null ? null : tmp_12_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(40, 34, "Referencia"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(45, 36, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 38, "Cancelar"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.isEdit ? "save" : "add");
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(55, 40, ctx.isEdit ? "Guardar" : "Agregar"), " ");
        } }, dependencies: [CommonModule, i1.NgIf, ReactiveFormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinValidator, i2.FormGroupDirective, i2.FormControlName, MatDialogModule, i3.MatDialogTitle, i3.MatDialogActions, i3.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, i4.MatError, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, TranslatePipe], styles: [".form-row[_ngcontent-%COMP%] { display: flex; gap: 16px; }\n    .form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] { flex: 1; }\n    .full-width[_ngcontent-%COMP%] { width: 100%; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoicePaymentDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-payment-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, TranslatePipe], template: `
    <h2 mat-dialog-title>{{ (isEdit ? 'Editar Pago' : 'Agregar Pago') | t }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>{{ 'Monto' | t }}</mat-label>
            <input matInput formControlName="monto" type="number" min="0.01" step="0.01" required>
            <mat-error *ngIf="form.get('monto')?.hasError('required')">{{ 'Este campo es requerido' | t }}</mat-error>
            <mat-error *ngIf="form.get('monto')?.hasError('min')">{{ 'Valor mínimo es 0.01' | t }}</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'Método' | t }}</mat-label>
            <mat-select formControlName="metodo" required>
              <mat-option value="Efectivo">{{ 'Efectivo' | t }}</mat-option>
              <mat-option value="Tarjeta">{{ 'Tarjeta' | t }}</mat-option>
              <mat-option value="Transferencia">{{ 'Transferencia' | t }}</mat-option>
              <mat-option value="Cheque">{{ 'Cheque' | t }}</mat-option>
            </mat-select>
            <mat-error *ngIf="form.get('metodo')?.hasError('required')">{{ 'Este campo es requerido' | t }}</mat-error>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>{{ 'Fecha' | t }}</mat-label>
          <input matInput formControlName="fecha" type="datetime-local" required>
          <mat-error *ngIf="form.get('fecha')?.hasError('required')">{{ 'Este campo es requerido' | t }}</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>{{ 'Referencia' | t }}</mat-label>
          <input matInput formControlName="referencia">
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>{{ 'Notas' | t }}</mat-label>
          <textarea matInput formControlName="notas" rows="2"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="cancel()">{{ 'Cancelar' | t }}</button>
      <button mat-raised-button color="primary" (click)="save()">
        <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>
        {{ (isEdit ? 'Guardar' : 'Agregar') | t }}
      </button>
    </mat-dialog-actions>
  `, styles: ["\n    .form-row { display: flex; gap: 16px; }\n    .form-row mat-form-field { flex: 1; }\n    .full-width { width: 100%; }\n  "] }]
    }], () => [{ type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MAT_DIALOG_DATA]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoicePaymentDialogComponent, { className: "InvoicePaymentDialogComponent", filePath: "app/features/facturacion/components/invoice-payment-dialog/invoice-payment-dialog.component.ts", lineNumber: 79 }); })();
//# sourceMappingURL=invoice-payment-dialog.component.js.map