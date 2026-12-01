import { Component, inject, Inject } from '@angular/core';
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
function InvoiceInfoDialogComponent_div_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 2)(1, "mat-form-field", 3)(2, "mat-label");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "input", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "mat-form-field", 3)(7, "mat-label");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(10, "input", 25);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 2, "Fecha Pago"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 4, "Descuento"));
} }
function toDateInputValue(d) {
    if (!d)
        return '';
    const date = d instanceof Date ? d : new Date(d);
    if (isNaN(date.getTime()))
        return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
export class InvoiceInfoDialogComponent {
    invoice;
    fb = inject(FormBuilder);
    dialogRef = inject((MatDialogRef));
    form = this.fb.group({
        estado: ['Enviada', [Validators.required]],
        metodoPago: [''],
        fechaEmision: ['', [Validators.required]],
        fechaVencimiento: ['', [Validators.required]],
        fechaPago: [''],
        descuento: [0, [Validators.min(0)]],
        notas: ['']
    });
    constructor(invoice) {
        this.invoice = invoice;
        this.form.patchValue({
            estado: invoice.estado,
            metodoPago: invoice.metodoPago || '',
            fechaEmision: toDateInputValue(invoice.fechaEmision),
            fechaVencimiento: toDateInputValue(invoice.fechaVencimiento),
            fechaPago: toDateInputValue(invoice.fechaPago),
            descuento: invoice.descuento || 0,
            notas: invoice.notas || ''
        });
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const result = {
            estado: v.estado,
            metodoPago: (v.metodoPago || undefined),
            fechaEmision: new Date(v.fechaEmision),
            fechaVencimiento: new Date(v.fechaVencimiento),
            fechaPago: v.fechaPago ? new Date(v.fechaPago) : undefined,
            descuento: Number(v.descuento) || 0,
            notas: v.notas?.trim() || undefined
        };
        this.dialogRef.close(result);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function InvoiceInfoDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoiceInfoDialogComponent)(i0.ɵɵdirectiveInject(MAT_DIALOG_DATA)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoiceInfoDialogComponent, selectors: [["app-invoice-info-dialog"]], decls: 72, vars: 56, consts: [["mat-dialog-title", ""], [3, "formGroup"], [1, "form-row"], ["appearance", "outline"], ["formControlName", "estado", "required", ""], ["value", "Borrador"], ["value", "Enviada"], ["value", "Pagada"], ["value", "Vencida"], ["value", "Cancelada"], ["formControlName", "metodoPago"], ["value", ""], ["value", "Efectivo"], ["value", "Tarjeta"], ["value", "Transferencia"], ["value", "Cheque"], ["matInput", "", "formControlName", "fechaEmision", "type", "date", "required", ""], ["matInput", "", "formControlName", "fechaVencimiento", "type", "date", "required", ""], ["class", "form-row", 4, "ngIf"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "notas", "rows", "3"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["matInput", "", "formControlName", "fechaPago", "type", "date"], ["matInput", "", "formControlName", "descuento", "type", "number", "min", "0", "step", "0.01"]], template: function InvoiceInfoDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 0);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "mat-dialog-content")(4, "form", 1)(5, "div", 2)(6, "mat-form-field", 3)(7, "mat-label");
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "mat-select", 4)(11, "mat-option", 5);
            i0.ɵɵtext(12);
            i0.ɵɵpipe(13, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "mat-option", 6);
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "mat-option", 7);
            i0.ɵɵtext(18);
            i0.ɵɵpipe(19, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "mat-option", 8);
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "mat-option", 9);
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "mat-form-field", 3)(27, "mat-label");
            i0.ɵɵtext(28);
            i0.ɵɵpipe(29, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "mat-select", 10)(31, "mat-option", 11);
            i0.ɵɵtext(32);
            i0.ɵɵpipe(33, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "mat-option", 12);
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "mat-option", 13);
            i0.ɵɵtext(38);
            i0.ɵɵpipe(39, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "mat-option", 14);
            i0.ɵɵtext(41);
            i0.ɵɵpipe(42, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "mat-option", 15);
            i0.ɵɵtext(44);
            i0.ɵɵpipe(45, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(46, "div", 2)(47, "mat-form-field", 3)(48, "mat-label");
            i0.ɵɵtext(49);
            i0.ɵɵpipe(50, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(51, "input", 16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "mat-form-field", 3)(53, "mat-label");
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(56, "input", 17);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(57, InvoiceInfoDialogComponent_div_57_Template, 11, 6, "div", 18);
            i0.ɵɵelementStart(58, "mat-form-field", 19)(59, "mat-label");
            i0.ɵɵtext(60);
            i0.ɵɵpipe(61, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(62, "textarea", 20);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(63, "mat-dialog-actions", 21)(64, "button", 22);
            i0.ɵɵlistener("click", function InvoiceInfoDialogComponent_Template_button_click_64_listener() { return ctx.cancel(); });
            i0.ɵɵtext(65);
            i0.ɵɵpipe(66, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "button", 23);
            i0.ɵɵlistener("click", function InvoiceInfoDialogComponent_Template_button_click_67_listener() { return ctx.save(); });
            i0.ɵɵelementStart(68, "mat-icon");
            i0.ɵɵtext(69, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(70);
            i0.ɵɵpipe(71, "t");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            let tmp_16_0;
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 20, "Editar Informaci\u00F3n de la Factura"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 22, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(13, 24, "Borrador"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 26, "Enviada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 28, "Pagada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 30, "Vencida"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(25, 32, "Cancelada"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(29, 34, "M\u00E9todo de Pago"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(33, 36, "Seleccionar"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 38, "Efectivo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(39, 40, "Tarjeta"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(42, 42, "Transferencia"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(45, 44, "Cheque"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 46, "Fecha Emisi\u00F3n"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(55, 48, "Fecha Vencimiento"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ((tmp_16_0 = ctx.form.get("estado")) == null ? null : tmp_16_0.value) === "Pagada");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(61, 50, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(66, 52, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(71, 54, "Guardar"), " ");
        } }, dependencies: [CommonModule, i1.NgIf, ReactiveFormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinValidator, i2.FormGroupDirective, i2.FormControlName, MatDialogModule, i3.MatDialogTitle, i3.MatDialogActions, i3.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, TranslatePipe], styles: [".form-row[_ngcontent-%COMP%] { display: flex; gap: 16px; }\n    .form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] { flex: 1; }\n    .full-width[_ngcontent-%COMP%] { width: 100%; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoiceInfoDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-info-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, TranslatePipe], template: `
    <h2 mat-dialog-title>{{ 'Editar Información de la Factura' | t }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>{{ 'Estado' | t }}</mat-label>
            <mat-select formControlName="estado" required>
              <mat-option value="Borrador">{{ 'Borrador' | t }}</mat-option>
              <mat-option value="Enviada">{{ 'Enviada' | t }}</mat-option>
              <mat-option value="Pagada">{{ 'Pagada' | t }}</mat-option>
              <mat-option value="Vencida">{{ 'Vencida' | t }}</mat-option>
              <mat-option value="Cancelada">{{ 'Cancelada' | t }}</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'Método de Pago' | t }}</mat-label>
            <mat-select formControlName="metodoPago">
              <mat-option value="">{{ 'Seleccionar' | t }}</mat-option>
              <mat-option value="Efectivo">{{ 'Efectivo' | t }}</mat-option>
              <mat-option value="Tarjeta">{{ 'Tarjeta' | t }}</mat-option>
              <mat-option value="Transferencia">{{ 'Transferencia' | t }}</mat-option>
              <mat-option value="Cheque">{{ 'Cheque' | t }}</mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="form-row">
          <mat-form-field appearance="outline">
            <mat-label>{{ 'Fecha Emisión' | t }}</mat-label>
            <input matInput formControlName="fechaEmision" type="date" required>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'Fecha Vencimiento' | t }}</mat-label>
            <input matInput formControlName="fechaVencimiento" type="date" required>
          </mat-form-field>
        </div>

        <div class="form-row" *ngIf="form.get('estado')?.value === 'Pagada'">
          <mat-form-field appearance="outline">
            <mat-label>{{ 'Fecha Pago' | t }}</mat-label>
            <input matInput formControlName="fechaPago" type="date">
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>{{ 'Descuento' | t }}</mat-label>
            <input matInput formControlName="descuento" type="number" min="0" step="0.01">
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>{{ 'Notas' | t }}</mat-label>
          <textarea matInput formControlName="notas" rows="3"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="cancel()">{{ 'Cancelar' | t }}</button>
      <button mat-raised-button color="primary" (click)="save()">
        <mat-icon>save</mat-icon>
        {{ 'Guardar' | t }}
      </button>
    </mat-dialog-actions>
  `, styles: ["\n    .form-row { display: flex; gap: 16px; }\n    .form-row mat-form-field { flex: 1; }\n    .full-width { width: 100%; }\n  "] }]
    }], () => [{ type: undefined, decorators: [{
                type: Inject,
                args: [MAT_DIALOG_DATA]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoiceInfoDialogComponent, { className: "InvoiceInfoDialogComponent", filePath: "app/features/facturacion/components/invoice-info-dialog/invoice-info-dialog.component.ts", lineNumber: 108 }); })();
//# sourceMappingURL=invoice-info-dialog.component.js.map