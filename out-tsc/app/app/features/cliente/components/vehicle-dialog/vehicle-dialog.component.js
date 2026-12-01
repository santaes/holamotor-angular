import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { CarCatalogService } from '../../../../core/services/car-catalog.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/dialog";
import * as i2 from "@angular/common";
import * as i3 from "@angular/forms";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/select";
import * as i8 from "@angular/material/autocomplete";
function VehicleDialogComponent_mat_option_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const name_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", name_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(name_r1);
} }
function VehicleDialogComponent_mat_option_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const model_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", model_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(model_r2);
} }
function VehicleDialogComponent_mat_option_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 18);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const year_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", year_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(year_r3);
} }
export class VehicleDialogComponent {
    dialogRef;
    fb = inject(FormBuilder);
    carCatalog = inject(CarCatalogService);
    carMakes = this.carCatalog.getCarMakes();
    makeNames = this.carCatalog.getMakeNames();
    years = this.carCatalog.getYears();
    filteredMakes$;
    filteredModels$;
    form = this.fb.group({
        marca: ['', [Validators.required, Validators.minLength(2)]],
        modelo: ['', [Validators.required, Validators.minLength(2)]],
        anio: [null, [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear() + 1)]],
        placa: ['', [Validators.required, Validators.minLength(3)]],
        vin: [''],
        color: [''],
        kilometraje: [0, [Validators.required, Validators.min(0)]]
    });
    constructor(dialogRef) {
        this.dialogRef = dialogRef;
        const marcaCtrl = this.form.get('marca');
        const modeloCtrl = this.form.get('modelo');
        this.filteredMakes$ = marcaCtrl.valueChanges.pipe(startWith(''), map(value => this.filterOptions(this.makeNames, value)));
        this.filteredModels$ = combineLatest([
            marcaCtrl.valueChanges.pipe(startWith('')),
            modeloCtrl.valueChanges.pipe(startWith(''))
        ]).pipe(map(([make, model]) => {
            const match = this.carCatalog.findMake(make);
            return match ? this.filterOptions(match.models, model) : [];
        }));
        marcaCtrl.valueChanges.subscribe(() => {
            modeloCtrl.setValue('');
            if (marcaCtrl.value) {
                modeloCtrl.enable({ emitEvent: false });
            }
            else {
                modeloCtrl.disable({ emitEvent: false });
            }
        });
        if (!marcaCtrl.value) {
            modeloCtrl.disable({ emitEvent: false });
        }
    }
    filterOptions(options, value) {
        const v = (value || '').trim().toLowerCase();
        return v ? options.filter(o => o.toLowerCase().includes(v)) : options;
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const v = this.form.getRawValue();
        const marca = v.marca.trim();
        const modelo = v.modelo.trim();
        const make = this.carCatalog.findMake(marca);
        const canonicalModel = make?.models.find(m => m.toLowerCase() === modelo.toLowerCase());
        const vehicle = {
            marca: make?.name ?? marca,
            modelo: canonicalModel ?? modelo,
            anio: Number(v.anio),
            placa: v.placa.trim().toUpperCase(),
            vin: v.vin?.trim() || '',
            color: v.color?.trim() || '',
            kilometraje: Number(v.kilometraje),
            clienteId: 0 // Will be set by parent
        };
        this.dialogRef.close(vehicle);
    }
    cancel() {
        this.dialogRef.close();
    }
    static ɵfac = function VehicleDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleDialogComponent)(i0.ɵɵdirectiveInject(i1.MatDialogRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleDialogComponent, selectors: [["app-vehicle-dialog"]], decls: 82, vars: 58, consts: [["marcaAuto", "matAutocomplete"], ["modeloAuto", "matAutocomplete"], ["mat-dialog-title", "", 1, "qc-title"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "marca", "cdkFocusInitial", "", "required", "", 3, "matAutocomplete"], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "modelo", "required", "", 3, "matAutocomplete"], ["formControlName", "anio", "required", ""], ["value", ""], ["matInput", "", "formControlName", "placa", "required", ""], ["matInput", "", "formControlName", "vin"], ["matInput", "", "formControlName", "color"], ["matInput", "", "formControlName", "kilometraje", "type", "number", "required", ""], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-flat-button", "", "color", "primary", "type", "submit"], [3, "value"]], template: function VehicleDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 2)(1, "mat-icon");
            i0.ɵɵtext(2, "directions_car");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "form", 3);
            i0.ɵɵlistener("ngSubmit", function VehicleDialogComponent_Template_form_ngSubmit_5_listener() { return ctx.save(); });
            i0.ɵɵelementStart(6, "mat-dialog-content")(7, "div", 4)(8, "mat-form-field", 5)(9, "mat-label");
            i0.ɵɵtext(10);
            i0.ɵɵpipe(11, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(12, "input", 6);
            i0.ɵɵelementStart(13, "mat-autocomplete", null, 0);
            i0.ɵɵtemplate(15, VehicleDialogComponent_mat_option_15_Template, 2, 2, "mat-option", 7);
            i0.ɵɵpipe(16, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "mat-error");
            i0.ɵɵtext(18);
            i0.ɵɵpipe(19, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "mat-form-field", 5)(21, "mat-label");
            i0.ɵɵtext(22);
            i0.ɵɵpipe(23, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(24, "input", 8);
            i0.ɵɵelementStart(25, "mat-autocomplete", null, 1);
            i0.ɵɵtemplate(27, VehicleDialogComponent_mat_option_27_Template, 2, 2, "mat-option", 7);
            i0.ɵɵpipe(28, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "mat-error");
            i0.ɵɵtext(30);
            i0.ɵɵpipe(31, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(32, "div", 4)(33, "mat-form-field", 5)(34, "mat-label");
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "mat-select", 9)(38, "mat-option", 10);
            i0.ɵɵtext(39);
            i0.ɵɵpipe(40, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(41, VehicleDialogComponent_mat_option_41_Template, 2, 2, "mat-option", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "mat-error");
            i0.ɵɵtext(43);
            i0.ɵɵpipe(44, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "mat-form-field", 5)(46, "mat-label");
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(49, "input", 11);
            i0.ɵɵelementStart(50, "mat-error");
            i0.ɵɵtext(51);
            i0.ɵɵpipe(52, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(53, "div", 4)(54, "mat-form-field", 5)(55, "mat-label");
            i0.ɵɵtext(56);
            i0.ɵɵpipe(57, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(58, "input", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "mat-form-field", 5)(60, "mat-label");
            i0.ɵɵtext(61);
            i0.ɵɵpipe(62, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(63, "input", 13);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "div", 4)(65, "mat-form-field", 5)(66, "mat-label");
            i0.ɵɵtext(67);
            i0.ɵɵpipe(68, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "input", 14);
            i0.ɵɵelementStart(70, "mat-error");
            i0.ɵɵtext(71);
            i0.ɵɵpipe(72, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(73, "mat-dialog-actions", 15)(74, "button", 16);
            i0.ɵɵlistener("click", function VehicleDialogComponent_Template_button_click_74_listener() { return ctx.cancel(); });
            i0.ɵɵtext(75);
            i0.ɵɵpipe(76, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "button", 17)(78, "mat-icon");
            i0.ɵɵtext(79, "check");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(80);
            i0.ɵɵpipe(81, "t");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const marcaAuto_r4 = i0.ɵɵreference(14);
            const modeloAuto_r5 = i0.ɵɵreference(26);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 22, "Nuevo veh\u00EDculo"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 24, "Marca"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", marcaAuto_r4);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(16, 26, ctx.filteredMakes$));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 28, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 30, "Modelo"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", modeloAuto_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(28, 32, ctx.filteredModels$));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(31, 34, "Este campo es requerido"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 36, "A\u00F1o"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(40, 38, "Seleccione un a\u00F1o"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.years);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(44, 40, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 42, "Placa"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(52, 44, "Este campo es requerido"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(57, 46, "VIN"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(62, 48, "Color"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 50, "Kilometraje"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(72, 52, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 54, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(81, 56, "Guardar"));
        } }, dependencies: [CommonModule, i2.NgForOf, ReactiveFormsModule, i3.ɵNgNoValidate, i3.DefaultValueAccessor, i3.NumberValueAccessor, i3.NgControlStatus, i3.NgControlStatusGroup, i3.RequiredValidator, i3.FormGroupDirective, i3.FormControlName, MatDialogModule, i1.MatDialogTitle, i1.MatDialogActions, i1.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, i4.MatError, MatInputModule, i4.MatInput, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatSelectModule, i7.MatSelect, i7.MatOption, MatAutocompleteModule, i8.MatAutocomplete, i8.MatAutocompleteTrigger, i2.AsyncPipe, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, MatAutocompleteModule, TranslatePipe], template: "<h2 mat-dialog-title class=\"qc-title\"><mat-icon>directions_car</mat-icon> {{ 'Nuevo veh\u00EDculo' | t }}</h2>\r\n<form [formGroup]=\"form\" (ngSubmit)=\"save()\">\r\n  <mat-dialog-content>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Marca' | t }}</mat-label>\r\n        <input matInput formControlName=\"marca\" [matAutocomplete]=\"marcaAuto\" cdkFocusInitial required>\r\n        <mat-autocomplete #marcaAuto=\"matAutocomplete\">\r\n          <mat-option *ngFor=\"let name of filteredMakes$ | async\" [value]=\"name\">{{ name }}</mat-option>\r\n        </mat-autocomplete>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Modelo' | t }}</mat-label>\r\n        <input matInput formControlName=\"modelo\" [matAutocomplete]=\"modeloAuto\" required>\r\n        <mat-autocomplete #modeloAuto=\"matAutocomplete\">\r\n          <mat-option *ngFor=\"let model of filteredModels$ | async\" [value]=\"model\">{{ model }}</mat-option>\r\n        </mat-autocomplete>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'A\u00F1o' | t }}</mat-label>\r\n        <mat-select formControlName=\"anio\" required>\r\n          <mat-option value=\"\">{{ 'Seleccione un a\u00F1o' | t }}</mat-option>\r\n          <mat-option *ngFor=\"let year of years\" [value]=\"year\">{{ year }}</mat-option>\r\n        </mat-select>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Placa' | t }}</mat-label>\r\n        <input matInput formControlName=\"placa\" required>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'VIN' | t }}</mat-label>\r\n        <input matInput formControlName=\"vin\">\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Color' | t }}</mat-label>\r\n        <input matInput formControlName=\"color\">\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Kilometraje' | t }}</mat-label>\r\n        <input matInput formControlName=\"kilometraje\" type=\"number\" required>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n  </mat-dialog-content>\r\n  <mat-dialog-actions align=\"end\">\r\n    <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\r\n    <button mat-flat-button color=\"primary\" type=\"submit\"><mat-icon>check</mat-icon> {{ 'Guardar' | t }}</button>\r\n  </mat-dialog-actions>\r\n</form>\r\n" }]
    }], () => [{ type: i1.MatDialogRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleDialogComponent, { className: "VehicleDialogComponent", filePath: "app/features/cliente/components/vehicle-dialog/vehicle-dialog.component.ts", lineNumber: 23 }); })();
//# sourceMappingURL=vehicle-dialog.component.js.map