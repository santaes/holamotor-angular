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
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/select";
function InvoiceItemDialogComponent_mat_error_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function InvoiceItemDialogComponent_mat_error_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00EDnimo 2 caracteres"));
} }
function InvoiceItemDialogComponent_mat_error_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function InvoiceItemDialogComponent_mat_error_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00EDnimo 1"));
} }
function InvoiceItemDialogComponent_mat_error_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function InvoiceItemDialogComponent_mat_error_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Valor m\u00EDnimo es 0"));
} }
function InvoiceItemDialogComponent_mat_error_42_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
export class InvoiceItemDialogComponent {
    fb = inject(FormBuilder);
    dialogRef = inject((MatDialogRef));
    isEdit = false;
    form = this.fb.group({
        descripcion: ['', [Validators.required, Validators.minLength(2)]],
        cantidad: [1, [Validators.required, Validators.min(1)]],
        precioUnitario: [0, [Validators.required, Validators.min(0)]],
        tipo: ['Servicio', [Validators.required]]
    });
    constructor(data) {
        if (data) {
            this.isEdit = true;
            this.form.patchValue({
                descripcion: data.descripcion,
                cantidad: data.cantidad,
                precioUnitario: data.precioUnitario,
                tipo: data.tipo
            });
        }
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const item = {
            descripcion: v.descripcion.trim(),
            cantidad: Number(v.cantidad),
            precioUnitario: Number(v.precioUnitario),
            subtotal: Number(v.cantidad) * Number(v.precioUnitario),
            tipo: v.tipo
        };
        this.dialogRef.close(item);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function InvoiceItemDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoiceItemDialogComponent)(i0.ɵɵdirectiveInject(MAT_DIALOG_DATA, 8)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoiceItemDialogComponent, selectors: [["app-invoice-item-dialog"]], decls: 58, vars: 45, consts: [["mat-dialog-title", ""], [3, "formGroup"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "descripcion", "required", ""], [4, "ngIf"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "cantidad", "type", "number", "min", "1", "required", ""], ["matInput", "", "formControlName", "precioUnitario", "type", "number", "min", "0", "required", ""], ["formControlName", "tipo", "required", ""], ["value", "Parte"], ["value", "Labor"], ["value", "Servicio"], ["matInput", "", "disabled", "", 3, "value"], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"]], template: function InvoiceItemDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 0);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "mat-dialog-content")(4, "form", 1)(5, "mat-form-field", 2)(6, "mat-label");
            i0.ɵɵtext(7);
            i0.ɵɵpipe(8, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(9, "input", 3);
            i0.ɵɵtemplate(10, InvoiceItemDialogComponent_mat_error_10_Template, 3, 3, "mat-error", 4)(11, InvoiceItemDialogComponent_mat_error_11_Template, 3, 3, "mat-error", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "div", 5)(13, "mat-form-field", 6)(14, "mat-label");
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(17, "input", 7);
            i0.ɵɵtemplate(18, InvoiceItemDialogComponent_mat_error_18_Template, 3, 3, "mat-error", 4)(19, InvoiceItemDialogComponent_mat_error_19_Template, 3, 3, "mat-error", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "mat-form-field", 6)(21, "mat-label");
            i0.ɵɵtext(22);
            i0.ɵɵpipe(23, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(24, "input", 8);
            i0.ɵɵtemplate(25, InvoiceItemDialogComponent_mat_error_25_Template, 3, 3, "mat-error", 4)(26, InvoiceItemDialogComponent_mat_error_26_Template, 3, 3, "mat-error", 4);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "div", 5)(28, "mat-form-field", 6)(29, "mat-label");
            i0.ɵɵtext(30);
            i0.ɵɵpipe(31, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "mat-select", 9)(33, "mat-option", 10);
            i0.ɵɵtext(34);
            i0.ɵɵpipe(35, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "mat-option", 11);
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "mat-option", 12);
            i0.ɵɵtext(40);
            i0.ɵɵpipe(41, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(42, InvoiceItemDialogComponent_mat_error_42_Template, 3, 3, "mat-error", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "mat-form-field", 6)(44, "mat-label");
            i0.ɵɵtext(45);
            i0.ɵɵpipe(46, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(47, "input", 13);
            i0.ɵɵpipe(48, "money");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(49, "mat-dialog-actions", 14)(50, "button", 15);
            i0.ɵɵlistener("click", function InvoiceItemDialogComponent_Template_button_click_50_listener() { return ctx.cancel(); });
            i0.ɵɵtext(51);
            i0.ɵɵpipe(52, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "button", 16);
            i0.ɵɵlistener("click", function InvoiceItemDialogComponent_Template_button_click_53_listener() { return ctx.save(); });
            i0.ɵɵelementStart(54, "mat-icon");
            i0.ɵɵtext(55);
            i0.ɵɵelementEnd();
            i0.ɵɵtext(56);
            i0.ɵɵpipe(57, "t");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            let tmp_3_0;
            let tmp_4_0;
            let tmp_6_0;
            let tmp_7_0;
            let tmp_9_0;
            let tmp_10_0;
            let tmp_15_0;
            let tmp_17_0;
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 21, ctx.isEdit ? "Editar Posici\u00F3n" : "Agregar Posici\u00F3n"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 23, "Descripci\u00F3n"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_3_0 = ctx.form.get("descripcion")) == null ? null : tmp_3_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_4_0 = ctx.form.get("descripcion")) == null ? null : tmp_4_0.hasError("minlength"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 25, "Cantidad"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_6_0 = ctx.form.get("cantidad")) == null ? null : tmp_6_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_7_0 = ctx.form.get("cantidad")) == null ? null : tmp_7_0.hasError("min"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 27, "Precio Unitario"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_9_0 = ctx.form.get("precioUnitario")) == null ? null : tmp_9_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_10_0 = ctx.form.get("precioUnitario")) == null ? null : tmp_10_0.hasError("min"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(31, 29, "Tipo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(35, 31, "Parte"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(38, 33, "Labor"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(41, 35, "Servicio"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (tmp_15_0 = ctx.form.get("tipo")) == null ? null : tmp_15_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(46, 37, "Subtotal"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", i0.ɵɵpipeBind1(48, 39, (((tmp_17_0 = ctx.form.get("cantidad")) == null ? null : tmp_17_0.value) || 0) * (((tmp_17_0 = ctx.form.get("precioUnitario")) == null ? null : tmp_17_0.value) || 0)));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(52, 41, "Cancelar"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.isEdit ? "save" : "add");
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(57, 43, ctx.isEdit ? "Guardar" : "Agregar"), " ");
        } }, dependencies: [CommonModule, i1.NgIf, ReactiveFormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinValidator, i2.FormGroupDirective, i2.FormControlName, MatDialogModule, i3.MatDialogTitle, i3.MatDialogActions, i3.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, i4.MatError, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, TranslatePipe, MoneyPipe], styles: [".full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 15px;\n}\n\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\nmat-dialog-content[_ngcontent-%COMP%] {\n  min-width: 400px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoiceItemDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-item-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, TranslatePipe, MoneyPipe], template: "<h2 mat-dialog-title>{{ (isEdit ? 'Editar Posici\u00F3n' : 'Agregar Posici\u00F3n') | t }}</h2>\n<mat-dialog-content>\n  <form [formGroup]=\"form\">\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\n      <mat-label>{{ 'Descripci\u00F3n' | t }}</mat-label>\n      <input matInput formControlName=\"descripcion\" required>\n      <mat-error *ngIf=\"form.get('descripcion')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      <mat-error *ngIf=\"form.get('descripcion')?.hasError('minlength')\">{{ 'M\u00EDnimo 2 caracteres' | t }}</mat-error>\n    </mat-form-field>\n\n    <div class=\"form-row\">\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Cantidad' | t }}</mat-label>\n        <input matInput formControlName=\"cantidad\" type=\"number\" min=\"1\" required>\n        <mat-error *ngIf=\"form.get('cantidad')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n        <mat-error *ngIf=\"form.get('cantidad')?.hasError('min')\">{{ 'M\u00EDnimo 1' | t }}</mat-error>\n      </mat-form-field>\n\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Precio Unitario' | t }}</mat-label>\n        <input matInput formControlName=\"precioUnitario\" type=\"number\" min=\"0\" required>\n        <mat-error *ngIf=\"form.get('precioUnitario')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n        <mat-error *ngIf=\"form.get('precioUnitario')?.hasError('min')\">{{ 'Valor m\u00EDnimo es 0' | t }}</mat-error>\n      </mat-form-field>\n    </div>\n\n    <div class=\"form-row\">\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Tipo' | t }}</mat-label>\n        <mat-select formControlName=\"tipo\" required>\n          <mat-option value=\"Parte\">{{ 'Parte' | t }}</mat-option>\n          <mat-option value=\"Labor\">{{ 'Labor' | t }}</mat-option>\n          <mat-option value=\"Servicio\">{{ 'Servicio' | t }}</mat-option>\n        </mat-select>\n        <mat-error *ngIf=\"form.get('tipo')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      </mat-form-field>\n\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Subtotal' | t }}</mat-label>\n        <input matInput [value]=\"(form.get('cantidad')?.value || 0) * (form.get('precioUnitario')?.value || 0) | money\" disabled>\n      </mat-form-field>\n    </div>\n  </form>\n</mat-dialog-content>\n<mat-dialog-actions align=\"end\">\n  <button mat-button (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n  <button mat-raised-button color=\"primary\" (click)=\"save()\">\n    <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>\n    {{ (isEdit ? 'Guardar' : 'Agregar') | t }}\n  </button>\n</mat-dialog-actions>\n", styles: [".full-width {\n  width: 100%;\n}\n\n.form-row {\n  display: flex;\n  gap: 15px;\n}\n\n.form-row mat-form-field {\n  flex: 1;\n}\n\nmat-dialog-content {\n  min-width: 400px;\n}\n"] }]
    }], () => [{ type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MAT_DIALOG_DATA]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoiceItemDialogComponent, { className: "InvoiceItemDialogComponent", filePath: "app/features/facturacion/components/invoice-item-dialog/invoice-item-dialog.component.ts", lineNumber: 21 }); })();
//# sourceMappingURL=invoice-item-dialog.component.js.map