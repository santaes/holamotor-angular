import { Component, inject, Inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/select";
import * as i8 from "@angular/material/datepicker";
function VehicleMaintenanceDialogComponent_mat_option_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 20);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const tipo_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", tipo_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 2, tipo_r1));
} }
export class VehicleMaintenanceDialogComponent {
    fb = inject(FormBuilder);
    dialogRef = inject((MatDialogRef));
    tipos = [
        'Aceite',
        'Filtro de aceite',
        'Filtro de aire',
        'Filtro de habitáculo',
        'Pastillas de freno',
        'Neumáticos',
        'Otro'
    ];
    kilometrajeActual = 0;
    isEdit = false;
    form = this.fb.group({
        tipo: ['Aceite', [Validators.required]],
        fecha: [new Date(), [Validators.required]],
        kilometraje: [0, [Validators.required, Validators.min(0)]],
        proximoCambioKm: [null, [Validators.min(0)]],
        proximoCambioFecha: [null],
        notas: ['']
    });
    constructor(data) {
        this.kilometrajeActual = data?.kilometrajeActual || 0;
        if (data?.registro) {
            this.isEdit = true;
            const r = data.registro;
            this.form.patchValue({
                tipo: r.tipo,
                fecha: r.fecha ? new Date(r.fecha) : new Date(),
                kilometraje: r.kilometraje,
                proximoCambioKm: r.proximoCambioKm ?? null,
                proximoCambioFecha: r.proximoCambioFecha ? new Date(r.proximoCambioFecha) : null,
                notas: r.notas || ''
            });
        }
        else if (this.kilometrajeActual > 0) {
            this.form.patchValue({ kilometraje: this.kilometrajeActual });
        }
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const registro = {
            tipo: v.tipo,
            fecha: v.fecha,
            kilometraje: Number(v.kilometraje),
            proximoCambioKm: v.proximoCambioKm != null ? Number(v.proximoCambioKm) : undefined,
            proximoCambioFecha: v.proximoCambioFecha || undefined,
            notas: v.notas?.trim() || undefined
        };
        this.dialogRef.close(registro);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function VehicleMaintenanceDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleMaintenanceDialogComponent)(i0.ɵɵdirectiveInject(MAT_DIALOG_DATA, 8)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleMaintenanceDialogComponent, selectors: [["app-vehicle-maintenance-dialog"]], decls: 70, vars: 45, consts: [["fechaPicker", ""], ["proximaFechaPicker", ""], ["mat-dialog-title", ""], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["formControlName", "tipo", "required", ""], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "fecha", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "kilometraje", "type", "number", "min", "0", "required", ""], ["matSuffix", ""], [1, "next-change-title"], ["matInput", "", "formControlName", "proximoCambioKm", "type", "number", "min", "0"], ["matInput", "", "formControlName", "proximoCambioFecha", 3, "matDatepicker"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "notas", "rows", "2"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "submit"], [3, "value"]], template: function VehicleMaintenanceDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 2);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "form", 3);
            i0.ɵɵlistener("ngSubmit", function VehicleMaintenanceDialogComponent_Template_form_ngSubmit_3_listener() { return ctx.save(); });
            i0.ɵɵelementStart(4, "mat-dialog-content")(5, "div", 4)(6, "mat-form-field", 5)(7, "mat-label");
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "mat-select", 6);
            i0.ɵɵtemplate(11, VehicleMaintenanceDialogComponent_mat_option_11_Template, 3, 4, "mat-option", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "mat-error");
            i0.ɵɵtext(13);
            i0.ɵɵpipe(14, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "mat-form-field", 5)(16, "mat-label");
            i0.ɵɵtext(17);
            i0.ɵɵpipe(18, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(19, "input", 8)(20, "mat-datepicker-toggle", 9)(21, "mat-datepicker", null, 0);
            i0.ɵɵelementStart(23, "mat-error");
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "div", 4)(27, "mat-form-field", 5)(28, "mat-label");
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(31, "input", 10);
            i0.ɵɵelementStart(32, "span", 11);
            i0.ɵɵtext(33, "km");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "mat-error");
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(37, "h3", 12);
            i0.ɵɵtext(38);
            i0.ɵɵpipe(39, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "div", 4)(41, "mat-form-field", 5)(42, "mat-label");
            i0.ɵɵtext(43);
            i0.ɵɵpipe(44, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(45, "input", 13);
            i0.ɵɵelementStart(46, "span", 11);
            i0.ɵɵtext(47, "km");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "mat-form-field", 5)(49, "mat-label");
            i0.ɵɵtext(50);
            i0.ɵɵpipe(51, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(52, "input", 14)(53, "mat-datepicker-toggle", 9)(54, "mat-datepicker", null, 1);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(56, "mat-form-field", 15)(57, "mat-label");
            i0.ɵɵtext(58);
            i0.ɵɵpipe(59, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(60, "textarea", 16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(61, "mat-dialog-actions", 17)(62, "button", 18);
            i0.ɵɵlistener("click", function VehicleMaintenanceDialogComponent_Template_button_click_62_listener() { return ctx.cancel(); });
            i0.ɵɵtext(63);
            i0.ɵɵpipe(64, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "button", 19)(66, "mat-icon");
            i0.ɵɵtext(67, "check");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(68);
            i0.ɵɵpipe(69, "t");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const fechaPicker_r2 = i0.ɵɵreference(22);
            const proximaFechaPicker_r3 = i0.ɵɵreference(55);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 19, ctx.isEdit ? "Editar Mantenimiento" : "Registrar Mantenimiento"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 21, "Tipo"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.tipos);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 23, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 25, "Fecha del cambio"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaPicker_r2);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaPicker_r2);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(25, 27, "Este campo es requerido"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(30, 29, "Kilometraje al cambiar"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 31, "Este campo es requerido"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(39, 33, "Pr\u00F3ximo cambio (manual)"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(44, 35, "Pr\u00F3ximo cambio a los (km)"));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(51, 37, "O a la fecha"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", proximaFechaPicker_r3);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", proximaFechaPicker_r3);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(59, 39, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(64, 41, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(69, 43, "Guardar"));
        } }, dependencies: [CommonModule, i1.NgForOf, ReactiveFormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MinValidator, i2.FormGroupDirective, i2.FormControlName, MatDialogModule, i3.MatDialogTitle, i3.MatDialogActions, i3.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, i4.MatError, i4.MatSuffix, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, MatDatepickerModule, i8.MatDatepicker, i8.MatDatepickerInput, i8.MatDatepickerToggle, MatNativeDateModule,
            TranslatePipe], styles: [".form-row[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 16px;\r\n}\r\n\r\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.full-width[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n.next-change-title[_ngcontent-%COMP%] {\r\n  margin: 8px 0 12px;\r\n  font-size: 0.95rem;\r\n  font-weight: 600;\r\n  color: var(--hm-text-2, #555);\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleMaintenanceDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-maintenance-dialog', standalone: true, imports: [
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
                ], template: "<h2 mat-dialog-title>{{ (isEdit ? 'Editar Mantenimiento' : 'Registrar Mantenimiento') | t }}</h2>\r\n<form [formGroup]=\"form\" (ngSubmit)=\"save()\">\r\n  <mat-dialog-content>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Tipo' | t }}</mat-label>\r\n        <mat-select formControlName=\"tipo\" required>\r\n          <mat-option *ngFor=\"let tipo of tipos\" [value]=\"tipo\">{{ tipo | t }}</mat-option>\r\n        </mat-select>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Fecha del cambio' | t }}</mat-label>\r\n        <input matInput [matDatepicker]=\"fechaPicker\" formControlName=\"fecha\" required>\r\n        <mat-datepicker-toggle matSuffix [for]=\"fechaPicker\"></mat-datepicker-toggle>\r\n        <mat-datepicker #fechaPicker></mat-datepicker>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Kilometraje al cambiar' | t }}</mat-label>\r\n        <input matInput formControlName=\"kilometraje\" type=\"number\" min=\"0\" required>\r\n        <span matSuffix>km</span>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <h3 class=\"next-change-title\">{{ 'Pr\u00F3ximo cambio (manual)' | t }}</h3>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Pr\u00F3ximo cambio a los (km)' | t }}</mat-label>\r\n        <input matInput formControlName=\"proximoCambioKm\" type=\"number\" min=\"0\">\r\n        <span matSuffix>km</span>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'O a la fecha' | t }}</mat-label>\r\n        <input matInput [matDatepicker]=\"proximaFechaPicker\" formControlName=\"proximoCambioFecha\">\r\n        <mat-datepicker-toggle matSuffix [for]=\"proximaFechaPicker\"></mat-datepicker-toggle>\r\n        <mat-datepicker #proximaFechaPicker></mat-datepicker>\r\n      </mat-form-field>\r\n    </div>\r\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n      <mat-label>{{ 'Notas' | t }}</mat-label>\r\n      <textarea matInput formControlName=\"notas\" rows=\"2\"></textarea>\r\n    </mat-form-field>\r\n  </mat-dialog-content>\r\n  <mat-dialog-actions align=\"end\">\r\n    <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\r\n    <button mat-flat-button color=\"primary\" type=\"submit\"><mat-icon>check</mat-icon> {{ 'Guardar' | t }}</button>\r\n  </mat-dialog-actions>\r\n</form>\r\n", styles: [".form-row {\r\n  display: flex;\r\n  gap: 16px;\r\n}\r\n\r\n.form-row mat-form-field {\r\n  flex: 1;\r\n}\r\n\r\n.full-width {\r\n  width: 100%;\r\n}\r\n\r\n.next-change-title {\r\n  margin: 8px 0 12px;\r\n  font-size: 0.95rem;\r\n  font-weight: 600;\r\n  color: var(--hm-text-2, #555);\r\n}\r\n"] }]
    }], () => [{ type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MAT_DIALOG_DATA]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleMaintenanceDialogComponent, { className: "VehicleMaintenanceDialogComponent", filePath: "app/features/vehiculos/components/vehicle-maintenance-dialog/vehicle-maintenance-dialog.component.ts", lineNumber: 39 }); })();
//# sourceMappingURL=vehicle-maintenance-dialog.component.js.map