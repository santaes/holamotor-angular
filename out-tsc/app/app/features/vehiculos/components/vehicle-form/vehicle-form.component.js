import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatTooltipModule } from '@angular/material/tooltip';
import { combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/router";
import * as i3 from "../../services/vehicle.service";
import * as i4 from "../../services/vehicle-lookup.service";
import * as i5 from "../../../../core/services/car-catalog.service";
import * as i6 from "@angular/material/snack-bar";
import * as i7 from "@angular/common";
import * as i8 from "@angular/material/card";
import * as i9 from "@angular/material/input";
import * as i10 from "@angular/material/button";
import * as i11 from "@angular/material/icon";
import * as i12 from "@angular/material/select";
import * as i13 from "@angular/material/autocomplete";
import * as i14 from "@angular/material/tooltip";
function VehicleFormComponent_mat_option_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r1.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", c_r1.nombre, " ", c_r1.apellido || "", " ");
} }
function VehicleFormComponent_mat_error_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function VehicleFormComponent_mat_option_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", m_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(m_r2);
} }
function VehicleFormComponent_mat_error_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, ctx_r2.getErrorMessage("marca")));
} }
function VehicleFormComponent_mat_option_45_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", m_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(m_r4);
} }
function VehicleFormComponent_mat_error_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, ctx_r2.getErrorMessage("modelo")));
} }
function VehicleFormComponent_mat_option_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const y_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", y_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(y_r5);
} }
function VehicleFormComponent_mat_error_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function VehicleFormComponent_mat_error_74_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function VehicleFormComponent_mat_icon_80_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-icon");
    i0.ɵɵtext(1, "hourglass_empty");
    i0.ɵɵelementEnd();
} }
export class VehicleFormComponent {
    fb;
    router;
    route;
    vehicleService;
    vehicleLookup;
    carCatalog;
    snackBar;
    form;
    isEditMode = false;
    isLoading = false;
    customerId = null;
    vehicleId = null;
    customers = [];
    pageTitle = 'Añadir Vehículo';
    carMakes = [];
    makeNames = [];
    years = [];
    isLookingUpVin = false;
    isLookingUpPlate = false;
    filteredMakes$;
    filteredModels$;
    constructor(fb, router, route, vehicleService, vehicleLookup, carCatalog, snackBar) {
        this.fb = fb;
        this.router = router;
        this.route = route;
        this.vehicleService = vehicleService;
        this.vehicleLookup = vehicleLookup;
        this.carCatalog = carCatalog;
        this.snackBar = snackBar;
        this.carMakes = this.carCatalog.getCarMakes();
        this.makeNames = this.carCatalog.getMakeNames();
        this.years = this.carCatalog.getYears();
        this.form = this.createForm();
        this.setupCatalogFilters();
    }
    ngOnInit() {
        this.vehicleService.getCustomers().subscribe(c => (this.customers = c));
        const cid = this.route.snapshot.paramMap.get('customerId');
        const vid = this.route.snapshot.paramMap.get('vehicleId');
        if (cid && vid) {
            this.isEditMode = true;
            this.customerId = +cid;
            this.vehicleId = +vid;
            this.pageTitle = 'Editar Vehículo';
            this.loadVehicle();
        }
        else {
            const preselected = this.route.snapshot.queryParamMap.get('clienteId');
            if (preselected) {
                this.form.patchValue({ clienteId: +preselected });
            }
        }
    }
    createForm() {
        return this.fb.group({
            // 0 = "Sin asignar": vehicles may be created before a customer is known
            clienteId: [0],
            marca: ['', [Validators.required, Validators.minLength(2)]],
            modelo: ['', [Validators.required, Validators.minLength(2)]],
            anio: [null, [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear() + 1)]],
            placa: ['', [Validators.required, Validators.minLength(3)]],
            vin: [''],
            color: [''],
            kilometraje: [0, [Validators.required, Validators.min(0)]]
        });
    }
    setupCatalogFilters() {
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
    lookupVin() {
        const vin = (this.form.get('vin')?.value || '').trim();
        if (vin.replace(/[^a-zA-Z0-9]/g, '').length < 11) {
            this.snackBar.open(t('Introduce un VIN válido (mínimo 11 caracteres)'), t('Cerrar'), { duration: 3500 });
            return;
        }
        this.isLookingUpVin = true;
        this.vehicleLookup.lookupByVin(vin).subscribe({
            next: (result) => {
                this.isLookingUpVin = false;
                if (result.found && result.marca && result.modelo) {
                    this.applyLookupResult(result);
                    this.snackBar.open(t('Datos del vehículo cargados'), t('Cerrar'), { duration: 3000 });
                }
                else {
                    this.snackBar.open(t('No se encontraron datos para ese VIN'), t('Cerrar'), { duration: 4000 });
                }
            },
            error: () => {
                this.isLookingUpVin = false;
                this.snackBar.open(t('Error al consultar el VIN'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    lookupPlate() {
        const plate = (this.form.get('placa')?.value || '').trim();
        if (plate.replace(/[\s-]/g, '').length < 4) {
            this.snackBar.open(t('Introduce una matrícula válida'), t('Cerrar'), { duration: 3000 });
            return;
        }
        this.isLookingUpPlate = true;
        this.vehicleLookup.lookupByPlate(plate).subscribe({
            next: (result) => {
                this.isLookingUpPlate = false;
                if (result.found && result.marca && result.modelo) {
                    this.applyLookupResult(result);
                    const owner = result.localMatches?.[0]?.customerName;
                    this.snackBar.open(owner ? t('Datos cargados — esta matrícula ya está registrada a nombre de') + ' ' + owner
                        : t('Datos del vehículo cargados'), t('Cerrar'), { duration: 5000 });
                }
                else {
                    this.snackBar.open(result.localMatches?.length
                        ? t('Matrícula ya registrada en el taller')
                        : t('No se encontraron datos para esa matrícula'), t('Cerrar'), { duration: 4000 });
                }
            },
            error: () => {
                this.isLookingUpPlate = false;
                this.snackBar.open(t('Error al consultar la matrícula'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    applyLookupResult(result) {
        // Canonicalize against the catalog so autocomplete/display use official names
        // (NHTSA returns e.g. "HONDA" while the catalog has "Honda").
        const make = result.marca ? this.carCatalog.findMake(result.marca) : undefined;
        const canonicalModel = make?.models.find(m => m.toLowerCase() === (result.modelo || '').toLowerCase());
        // marca must be patched before modelo: changing marca resets modelo in setupCatalogFilters.
        const patch = {};
        if (result.marca)
            patch['marca'] = make?.name ?? result.marca;
        if (result.modelo)
            patch['modelo'] = canonicalModel ?? result.modelo;
        if (result.anio)
            patch['anio'] = result.anio;
        if (result.color)
            patch['color'] = result.color;
        if (result.vin)
            patch['vin'] = result.vin;
        this.form.patchValue(patch);
    }
    loadVehicle() {
        if (!this.customerId || !this.vehicleId)
            return;
        this.vehicleService.getVehicleById(this.customerId, this.vehicleId).subscribe({
            next: (vehicle) => {
                this.form.patchValue({
                    clienteId: this.customerId,
                    marca: vehicle.marca,
                    modelo: vehicle.modelo,
                    anio: vehicle.anio,
                    placa: vehicle.placa,
                    vin: vehicle.vin || '',
                    color: vehicle.color || '',
                    kilometraje: vehicle.kilometraje || 0
                });
                // Owner stays editable only while the vehicle has no owner yet —
                // picking one here assigns the vehicle to that customer.
                if (this.customerId) {
                    this.form.get('clienteId')?.disable();
                }
            },
            error: () => {
                this.snackBar.open(t('Error al cargar vehículo'), t('Cerrar'), { duration: 3000 });
                this.router.navigate(['/vehiculos']);
            }
        });
    }
    onSubmit() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.isLoading = true;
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
            clienteId: Number(v.clienteId) || 0
        };
        let request;
        if (this.isEditMode && !this.customerId && vehicle.clienteId > 0) {
            // Unassigned vehicle being given an owner: move it into that customer's garage
            request = this.vehicleService.assignVehicle(this.vehicleId, vehicle.clienteId, vehicle);
        }
        else if (this.isEditMode) {
            request = this.vehicleService.updateVehicle(this.customerId, this.vehicleId, vehicle);
        }
        else {
            request = this.vehicleService.addVehicle(Number(v.clienteId) || null, vehicle);
        }
        request.subscribe({
            next: () => {
                this.isLoading = false;
                this.snackBar.open(this.isEditMode ? t('Vehículo actualizado') : t('Vehículo añadido'), t('Cerrar'), { duration: 3000 });
                this.router.navigate(['/vehiculos']);
            },
            error: () => {
                this.isLoading = false;
                this.snackBar.open(t('Error al guardar vehículo'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    cancel() {
        this.router.navigate(['/vehiculos']);
    }
    getErrorMessage(field) {
        const control = this.form.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('minlength')) {
            return t('Mínimo 2 caracteres');
        }
        return '';
    }
    static ɵfac = function VehicleFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i2.ActivatedRoute), i0.ɵɵdirectiveInject(i3.VehicleService), i0.ɵɵdirectiveInject(i4.VehicleLookupService), i0.ɵɵdirectiveInject(i5.CarCatalogService), i0.ɵɵdirectiveInject(i6.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleFormComponent, selectors: [["app-vehicle-form"]], decls: 83, vars: 70, consts: [["marcaAuto", "matAutocomplete"], ["modeloAuto", "matAutocomplete"], [1, "vehicle-form-container"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-grid"], ["appearance", "outline"], ["formControlName", "clienteId"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], ["matInput", "", "formControlName", "placa", 3, "placeholder"], ["matSuffix", "", "mat-icon-button", "", "type", "button", 3, "click", "disabled", "matTooltip"], [4, "ngIf"], ["matInput", "", "formControlName", "marca", 3, "matAutocomplete", "placeholder"], ["matInput", "", "formControlName", "modelo", 3, "matAutocomplete", "placeholder"], ["formControlName", "anio"], ["matInput", "", "formControlName", "color", 3, "placeholder"], ["matInput", "", "formControlName", "vin", 3, "placeholder"], ["matInput", "", "type", "number", "formControlName", "kilometraje", "min", "0"], [1, "form-actions"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"]], template: function VehicleFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 2)(1, "mat-card", 3)(2, "mat-card-header")(3, "mat-card-title");
            i0.ɵɵtext(4);
            i0.ɵɵpipe(5, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "mat-card-content")(7, "form", 4);
            i0.ɵɵlistener("ngSubmit", function VehicleFormComponent_Template_form_ngSubmit_7_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(8, "div", 5)(9, "mat-form-field", 6)(10, "mat-label");
            i0.ɵɵtext(11);
            i0.ɵɵpipe(12, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "mat-select", 7)(14, "mat-option", 8);
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(17, VehicleFormComponent_mat_option_17_Template, 2, 3, "mat-option", 9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "mat-form-field", 6)(19, "mat-label");
            i0.ɵɵtext(20);
            i0.ɵɵpipe(21, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(22, "input", 10);
            i0.ɵɵelementStart(23, "button", 11);
            i0.ɵɵpipe(24, "t");
            i0.ɵɵlistener("click", function VehicleFormComponent_Template_button_click_23_listener() { return ctx.lookupPlate(); });
            i0.ɵɵelementStart(25, "mat-icon");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(27, VehicleFormComponent_mat_error_27_Template, 3, 3, "mat-error", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "mat-form-field", 6)(29, "mat-label");
            i0.ɵɵtext(30);
            i0.ɵɵpipe(31, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(32, "input", 13);
            i0.ɵɵelementStart(33, "mat-autocomplete", null, 0);
            i0.ɵɵtemplate(35, VehicleFormComponent_mat_option_35_Template, 2, 2, "mat-option", 9);
            i0.ɵɵpipe(36, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(37, VehicleFormComponent_mat_error_37_Template, 3, 3, "mat-error", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "mat-form-field", 6)(39, "mat-label");
            i0.ɵɵtext(40);
            i0.ɵɵpipe(41, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(42, "input", 14);
            i0.ɵɵelementStart(43, "mat-autocomplete", null, 1);
            i0.ɵɵtemplate(45, VehicleFormComponent_mat_option_45_Template, 2, 2, "mat-option", 9);
            i0.ɵɵpipe(46, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(47, VehicleFormComponent_mat_error_47_Template, 3, 3, "mat-error", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "mat-form-field", 6)(49, "mat-label");
            i0.ɵɵtext(50);
            i0.ɵɵpipe(51, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "mat-select", 15);
            i0.ɵɵtemplate(53, VehicleFormComponent_mat_option_53_Template, 2, 2, "mat-option", 9);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(54, VehicleFormComponent_mat_error_54_Template, 3, 3, "mat-error", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "mat-form-field", 6)(56, "mat-label");
            i0.ɵɵtext(57);
            i0.ɵɵpipe(58, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(59, "input", 16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "mat-form-field", 6)(61, "mat-label");
            i0.ɵɵtext(62);
            i0.ɵɵpipe(63, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(64, "input", 17);
            i0.ɵɵelementStart(65, "button", 11);
            i0.ɵɵpipe(66, "t");
            i0.ɵɵlistener("click", function VehicleFormComponent_Template_button_click_65_listener() { return ctx.lookupVin(); });
            i0.ɵɵelementStart(67, "mat-icon");
            i0.ɵɵtext(68);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(69, "mat-form-field", 6)(70, "mat-label");
            i0.ɵɵtext(71);
            i0.ɵɵpipe(72, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(73, "input", 18);
            i0.ɵɵtemplate(74, VehicleFormComponent_mat_error_74_Template, 3, 3, "mat-error", 12);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(75, "div", 19)(76, "button", 20);
            i0.ɵɵlistener("click", function VehicleFormComponent_Template_button_click_76_listener() { return ctx.cancel(); });
            i0.ɵɵtext(77);
            i0.ɵɵpipe(78, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "button", 21);
            i0.ɵɵtemplate(80, VehicleFormComponent_mat_icon_80_Template, 2, 0, "mat-icon", 12);
            i0.ɵɵtext(81);
            i0.ɵɵpipe(82, "t");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            let tmp_13_0;
            let tmp_18_0;
            let tmp_23_0;
            let tmp_26_0;
            let tmp_35_0;
            const marcaAuto_r6 = i0.ɵɵreference(34);
            const modeloAuto_r7 = i0.ɵɵreference(44);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 38, ctx.pageTitle));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 40, "Propietario"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("value", 0);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 42, "Sin asignar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.customers);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 44, "Matr\u00EDcula"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", "Ej: 1234ABC");
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.isLookingUpPlate)("matTooltip", i0.ɵɵpipeBind1(24, 46, "Buscar por matr\u00EDcula"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.isLookingUpPlate ? "hourglass_empty" : "search");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_13_0 = ctx.form.get("placa")) == null ? null : tmp_13_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(31, 48, "Marca"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", marcaAuto_r6)("placeholder", "Ej: Toyota");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(36, 50, ctx.filteredMakes$));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (tmp_18_0 = ctx.form.get("marca")) == null ? null : tmp_18_0.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(41, 52, "Modelo"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", modeloAuto_r7)("placeholder", "Ej: Corolla");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(46, 54, ctx.filteredModels$));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (tmp_23_0 = ctx.form.get("modelo")) == null ? null : tmp_23_0.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(51, 56, "A\u00F1o"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.years);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (tmp_26_0 = ctx.form.get("anio")) == null ? null : tmp_26_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(58, 58, "Color"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", "Ej: Blanco");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(63, 60, "VIN / Bastidor"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", "N\u00FAmero de chasis");
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", ctx.isLookingUpVin)("matTooltip", i0.ɵɵpipeBind1(66, 62, "Buscar por VIN"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.isLookingUpVin ? "hourglass_empty" : "search");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(72, 64, "Kilometraje"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_35_0 = ctx.form.get("kilometraje")) == null ? null : tmp_35_0.hasError("required"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(78, 66, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.form.invalid || ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(82, 68, ctx.isEditMode ? "Guardar Cambios" : "A\u00F1adir Veh\u00EDculo"), " ");
        } }, dependencies: [CommonModule, i7.NgForOf, i7.NgIf, RouterModule,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, MatCardModule, i8.MatCard, i8.MatCardContent, i8.MatCardHeader, i8.MatCardTitle, MatFormFieldModule, i9.MatFormField, i9.MatLabel, i9.MatError, i9.MatSuffix, MatInputModule, i9.MatInput, MatButtonModule, i10.MatButton, i10.MatIconButton, MatIconModule, i11.MatIcon, MatSelectModule, i12.MatSelect, i12.MatOption, MatAutocompleteModule, i13.MatAutocomplete, i13.MatAutocompleteTrigger, MatTooltipModule, i14.MatTooltip, i7.AsyncPipe, TranslatePipe], styles: [".vehicle-form-container[_ngcontent-%COMP%] {\r\n  padding: 24px;\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.form-card[_ngcontent-%COMP%] {\r\n  padding: 24px;\r\n}\r\n\r\n.form-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\r\n  gap: 16px;\r\n  margin-top: 16px;\r\n}\r\n\r\n.form-grid[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n.form-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  margin-top: 24px;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleFormComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-form', standalone: true, imports: [
                    CommonModule,
                    RouterModule,
                    ReactiveFormsModule,
                    MatCardModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatButtonModule,
                    MatIconModule,
                    MatSelectModule,
                    MatAutocompleteModule,
                    MatTooltipModule,
                    TranslatePipe
                ], template: "<div class=\"vehicle-form-container\">\r\n  <mat-card class=\"form-card\">\r\n    <mat-card-header>\r\n      <mat-card-title>{{ pageTitle | t }}</mat-card-title>\r\n    </mat-card-header>\r\n\r\n    <mat-card-content>\r\n      <form [formGroup]=\"form\" (ngSubmit)=\"onSubmit()\">\r\n        <div class=\"form-grid\">\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Propietario' | t }}</mat-label>\r\n            <mat-select formControlName=\"clienteId\">\r\n              <mat-option [value]=\"0\">{{ 'Sin asignar' | t }}</mat-option>\r\n              <mat-option *ngFor=\"let c of customers\" [value]=\"c.id\">\r\n                {{ c.nombre }} {{ c.apellido || '' }}\r\n              </mat-option>\r\n            </mat-select>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Matr\u00EDcula' | t }}</mat-label>\r\n            <input matInput formControlName=\"placa\" [placeholder]=\"'Ej: 1234ABC'\">\r\n            <button matSuffix mat-icon-button type=\"button\" (click)=\"lookupPlate()\" [disabled]=\"isLookingUpPlate\"\r\n                    [matTooltip]=\"'Buscar por matr\u00EDcula' | t\">\r\n              <mat-icon>{{ isLookingUpPlate ? 'hourglass_empty' : 'search' }}</mat-icon>\r\n            </button>\r\n            <mat-error *ngIf=\"form.get('placa')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Marca' | t }}</mat-label>\r\n            <input matInput formControlName=\"marca\" [matAutocomplete]=\"marcaAuto\" [placeholder]=\"'Ej: Toyota'\">\r\n            <mat-autocomplete #marcaAuto=\"matAutocomplete\">\r\n              <mat-option *ngFor=\"let m of filteredMakes$ | async\" [value]=\"m\">{{ m }}</mat-option>\r\n            </mat-autocomplete>\r\n            <mat-error *ngIf=\"form.get('marca')?.invalid\">{{ getErrorMessage('marca') | t }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Modelo' | t }}</mat-label>\r\n            <input matInput formControlName=\"modelo\" [matAutocomplete]=\"modeloAuto\" [placeholder]=\"'Ej: Corolla'\">\r\n            <mat-autocomplete #modeloAuto=\"matAutocomplete\">\r\n              <mat-option *ngFor=\"let m of filteredModels$ | async\" [value]=\"m\">{{ m }}</mat-option>\r\n            </mat-autocomplete>\r\n            <mat-error *ngIf=\"form.get('modelo')?.invalid\">{{ getErrorMessage('modelo') | t }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'A\u00F1o' | t }}</mat-label>\r\n            <mat-select formControlName=\"anio\">\r\n              <mat-option *ngFor=\"let y of years\" [value]=\"y\">{{ y }}</mat-option>\r\n            </mat-select>\r\n            <mat-error *ngIf=\"form.get('anio')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Color' | t }}</mat-label>\r\n            <input matInput formControlName=\"color\" [placeholder]=\"'Ej: Blanco'\">\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'VIN / Bastidor' | t }}</mat-label>\r\n            <input matInput formControlName=\"vin\" [placeholder]=\"'N\u00FAmero de chasis'\">\r\n            <button matSuffix mat-icon-button type=\"button\" (click)=\"lookupVin()\" [disabled]=\"isLookingUpVin\"\r\n                    [matTooltip]=\"'Buscar por VIN' | t\">\r\n              <mat-icon>{{ isLookingUpVin ? 'hourglass_empty' : 'search' }}</mat-icon>\r\n            </button>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Kilometraje' | t }}</mat-label>\r\n            <input matInput type=\"number\" formControlName=\"kilometraje\" min=\"0\">\r\n            <mat-error *ngIf=\"form.get('kilometraje')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\r\n          </mat-form-field>\r\n        </div>\r\n\r\n        <div class=\"form-actions\">\r\n          <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\r\n          <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"form.invalid || isLoading\">\r\n            <mat-icon *ngIf=\"isLoading\">hourglass_empty</mat-icon>\r\n            {{ (isEditMode ? 'Guardar Cambios' : 'A\u00F1adir Veh\u00EDculo') | t }}\r\n          </button>\r\n        </div>\r\n      </form>\r\n    </mat-card-content>\r\n  </mat-card>\r\n</div>\r\n", styles: [".vehicle-form-container {\r\n  padding: 24px;\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.form-card {\r\n  padding: 24px;\r\n}\r\n\r\n.form-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\r\n  gap: 16px;\r\n  margin-top: 16px;\r\n}\r\n\r\n.form-grid mat-form-field {\r\n  width: 100%;\r\n}\r\n\r\n.form-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  margin-top: 24px;\r\n}\r\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.Router }, { type: i2.ActivatedRoute }, { type: i3.VehicleService }, { type: i4.VehicleLookupService }, { type: i5.CarCatalogService }, { type: i6.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleFormComponent, { className: "VehicleFormComponent", filePath: "app/features/vehiculos/components/vehicle-form/vehicle-form.component.ts", lineNumber: 43 }); })();
//# sourceMappingURL=vehicle-form.component.js.map