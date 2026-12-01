import { Component, inject, Inject, Optional } from '@angular/core';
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
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/material/dialog";
import * as i3 from "@angular/material/input";
import * as i4 from "@angular/material/button";
import * as i5 from "@angular/material/icon";
import * as i6 from "@angular/material/datepicker";
export class VehicleRepairDialogComponent {
    fb = inject(FormBuilder);
    dialogRef = inject((MatDialogRef));
    isEdit = false;
    form = this.fb.group({
        descripcion: ['', [Validators.required, Validators.minLength(2)]],
        fecha: [new Date(), [Validators.required]],
        precio: [0, [Validators.required, Validators.min(0)]],
        notas: ['']
    });
    constructor(data) {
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
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const reparacion = {
            descripcion: v.descripcion.trim(),
            fecha: v.fecha,
            precio: Number(v.precio),
            notas: v.notas?.trim() || undefined
        };
        this.dialogRef.close(reparacion);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function VehicleRepairDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleRepairDialogComponent)(i0.ɵɵdirectiveInject(MAT_DIALOG_DATA, 8)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleRepairDialogComponent, selectors: [["app-vehicle-repair-dialog"]], decls: 49, vars: 33, consts: [["fechaPicker", ""], ["mat-dialog-title", ""], [3, "ngSubmit", "formGroup"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "descripcion", "required", ""], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "fecha", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "precio", "type", "number", "min", "0", "required", ""], ["matPrefix", ""], ["matInput", "", "formControlName", "notas", "rows", "2"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "submit"]], template: function VehicleRepairDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 1);
            i0.ɵɵtext(1);
            i0.ɵɵpipe(2, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "form", 2);
            i0.ɵɵlistener("ngSubmit", function VehicleRepairDialogComponent_Template_form_ngSubmit_3_listener() { return ctx.save(); });
            i0.ɵɵelementStart(4, "mat-dialog-content")(5, "mat-form-field", 3)(6, "mat-label");
            i0.ɵɵtext(7);
            i0.ɵɵpipe(8, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(9, "input", 4);
            i0.ɵɵelementStart(10, "mat-error");
            i0.ɵɵtext(11);
            i0.ɵɵpipe(12, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "div", 5)(14, "mat-form-field", 6)(15, "mat-label");
            i0.ɵɵtext(16);
            i0.ɵɵpipe(17, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(18, "input", 7)(19, "mat-datepicker-toggle", 8)(20, "mat-datepicker", null, 0);
            i0.ɵɵelementStart(22, "mat-error");
            i0.ɵɵtext(23);
            i0.ɵɵpipe(24, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "mat-form-field", 6)(26, "mat-label");
            i0.ɵɵtext(27);
            i0.ɵɵpipe(28, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(29, "input", 9);
            i0.ɵɵelementStart(30, "span", 10);
            i0.ɵɵtext(31, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "mat-error");
            i0.ɵɵtext(33);
            i0.ɵɵpipe(34, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(35, "mat-form-field", 3)(36, "mat-label");
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(39, "textarea", 11);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "mat-dialog-actions", 12)(41, "button", 13);
            i0.ɵɵlistener("click", function VehicleRepairDialogComponent_Template_button_click_41_listener() { return ctx.cancel(); });
            i0.ɵɵtext(42);
            i0.ɵɵpipe(43, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "button", 14)(45, "mat-icon");
            i0.ɵɵtext(46, "check");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const fechaPicker_r1 = i0.ɵɵreference(21);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 13, ctx.isEdit ? "Editar Reparaci\u00F3n" : "A\u00F1adir Reparaci\u00F3n"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 15, "Descripci\u00F3n"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 17, "Este campo es requerido"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(17, 19, "Fecha"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaPicker_r1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaPicker_r1);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(24, 21, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(28, 23, "Precio"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(34, 25, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(38, 27, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 29, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(48, 31, "Guardar"));
        } }, dependencies: [CommonModule,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, MatDialogModule, i2.MatDialogTitle, i2.MatDialogActions, i2.MatDialogContent, MatFormFieldModule, i3.MatFormField, i3.MatLabel, i3.MatError, i3.MatPrefix, i3.MatSuffix, MatInputModule, i3.MatInput, MatButtonModule, i4.MatButton, MatIconModule, i5.MatIcon, MatDatepickerModule, i6.MatDatepicker, i6.MatDatepickerInput, i6.MatDatepickerToggle, MatNativeDateModule,
            TranslatePipe], styles: [".form-row[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 16px;\r\n}\r\n\r\n.form-row[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.full-width[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleRepairDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-repair-dialog', standalone: true, imports: [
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
                ], template: "<h2 mat-dialog-title>{{ (isEdit ? 'Editar Reparaci\u00F3n' : 'A\u00F1adir Reparaci\u00F3n') | t }}</h2>\r\n<form [formGroup]=\"form\" (ngSubmit)=\"save()\">\r\n  <mat-dialog-content>\r\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n      <mat-label>{{ 'Descripci\u00F3n' | t }}</mat-label>\r\n      <input matInput formControlName=\"descripcion\" required>\r\n      <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n    </mat-form-field>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Fecha' | t }}</mat-label>\r\n        <input matInput [matDatepicker]=\"fechaPicker\" formControlName=\"fecha\" required>\r\n        <mat-datepicker-toggle matSuffix [for]=\"fechaPicker\"></mat-datepicker-toggle>\r\n        <mat-datepicker #fechaPicker></mat-datepicker>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Precio' | t }}</mat-label>\r\n        <input matInput formControlName=\"precio\" type=\"number\" min=\"0\" required>\r\n        <span matPrefix>\u20AC</span>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n      <mat-label>{{ 'Notas' | t }}</mat-label>\r\n      <textarea matInput formControlName=\"notas\" rows=\"2\"></textarea>\r\n    </mat-form-field>\r\n  </mat-dialog-content>\r\n  <mat-dialog-actions align=\"end\">\r\n    <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\r\n    <button mat-flat-button color=\"primary\" type=\"submit\"><mat-icon>check</mat-icon> {{ 'Guardar' | t }}</button>\r\n  </mat-dialog-actions>\r\n</form>\r\n", styles: [".form-row {\r\n  display: flex;\r\n  gap: 16px;\r\n}\r\n\r\n.form-row mat-form-field {\r\n  flex: 1;\r\n}\r\n\r\n.full-width {\r\n  width: 100%;\r\n}\r\n"] }]
    }], () => [{ type: undefined, decorators: [{
                type: Optional
            }, {
                type: Inject,
                args: [MAT_DIALOG_DATA]
            }] }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleRepairDialogComponent, { className: "VehicleRepairDialogComponent", filePath: "app/features/vehiculos/components/vehicle-repair-dialog/vehicle-repair-dialog.component.ts", lineNumber: 36 }); })();
//# sourceMappingURL=vehicle-repair-dialog.component.js.map