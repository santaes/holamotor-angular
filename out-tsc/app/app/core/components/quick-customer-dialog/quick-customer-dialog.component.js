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
import { TranslatePipe } from '../../i18n/translate.pipe';
import { CarCatalogService } from '../../services/car-catalog.service';
import * as i0 from "@angular/core";
import * as i1 from "../../services/storage.service";
import * as i2 from "@angular/material/dialog";
import * as i3 from "@angular/common";
import * as i4 from "@angular/forms";
import * as i5 from "@angular/material/input";
import * as i6 from "@angular/material/button";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/select";
import * as i9 from "@angular/material/autocomplete";
function QuickCustomerDialogComponent_mat_option_52_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const name_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", name_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(name_r1);
} }
function QuickCustomerDialogComponent_mat_option_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const model_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", model_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(model_r2);
} }
function QuickCustomerDialogComponent_mat_option_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 20);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const year_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", year_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(year_r3);
} }
/** Small dialog to register a customer (and optionally a vehicle) without leaving the current form. */
export class QuickCustomerDialogComponent {
    storage;
    dialogRef;
    fb = inject(FormBuilder);
    carCatalog = inject(CarCatalogService);
    carMakes = this.carCatalog.getCarMakes();
    makeNames = this.carCatalog.getMakeNames();
    years = this.carCatalog.getYears();
    filteredMakes$;
    filteredModels$;
    form = this.fb.group({
        nombre: ['', [Validators.required, Validators.minLength(2)]],
        apellido: ['', Validators.required],
        telefono: ['', Validators.required],
        email: ['', Validators.email],
        marca: [''],
        modelo: [''],
        anio: [null],
        placa: ['']
    });
    constructor(storage, dialogRef) {
        this.storage = storage;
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
        const customers = this.storage.getItem('customers') || [];
        const id = Math.max(0, ...customers.map(c => Number(c.id) || 0)) + 1;
        const vehicles = [];
        if (v.marca || v.modelo || v.placa) {
            const vehicleId = Math.max(0, ...customers.flatMap(c => c.vehiculos || []).map((x) => Number(x.id) || 0)) + 1;
            const marca = (v.marca || '').trim();
            const modelo = (v.modelo || '').trim();
            const make = this.carCatalog.findMake(marca);
            const canonicalModel = make?.models.find(m => m.toLowerCase() === modelo.toLowerCase());
            vehicles.push({
                id: vehicleId,
                marca: make?.name ?? marca,
                modelo: canonicalModel ?? modelo,
                anio: Number(v.anio) || new Date().getFullYear(),
                placa: (v.placa || '').toUpperCase(),
                color: '',
                kilometraje: 0,
                clienteId: id
            });
        }
        const customer = {
            id,
            nombre: (v.nombre || '').trim(),
            apellido: (v.apellido || '').trim(),
            email: (v.email || '').trim(),
            telefono: (v.telefono || '').trim(),
            direccion: '',
            ciudad: '',
            codigoPostal: '',
            fechaRegistro: new Date(),
            lealtadPuntos: 0,
            nivelLealtad: 'Bronce',
            estado: 'Activo',
            vehiculos: vehicles,
            historialComunicaciones: []
        };
        this.storage.setItem('customers', [...customers, customer]);
        this.dialogRef.close(customer);
    }
    static ɵfac = function QuickCustomerDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || QuickCustomerDialogComponent)(i0.ɵɵdirectiveInject(i1.StorageService), i0.ɵɵdirectiveInject(i2.MatDialogRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: QuickCustomerDialogComponent, selectors: [["app-quick-customer-dialog"]], decls: 87, vars: 61, consts: [["marcaAuto", "matAutocomplete"], ["modeloAuto", "matAutocomplete"], ["mat-dialog-title", "", 1, "qc-title"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "nombre", "cdkFocusInitial", "", "required", ""], ["matInput", "", "formControlName", "apellido", "required", ""], ["matInput", "", "formControlName", "telefono", "type", "tel", "required", ""], ["matInput", "", "formControlName", "email", "type", "email"], [1, "qc-section"], ["matInput", "", "formControlName", "marca", 3, "matAutocomplete"], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "modelo", 3, "matAutocomplete"], ["formControlName", "anio"], ["value", ""], ["matInput", "", "formControlName", "placa"], ["align", "end"], ["mat-button", "", "type", "button", "mat-dialog-close", ""], ["mat-flat-button", "", "color", "primary", "type", "submit"], [3, "value"]], template: function QuickCustomerDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 2)(1, "mat-icon");
            i0.ɵɵtext(2, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "form", 3);
            i0.ɵɵlistener("ngSubmit", function QuickCustomerDialogComponent_Template_form_ngSubmit_5_listener() { return ctx.save(); });
            i0.ɵɵelementStart(6, "mat-dialog-content")(7, "div", 4)(8, "mat-form-field", 5)(9, "mat-label");
            i0.ɵɵtext(10);
            i0.ɵɵpipe(11, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(12, "input", 6);
            i0.ɵɵelementStart(13, "mat-error");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "mat-form-field", 5)(17, "mat-label");
            i0.ɵɵtext(18);
            i0.ɵɵpipe(19, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(20, "input", 7);
            i0.ɵɵelementStart(21, "mat-error");
            i0.ɵɵtext(22);
            i0.ɵɵpipe(23, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "div", 4)(25, "mat-form-field", 5)(26, "mat-label");
            i0.ɵɵtext(27);
            i0.ɵɵpipe(28, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(29, "input", 8);
            i0.ɵɵelementStart(30, "mat-error");
            i0.ɵɵtext(31);
            i0.ɵɵpipe(32, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "mat-form-field", 5)(34, "mat-label");
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(37, "input", 9);
            i0.ɵɵelementStart(38, "mat-error");
            i0.ɵɵtext(39);
            i0.ɵɵpipe(40, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(41, "p", 10);
            i0.ɵɵtext(42);
            i0.ɵɵpipe(43, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(44, "div", 4)(45, "mat-form-field", 5)(46, "mat-label");
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(49, "input", 11);
            i0.ɵɵelementStart(50, "mat-autocomplete", null, 0);
            i0.ɵɵtemplate(52, QuickCustomerDialogComponent_mat_option_52_Template, 2, 2, "mat-option", 12);
            i0.ɵɵpipe(53, "async");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(54, "mat-form-field", 5)(55, "mat-label");
            i0.ɵɵtext(56);
            i0.ɵɵpipe(57, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(58, "input", 13);
            i0.ɵɵelementStart(59, "mat-autocomplete", null, 1);
            i0.ɵɵtemplate(61, QuickCustomerDialogComponent_mat_option_61_Template, 2, 2, "mat-option", 12);
            i0.ɵɵpipe(62, "async");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(63, "div", 4)(64, "mat-form-field", 5)(65, "mat-label");
            i0.ɵɵtext(66);
            i0.ɵɵpipe(67, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "mat-select", 14)(69, "mat-option", 15);
            i0.ɵɵtext(70);
            i0.ɵɵpipe(71, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(72, QuickCustomerDialogComponent_mat_option_72_Template, 2, 2, "mat-option", 12);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(73, "mat-form-field", 5)(74, "mat-label");
            i0.ɵɵtext(75);
            i0.ɵɵpipe(76, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(77, "input", 16);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(78, "mat-dialog-actions", 17)(79, "button", 18);
            i0.ɵɵtext(80);
            i0.ɵɵpipe(81, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "button", 19)(83, "mat-icon");
            i0.ɵɵtext(84, "check");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(85);
            i0.ɵɵpipe(86, "t");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const marcaAuto_r4 = i0.ɵɵreference(51);
            const modeloAuto_r5 = i0.ɵɵreference(60);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 23, "Nuevo cliente"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 25, "Nombre"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 27, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 29, "Apellido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 31, "Este campo es requerido"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(28, 33, "Tel\u00E9fono"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 35, "Este campo es requerido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 37, "Email"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(40, 39, "Email inv\u00E1lido"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 41, "Veh\u00EDculo (opcional)"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 43, "Marca"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", marcaAuto_r4);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(53, 45, ctx.filteredMakes$));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(57, 47, "Modelo"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", modeloAuto_r5);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(62, 49, ctx.filteredModels$));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(67, 51, "A\u00F1o"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(71, 53, "Seleccione un a\u00F1o"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.years);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 55, "Placa"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(81, 57, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(86, 59, "Crear y seleccionar"));
        } }, dependencies: [CommonModule, i3.NgForOf, ReactiveFormsModule, i4.ɵNgNoValidate, i4.DefaultValueAccessor, i4.NgControlStatus, i4.NgControlStatusGroup, i4.RequiredValidator, i4.FormGroupDirective, i4.FormControlName, MatDialogModule, i2.MatDialogClose, i2.MatDialogTitle, i2.MatDialogActions, i2.MatDialogContent, MatFormFieldModule, i5.MatFormField, i5.MatLabel, i5.MatError, MatInputModule, i5.MatInput, MatButtonModule, i6.MatButton, MatIconModule, i7.MatIcon, MatSelectModule, i8.MatSelect, i8.MatOption, MatAutocompleteModule, i9.MatAutocomplete, i9.MatAutocompleteTrigger, i3.AsyncPipe, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(QuickCustomerDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-quick-customer-dialog', standalone: true, imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, MatAutocompleteModule, TranslatePipe], template: "<h2 mat-dialog-title class=\"qc-title\"><mat-icon>person_add</mat-icon> {{ 'Nuevo cliente' | t }}</h2>\r\n<form [formGroup]=\"form\" (ngSubmit)=\"save()\">\r\n  <mat-dialog-content>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Nombre' | t }}</mat-label>\r\n        <input matInput formControlName=\"nombre\" cdkFocusInitial required>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Apellido' | t }}</mat-label>\r\n        <input matInput formControlName=\"apellido\" required>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Tel\u00E9fono' | t }}</mat-label>\r\n        <input matInput formControlName=\"telefono\" type=\"tel\" required>\r\n        <mat-error>{{ 'Este campo es requerido' | t }}</mat-error>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Email' | t }}</mat-label>\r\n        <input matInput formControlName=\"email\" type=\"email\">\r\n        <mat-error>{{ 'Email inv\u00E1lido' | t }}</mat-error>\r\n      </mat-form-field>\r\n    </div>\r\n    <p class=\"qc-section\">{{ 'Veh\u00EDculo (opcional)' | t }}</p>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Marca' | t }}</mat-label>\r\n        <input matInput formControlName=\"marca\" [matAutocomplete]=\"marcaAuto\">\r\n        <mat-autocomplete #marcaAuto=\"matAutocomplete\">\r\n          <mat-option *ngFor=\"let name of filteredMakes$ | async\" [value]=\"name\">{{ name }}</mat-option>\r\n        </mat-autocomplete>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Modelo' | t }}</mat-label>\r\n        <input matInput formControlName=\"modelo\" [matAutocomplete]=\"modeloAuto\">\r\n        <mat-autocomplete #modeloAuto=\"matAutocomplete\">\r\n          <mat-option *ngFor=\"let model of filteredModels$ | async\" [value]=\"model\">{{ model }}</mat-option>\r\n        </mat-autocomplete>\r\n      </mat-form-field>\r\n    </div>\r\n    <div class=\"form-row\">\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'A\u00F1o' | t }}</mat-label>\r\n        <mat-select formControlName=\"anio\">\r\n          <mat-option value=\"\">{{ 'Seleccione un a\u00F1o' | t }}</mat-option>\r\n          <mat-option *ngFor=\"let year of years\" [value]=\"year\">{{ year }}</mat-option>\r\n        </mat-select>\r\n      </mat-form-field>\r\n      <mat-form-field appearance=\"outline\">\r\n        <mat-label>{{ 'Placa' | t }}</mat-label>\r\n        <input matInput formControlName=\"placa\">\r\n      </mat-form-field>\r\n    </div>\r\n  </mat-dialog-content>\r\n  <mat-dialog-actions align=\"end\">\r\n    <button mat-button type=\"button\" mat-dialog-close>{{ 'Cancelar' | t }}</button>\r\n    <button mat-flat-button color=\"primary\" type=\"submit\"><mat-icon>check</mat-icon> {{ 'Crear y seleccionar' | t }}</button>\r\n  </mat-dialog-actions>\r\n</form>\r\n" }]
    }], () => [{ type: i1.StorageService }, { type: i2.MatDialogRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(QuickCustomerDialogComponent, { className: "QuickCustomerDialogComponent", filePath: "app/core/components/quick-customer-dialog/quick-customer-dialog.component.ts", lineNumber: 24 }); })();
//# sourceMappingURL=quick-customer-dialog.component.js.map