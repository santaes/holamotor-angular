import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/dialog";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/select";
import * as i8 from "@angular/material/datepicker";
function CommunicationDialogComponent_mat_error_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function CommunicationDialogComponent_mat_error_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function CommunicationDialogComponent_mat_error_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function CommunicationDialogComponent_mat_error_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00EDnimo 2 caracteres"));
} }
function CommunicationDialogComponent_mat_error_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function CommunicationDialogComponent_mat_error_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00EDnimo 5 caracteres"));
} }
export class CommunicationDialogComponent {
    dialogRef;
    fb = inject(FormBuilder);
    form = this.fb.group({
        tipo: ['Llamada', [Validators.required]],
        fecha: [new Date(), [Validators.required]],
        asunto: ['', [Validators.required, Validators.minLength(2)]],
        mensaje: ['', [Validators.required, Validators.minLength(5)]]
    });
    constructor(dialogRef) {
        this.dialogRef = dialogRef;
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const communication = {
            tipo: v.tipo,
            fecha: new Date(v.fecha),
            asunto: v.asunto.trim(),
            mensaje: v.mensaje.trim(),
            clienteId: 0 // Will be set by parent
        };
        this.dialogRef.close(communication);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function CommunicationDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CommunicationDialogComponent)(i0.ɵɵdirectiveInject(i1.MatDialogRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CommunicationDialogComponent, selectors: [["app-communication-dialog"]], decls: 56, vars: 42, consts: [["fechaPicker", ""], ["mat-dialog-title", ""], [3, "formGroup"], [1, "form-row"], ["appearance", "outline"], ["formControlName", "tipo", "required", ""], ["value", "Llamada"], ["value", "Email"], ["value", "SMS"], ["value", "WhatsApp"], [4, "ngIf"], ["matInput", "", "formControlName", "fecha", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "asunto", "required", ""], ["matInput", "", "formControlName", "mensaje", "rows", "4", "required", ""], ["align", "end"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"]], template: function CommunicationDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 1);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "mat-dialog-content")(4, "form", 2)(5, "div", 3)(6, "mat-form-field", 4)(7, "mat-label");
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "mat-select", 5)(11, "mat-option", 6);
            i0.ɵɵtext(12);
            i0.ɵɵpipe(13, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "mat-option", 7);
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "mat-option", 8);
            i0.ɵɵtext(18);
            i0.ɵɵpipe(19, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(20, "mat-option", 9);
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(23, CommunicationDialogComponent_mat_error_23_Template, 3, 3, "mat-error", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "mat-form-field", 4)(25, "mat-label");
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(28, "input", 11)(29, "mat-datepicker-toggle", 12)(30, "mat-datepicker", null, 0);
            i0.ɵɵtemplate(32, CommunicationDialogComponent_mat_error_32_Template, 3, 3, "mat-error", 10);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "mat-form-field", 13)(34, "mat-label");
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(37, "input", 14);
            i0.ɵɵtemplate(38, CommunicationDialogComponent_mat_error_38_Template, 3, 3, "mat-error", 10)(39, CommunicationDialogComponent_mat_error_39_Template, 3, 3, "mat-error", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "mat-form-field", 13)(41, "mat-label");
            i0.ɵɵtext(42);
            i0.ɵɵpipe(43, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(44, "textarea", 15);
            i0.ɵɵtemplate(45, CommunicationDialogComponent_mat_error_45_Template, 3, 3, "mat-error", 10)(46, CommunicationDialogComponent_mat_error_46_Template, 3, 3, "mat-error", 10);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(47, "mat-dialog-actions", 16)(48, "button", 17);
            i0.ɵɵlistener("click", function CommunicationDialogComponent_Template_button_click_48_listener() { return ctx.cancel(); });
            i0.ɵɵtext(49);
            i0.ɵɵpipe(50, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "button", 18);
            i0.ɵɵlistener("click", function CommunicationDialogComponent_Template_button_click_51_listener() { return ctx.save(); });
            i0.ɵɵelementStart(52, "mat-icon");
            i0.ɵɵtext(53, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "t");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            let tmp_8_0;
            let tmp_12_0;
            let tmp_14_0;
            let tmp_15_0;
            let tmp_17_0;
            let tmp_18_0;
            const fechaPicker_r1 = i0.ɵɵreference(31);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 20, "Agregar Comunicaci\u00F3n"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 22, "Tipo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(13, 24, "Llamada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 26, "Email"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 28, "SMS"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 30, "WhatsApp"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (tmp_8_0 = ctx.form.get("tipo")) == null ? null : tmp_8_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 32, "Fecha"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaPicker_r1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaPicker_r1);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_12_0 = ctx.form.get("fecha")) == null ? null : tmp_12_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 34, "Asunto"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_14_0 = ctx.form.get("asunto")) == null ? null : tmp_14_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_15_0 = ctx.form.get("asunto")) == null ? null : tmp_15_0.hasError("minlength"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 36, "Mensaje"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_17_0 = ctx.form.get("mensaje")) == null ? null : tmp_17_0.hasError("required"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_18_0 = ctx.form.get("mensaje")) == null ? null : tmp_18_0.hasError("minlength"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 38, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(55, 40, "Agregar"), " ");
        } }, dependencies: [CommonModule, i2.NgIf, ReactiveFormsModule, i3.ɵNgNoValidate, i3.DefaultValueAccessor, i3.NgControlStatus, i3.NgControlStatusGroup, i3.RequiredValidator, i3.FormGroupDirective, i3.FormControlName, MatDialogModule, i1.MatDialogTitle, i1.MatDialogActions, i1.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, i4.MatError, i4.MatSuffix, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, MatDatepickerModule, i8.MatDatepicker, i8.MatDatepickerInput, i8.MatDatepickerToggle, MatNativeDateModule,
            TranslatePipe], styles: [".full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.form-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 15px;\n}\n\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\nmat-dialog-content[_ngcontent-%COMP%] {\n  min-width: 400px;\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CommunicationDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-communication-dialog', standalone: true, imports: [
                    CommonModule,
                    ReactiveFormsModule,
                    MatDialogModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatButtonModule,
                    MatIconModule,
                    MatSelectModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    TranslatePipe
                ], template: "<h2 mat-dialog-title>{{ 'Agregar Comunicaci\u00F3n' | t }}</h2>\n<mat-dialog-content>\n  <form [formGroup]=\"form\">\n    <div class=\"form-row\">\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Tipo' | t }}</mat-label>\n        <mat-select formControlName=\"tipo\" required>\n          <mat-option value=\"Llamada\">{{ 'Llamada' | t }}</mat-option>\n          <mat-option value=\"Email\">{{ 'Email' | t }}</mat-option>\n          <mat-option value=\"SMS\">{{ 'SMS' | t }}</mat-option>\n          <mat-option value=\"WhatsApp\">{{ 'WhatsApp' | t }}</mat-option>\n        </mat-select>\n        <mat-error *ngIf=\"form.get('tipo')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      </mat-form-field>\n\n      <mat-form-field appearance=\"outline\">\n        <mat-label>{{ 'Fecha' | t }}</mat-label>\n        <input matInput [matDatepicker]=\"fechaPicker\" formControlName=\"fecha\" required>\n        <mat-datepicker-toggle matSuffix [for]=\"fechaPicker\"></mat-datepicker-toggle>\n        <mat-datepicker #fechaPicker></mat-datepicker>\n        <mat-error *ngIf=\"form.get('fecha')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      </mat-form-field>\n    </div>\n\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\n      <mat-label>{{ 'Asunto' | t }}</mat-label>\n      <input matInput formControlName=\"asunto\" required>\n      <mat-error *ngIf=\"form.get('asunto')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      <mat-error *ngIf=\"form.get('asunto')?.hasError('minlength')\">{{ 'M\u00EDnimo 2 caracteres' | t }}</mat-error>\n    </mat-form-field>\n\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\n      <mat-label>{{ 'Mensaje' | t }}</mat-label>\n      <textarea matInput formControlName=\"mensaje\" rows=\"4\" required></textarea>\n      <mat-error *ngIf=\"form.get('mensaje')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n      <mat-error *ngIf=\"form.get('mensaje')?.hasError('minlength')\">{{ 'M\u00EDnimo 5 caracteres' | t }}</mat-error>\n    </mat-form-field>\n  </form>\n</mat-dialog-content>\n<mat-dialog-actions align=\"end\">\n  <button mat-button (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n  <button mat-raised-button color=\"primary\" (click)=\"save()\">\n    <mat-icon>add</mat-icon>\n    {{ 'Agregar' | t }}\n  </button>\n</mat-dialog-actions>\n", styles: [".full-width {\n  width: 100%;\n}\n\n.form-row {\n  display: flex;\n  gap: 15px;\n}\n\n.form-row mat-form-field {\n  flex: 1;\n}\n\nmat-dialog-content {\n  min-width: 400px;\n}\n"] }]
    }], () => [{ type: i1.MatDialogRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CommunicationDialogComponent, { className: "CommunicationDialogComponent", filePath: "app/features/cliente/components/communication-dialog/communication-dialog.component.ts", lineNumber: 34 }); })();
//# sourceMappingURL=communication-dialog.component.js.map