import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { VehicleDialogComponent } from '../vehicle-dialog/vehicle-dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/router";
import * as i3 from "../../services/customer.service";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/material/dialog";
import * as i6 from "@angular/common";
import * as i7 from "@angular/material/input";
import * as i8 from "@angular/material/button";
import * as i9 from "@angular/material/icon";
import * as i10 from "@angular/material/card";
import * as i11 from "@angular/material/select";
function CustomerFormComponent_div_124_mat_card_1_span_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(2, 2, "VIN:"), " ", vehicle_r2.vin);
} }
function CustomerFormComponent_div_124_mat_card_1_span_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r2 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(2, 2, "Color:"), " ", vehicle_r2.color);
} }
function CustomerFormComponent_div_124_mat_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mat-card", 33)(1, "div", 34)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 35)(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, CustomerFormComponent_div_124_mat_card_1_span_8_Template, 3, 4, "span", 36)(9, CustomerFormComponent_div_124_mat_card_1_span_9_Template, 3, 4, "span", 36);
    i0.ɵɵelementStart(10, "span");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "button", 37);
    i0.ɵɵlistener("click", function CustomerFormComponent_div_124_mat_card_1_Template_button_click_13_listener() { const i_r3 = i0.ɵɵrestoreView(_r1).index; const ctx_r3 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r3.removeVehicle(i_r3)); });
    i0.ɵɵelementStart(14, "mat-icon");
    i0.ɵɵtext(15, "delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const vehicle_r2 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate3("", vehicle_r2.marca, " ", vehicle_r2.modelo, " (", vehicle_r2.anio, ")");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(7, 9, "Placa:"), " ", vehicle_r2.placa);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", vehicle_r2.vin);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", vehicle_r2.color);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(12, 11, "Kilometraje:"), " ", vehicle_r2.kilometraje, " km");
} }
function CustomerFormComponent_div_124_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31);
    i0.ɵɵtemplate(1, CustomerFormComponent_div_124_mat_card_1_Template, 16, 13, "mat-card", 32);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r3.vehicles);
} }
export class CustomerFormComponent {
    fb;
    router;
    route;
    customerService;
    snackBar;
    dialog;
    customerForm;
    isEditMode = false;
    customerId = null;
    pageTitle = 'Nuevo Cliente';
    vehicles = [];
    constructor(fb, router, route, customerService, snackBar, dialog) {
        this.fb = fb;
        this.router = router;
        this.route = route;
        this.customerService = customerService;
        this.snackBar = snackBar;
        this.dialog = dialog;
        this.customerForm = this.createForm();
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.customerId = +id;
            this.isEditMode = true;
            this.pageTitle = 'Editar Cliente';
            this.loadCustomer(this.customerId);
        }
    }
    createForm() {
        return this.fb.group({
            nombre: ['', [Validators.required, Validators.minLength(2)]],
            apellido: [''],
            email: [''],
            telefono: ['', Validators.pattern(/^(\+[0-9]{1,3}[- ]?)?[0-9]{9,15}$/)],
            direccion: [''],
            ciudad: [''],
            codigoPostal: ['', Validators.pattern(/^[0-9]{5}$/)],
            notas: [''],
            lealtadPuntos: [0, [Validators.min(0)]],
            nivelLealtad: ['Bronce'],
            estado: ['Activo']
        });
    }
    loadCustomer(id) {
        this.customerService.getCustomerById(id).subscribe({
            next: (customer) => {
                this.customerForm.patchValue(customer);
                this.vehicles = customer.vehiculos || [];
            },
            error: (error) => {
                console.error('Error loading customer:', error);
                this.snackBar.open(t('Error al cargar cliente'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    onSubmit() {
        if (this.customerForm.valid) {
            const customer = {
                ...this.customerForm.value,
                fechaRegistro: this.isEditMode ? new Date() : new Date(),
                vehiculos: this.vehicles
            };
            if (this.isEditMode && this.customerId) {
                this.customerService.updateCustomer(this.customerId, customer).subscribe({
                    next: () => {
                        this.snackBar.open(t('Cliente actualizado exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/clientes']);
                    },
                    error: (error) => {
                        console.error('Error updating customer:', error);
                        this.snackBar.open(t('Error al actualizar cliente'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
            else {
                this.customerService.createCustomer(customer).subscribe({
                    next: () => {
                        this.snackBar.open(t('Cliente creado exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/clientes']);
                    },
                    error: (error) => {
                        console.error('Error creating customer:', error);
                        this.snackBar.open(t('Error al crear cliente'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        }
    }
    cancel() {
        this.router.navigate(['/clientes']);
    }
    getErrorMessage(field) {
        const control = this.customerForm.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('email')) {
            return t('Email inválido');
        }
        if (control?.hasError('pattern')) {
            if (field === 'telefono') {
                return t('Formato: +34 600123456 o 600123456');
            }
            return t('Formato inválido');
        }
        if (control?.hasError('minlength')) {
            return t('Mínimo 2 caracteres');
        }
        return '';
    }
    addVehicle() {
        const dialogRef = this.dialog.open(VehicleDialogComponent, {
            width: '560px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((vehicle) => {
            if (vehicle) {
                const newVehicle = {
                    ...vehicle,
                    id: this.vehicles.length > 0 ? Math.max(...this.vehicles.map(v => v.id || 0)) + 1 : 1,
                    clienteId: this.customerId || 0
                };
                this.vehicles.push(newVehicle);
                this.snackBar.open(t('Vehículo agregado'), t('Cerrar'), { duration: 2000 });
            }
        });
    }
    removeVehicle(index) {
        this.vehicles.splice(index, 1);
        this.snackBar.open(t('Vehículo eliminado'), t('Cerrar'), { duration: 2000 });
    }
    static ɵfac = function CustomerFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CustomerFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i2.ActivatedRoute), i0.ɵɵdirectiveInject(i3.CustomerService), i0.ɵɵdirectiveInject(i4.MatSnackBar), i0.ɵɵdirectiveInject(i5.MatDialog)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CustomerFormComponent, selectors: [["app-customer-form"]], decls: 135, vars: 96, consts: [[1, "customer-form-container"], [1, "header-section"], ["mat-button", "", 3, "click"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "nombre", "required", ""], ["matInput", "", "formControlName", "apellido"], ["matInput", "", "formControlName", "email", "type", "email"], ["matInput", "", "formControlName", "telefono", 3, "placeholder"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "direccion"], ["matInput", "", "formControlName", "ciudad"], ["matInput", "", "formControlName", "codigoPostal", 3, "placeholder"], ["formControlName", "nivelLealtad"], ["value", "Bronce"], ["value", "Plata"], ["value", "Oro"], ["value", "Platino"], ["matInput", "", "formControlName", "lealtadPuntos", "type", "number", "min", "0"], ["formControlName", "estado"], ["value", "Activo"], ["value", "Inactivo"], ["matInput", "", "formControlName", "notas", "rows", "3"], [1, "vehicles-section"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["class", "vehicles-list", 4, "ngIf"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], [1, "vehicles-list"], ["class", "vehicle-card", 4, "ngFor", "ngForOf"], [1, "vehicle-card"], [1, "vehicle-info"], [1, "vehicle-details"], [4, "ngIf"], ["mat-icon-button", "", "color", "warn", 3, "click"]], template: function CustomerFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 2);
            i0.ɵɵlistener("click", function CustomerFormComponent_Template_button_click_5_listener() { return ctx.cancel(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "arrow_back");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "mat-card", 3)(11, "form", 4);
            i0.ɵɵlistener("ngSubmit", function CustomerFormComponent_Template_form_ngSubmit_11_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(12, "mat-card-content")(13, "h2");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 5)(17, "mat-form-field", 6)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(21, "input", 7);
            i0.ɵɵelementStart(22, "mat-error");
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "mat-form-field", 6)(25, "mat-label");
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(28, "input", 8);
            i0.ɵɵelementStart(29, "mat-error");
            i0.ɵɵtext(30);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(31, "div", 5)(32, "mat-form-field", 6)(33, "mat-label");
            i0.ɵɵtext(34);
            i0.ɵɵpipe(35, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(36, "input", 9);
            i0.ɵɵelementStart(37, "mat-error");
            i0.ɵɵtext(38);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "mat-form-field", 6)(40, "mat-label");
            i0.ɵɵtext(41);
            i0.ɵɵpipe(42, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(43, "input", 10);
            i0.ɵɵpipe(44, "t");
            i0.ɵɵelementStart(45, "mat-error");
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(47, "h2");
            i0.ɵɵtext(48);
            i0.ɵɵpipe(49, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "mat-form-field", 11)(51, "mat-label");
            i0.ɵɵtext(52);
            i0.ɵɵpipe(53, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(54, "input", 12);
            i0.ɵɵelementStart(55, "mat-error");
            i0.ɵɵtext(56);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "div", 5)(58, "mat-form-field", 6)(59, "mat-label");
            i0.ɵɵtext(60);
            i0.ɵɵpipe(61, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(62, "input", 13);
            i0.ɵɵelementStart(63, "mat-error");
            i0.ɵɵtext(64);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(65, "mat-form-field", 6)(66, "mat-label");
            i0.ɵɵtext(67);
            i0.ɵɵpipe(68, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(69, "input", 14);
            i0.ɵɵpipe(70, "t");
            i0.ɵɵelementStart(71, "mat-error");
            i0.ɵɵtext(72);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(73, "h2");
            i0.ɵɵtext(74);
            i0.ɵɵpipe(75, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(76, "div", 5)(77, "mat-form-field", 6)(78, "mat-label");
            i0.ɵɵtext(79);
            i0.ɵɵpipe(80, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "mat-select", 15)(82, "mat-option", 16);
            i0.ɵɵtext(83);
            i0.ɵɵpipe(84, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(85, "mat-option", 17);
            i0.ɵɵtext(86);
            i0.ɵɵpipe(87, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "mat-option", 18);
            i0.ɵɵtext(89);
            i0.ɵɵpipe(90, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(91, "mat-option", 19);
            i0.ɵɵtext(92);
            i0.ɵɵpipe(93, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(94, "mat-form-field", 6)(95, "mat-label");
            i0.ɵɵtext(96);
            i0.ɵɵpipe(97, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(98, "input", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(99, "mat-form-field", 11)(100, "mat-label");
            i0.ɵɵtext(101);
            i0.ɵɵpipe(102, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "mat-select", 21)(104, "mat-option", 22);
            i0.ɵɵtext(105);
            i0.ɵɵpipe(106, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(107, "mat-option", 23);
            i0.ɵɵtext(108);
            i0.ɵɵpipe(109, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(110, "mat-form-field", 11)(111, "mat-label");
            i0.ɵɵtext(112);
            i0.ɵɵpipe(113, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(114, "textarea", 24);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "h2");
            i0.ɵɵtext(116);
            i0.ɵɵpipe(117, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(118, "div", 25)(119, "button", 26);
            i0.ɵɵlistener("click", function CustomerFormComponent_Template_button_click_119_listener() { return ctx.addVehicle(); });
            i0.ɵɵelementStart(120, "mat-icon");
            i0.ɵɵtext(121, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(122);
            i0.ɵɵpipe(123, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(124, CustomerFormComponent_div_124_Template, 2, 1, "div", 27);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(125, "mat-card-actions", 28)(126, "button", 29);
            i0.ɵɵlistener("click", function CustomerFormComponent_Template_button_click_126_listener() { return ctx.cancel(); });
            i0.ɵɵtext(127);
            i0.ɵɵpipe(128, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(129, "button", 30)(130, "mat-icon");
            i0.ɵɵtext(131, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(132);
            i0.ɵɵpipe(133, "t");
            i0.ɵɵpipe(134, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 38, ctx.pageTitle));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 40, "Volver"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.customerForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 42, "Informaci\u00F3n Personal"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 44, "Nombre"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("nombre"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 46, "Apellido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("apellido"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(35, 48, "Email"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("email"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(42, 50, "Tel\u00E9fono"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(44, 52, "+34 600123456 o 600123456"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("telefono"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(49, 54, "Direcci\u00F3n"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(53, 56, "Direcci\u00F3n"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("direccion"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(61, 58, "Ciudad"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("ciudad"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 60, "C\u00F3digo Postal"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(70, 62, "5 d\u00EDgitos"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("codigoPostal"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(75, 64, "Programa de Lealtad"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(80, 66, "Nivel de Lealtad"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(84, 68, "Bronce"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(87, 70, "Plata"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(90, 72, "Oro"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(93, 74, "Platino"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(97, 76, "Puntos de Lealtad"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(102, 78, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(106, 80, "Activo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(109, 82, "Inactivo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(113, 84, "Notas"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(117, 86, "Veh\u00EDculos"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(123, 88, "Agregar Veh\u00EDculo"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.vehicles.length > 0);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(128, 90, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.customerForm.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode ? i0.ɵɵpipeBind1(133, 92, "Actualizar") : i0.ɵɵpipeBind1(134, 94, "Guardar"), " ");
        } }, dependencies: [CommonModule, i6.NgForOf, i6.NgIf, RouterModule,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, FormsModule,
            MatFormFieldModule, i7.MatFormField, i7.MatLabel, i7.MatError, MatInputModule, i7.MatInput, MatButtonModule, i8.MatButton, i8.MatIconButton, MatIconModule, i9.MatIcon, MatCardModule, i10.MatCard, i10.MatCardActions, i10.MatCardContent, MatSelectModule, i11.MatSelect, i11.MatOption, MatTableModule,
            MatChipsModule,
            MatProgressSpinnerModule,
            TranslatePipe], styles: [".vehicles-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n}\r\n\r\n.vehicles-list[_ngcontent-%COMP%] {\r\n  margin-top: 15px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n}\r\n\r\n.vehicle-card[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 15px;\r\n}\r\n\r\n.vehicle-info[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.vehicle-details[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 15px;\r\n  margin-top: 5px;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CustomerFormComponent, [{
        type: Component,
        args: [{ selector: 'app-customer-form', standalone: true, imports: [
                    CommonModule,
                    RouterModule,
                    ReactiveFormsModule,
                    FormsModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatButtonModule,
                    MatIconModule,
                    MatCardModule,
                    MatSelectModule,
                    MatTableModule,
                    MatChipsModule,
                    MatProgressSpinnerModule,
                    TranslatePipe
                ], template: "<div class=\"customer-form-container\">\r\n  <div class=\"header-section\">\r\n    <h1>{{ pageTitle | t }}</h1>\r\n    <button mat-button (click)=\"cancel()\">\r\n      <mat-icon>arrow_back</mat-icon>\r\n      {{ 'Volver' | t }}\r\n    </button>\r\n  </div>\r\n\r\n  <mat-card class=\"form-card\">\r\n    <form [formGroup]=\"customerForm\" (ngSubmit)=\"onSubmit()\">\r\n      <mat-card-content>\r\n        <h2>{{ 'Informaci\u00F3n Personal' | t }}</h2>\r\n        <div class=\"form-row\">\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Nombre' | t }}</mat-label>\r\n            <input matInput formControlName=\"nombre\" required>\r\n            <mat-error>{{ getErrorMessage('nombre') }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Apellido' | t }}</mat-label>\r\n            <input matInput formControlName=\"apellido\">\r\n            <mat-error>{{ getErrorMessage('apellido') }}</mat-error>\r\n          </mat-form-field>\r\n        </div>\r\n\r\n        <div class=\"form-row\">\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Email' | t }}</mat-label>\r\n            <input matInput formControlName=\"email\" type=\"email\">\r\n            <mat-error>{{ getErrorMessage('email') }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Tel\u00E9fono' | t }}</mat-label>\r\n            <input matInput formControlName=\"telefono\" [placeholder]=\"'+34 600123456 o 600123456' | t\">\r\n            <mat-error>{{ getErrorMessage('telefono') }}</mat-error>\r\n          </mat-form-field>\r\n        </div>\r\n\r\n        <h2>{{ 'Direcci\u00F3n' | t }}</h2>\r\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n          <mat-label>{{ 'Direcci\u00F3n' | t }}</mat-label>\r\n          <input matInput formControlName=\"direccion\">\r\n          <mat-error>{{ getErrorMessage('direccion') }}</mat-error>\r\n        </mat-form-field>\r\n\r\n        <div class=\"form-row\">\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Ciudad' | t }}</mat-label>\r\n            <input matInput formControlName=\"ciudad\">\r\n            <mat-error>{{ getErrorMessage('ciudad') }}</mat-error>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'C\u00F3digo Postal' | t }}</mat-label>\r\n            <input matInput formControlName=\"codigoPostal\" [placeholder]=\"'5 d\u00EDgitos' | t\">\r\n            <mat-error>{{ getErrorMessage('codigoPostal') }}</mat-error>\r\n          </mat-form-field>\r\n        </div>\r\n\r\n        <h2>{{ 'Programa de Lealtad' | t }}</h2>\r\n        <div class=\"form-row\">\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Nivel de Lealtad' | t }}</mat-label>\r\n            <mat-select formControlName=\"nivelLealtad\">\r\n              <mat-option value=\"Bronce\">{{ 'Bronce' | t }}</mat-option>\r\n              <mat-option value=\"Plata\">{{ 'Plata' | t }}</mat-option>\r\n              <mat-option value=\"Oro\">{{ 'Oro' | t }}</mat-option>\r\n              <mat-option value=\"Platino\">{{ 'Platino' | t }}</mat-option>\r\n            </mat-select>\r\n          </mat-form-field>\r\n\r\n          <mat-form-field appearance=\"outline\">\r\n            <mat-label>{{ 'Puntos de Lealtad' | t }}</mat-label>\r\n            <input matInput formControlName=\"lealtadPuntos\" type=\"number\" min=\"0\">\r\n          </mat-form-field>\r\n        </div>\r\n\r\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n          <mat-label>{{ 'Estado' | t }}</mat-label>\r\n          <mat-select formControlName=\"estado\">\r\n            <mat-option value=\"Activo\">{{ 'Activo' | t }}</mat-option>\r\n            <mat-option value=\"Inactivo\">{{ 'Inactivo' | t }}</mat-option>\r\n          </mat-select>\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\r\n          <mat-label>{{ 'Notas' | t }}</mat-label>\r\n          <textarea matInput formControlName=\"notas\" rows=\"3\"></textarea>\r\n        </mat-form-field>\r\n\r\n        <h2>{{ 'Veh\u00EDculos' | t }}</h2>\r\n        <div class=\"vehicles-section\">\r\n          <button mat-raised-button color=\"primary\" (click)=\"addVehicle()\">\r\n            <mat-icon>add</mat-icon>\r\n            {{ 'Agregar Veh\u00EDculo' | t }}\r\n          </button>\r\n          <div class=\"vehicles-list\" *ngIf=\"vehicles.length > 0\">\r\n            <mat-card class=\"vehicle-card\" *ngFor=\"let vehicle of vehicles; let i = index\">\r\n              <div class=\"vehicle-info\">\r\n                <strong>{{ vehicle.marca }} {{ vehicle.modelo }} ({{ vehicle.anio }})</strong>\r\n                <div class=\"vehicle-details\">\r\n                  <span>{{ 'Placa:' | t }} {{ vehicle.placa }}</span>\r\n                  <span *ngIf=\"vehicle.vin\">{{ 'VIN:' | t }} {{ vehicle.vin }}</span>\r\n                  <span *ngIf=\"vehicle.color\">{{ 'Color:' | t }} {{ vehicle.color }}</span>\r\n                  <span>{{ 'Kilometraje:' | t }} {{ vehicle.kilometraje }} km</span>\r\n                </div>\r\n              </div>\r\n              <button mat-icon-button color=\"warn\" (click)=\"removeVehicle(i)\">\r\n                <mat-icon>delete</mat-icon>\r\n              </button>\r\n            </mat-card>\r\n          </div>\r\n        </div>\r\n      </mat-card-content>\r\n\r\n      <mat-card-actions align=\"end\">\r\n        <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\r\n        <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"customerForm.invalid\">\r\n          <mat-icon>save</mat-icon>\r\n          {{ isEditMode ? ('Actualizar' | t) : ('Guardar' | t) }}\r\n        </button>\r\n      </mat-card-actions>\r\n    </form>\r\n  </mat-card>\r\n</div>\r\n", styles: [".vehicles-section {\r\n  margin-top: 20px;\r\n}\r\n\r\n.vehicles-list {\r\n  margin-top: 15px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n}\r\n\r\n.vehicle-card {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 15px;\r\n}\r\n\r\n.vehicle-info {\r\n  flex: 1;\r\n}\r\n\r\n.vehicle-details {\r\n  display: flex;\r\n  gap: 15px;\r\n  margin-top: 5px;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}\r\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.Router }, { type: i2.ActivatedRoute }, { type: i3.CustomerService }, { type: i4.MatSnackBar }, { type: i5.MatDialog }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CustomerFormComponent, { className: "CustomerFormComponent", filePath: "app/features/cliente/components/customer-form/customer-form.component.ts", lineNumber: 45 }); })();
//# sourceMappingURL=customer-form.component.js.map