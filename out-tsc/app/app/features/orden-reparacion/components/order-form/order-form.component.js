import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { QuickCustomerDialogComponent } from '../../../../core/components/quick-customer-dialog/quick-customer-dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../../../core/services/storage.service";
import * as i3 from "@angular/material/dialog";
import * as i4 from "../../../../core/services/settings.service";
import * as i5 from "@angular/router";
import * as i6 from "../../services/order.service";
import * as i7 from "@angular/material/snack-bar";
import * as i8 from "@angular/common";
import * as i9 from "@angular/material/input";
import * as i10 from "@angular/material/button";
import * as i11 from "@angular/material/icon";
import * as i12 from "@angular/material/card";
import * as i13 from "@angular/material/select";
import * as i14 from "@angular/material/datepicker";
import * as i15 from "@angular/material/checkbox";
function OrderFormComponent_mat_form_field_60_mat_option_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r1.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", c_r1.nombre, " ", c_r1.apellido, " \u00B7 ", c_r1.telefono);
} }
function OrderFormComponent_mat_form_field_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-select", 47);
    i0.ɵɵtemplate(5, OrderFormComponent_mat_form_field_60_mat_option_5_Template, 2, 4, "mat-option", 48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "mat-icon", 39);
    i0.ɵɵtext(7, "person");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "mat-error");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "Cliente"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.customers);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("clienteId"));
} }
function OrderFormComponent_ng_template_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "input", 50);
    i0.ɵɵelementStart(5, "mat-error");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "ID Cliente"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("clienteId"));
} }
function OrderFormComponent_mat_form_field_63_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "input", 51);
    i0.ɵɵelementStart(5, "mat-error");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Nombre Cliente"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("clienteNombre"));
} }
function OrderFormComponent_mat_form_field_65_mat_option_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", v_r3.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate4("", v_r3.marca, " ", v_r3.modelo, " ", v_r3.anio, " \u00B7 ", v_r3.placa);
} }
function OrderFormComponent_mat_form_field_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-select", 52);
    i0.ɵɵtemplate(5, OrderFormComponent_mat_form_field_65_mat_option_5_Template, 2, 5, "mat-option", 48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "mat-icon", 39);
    i0.ɵɵtext(7, "directions_car");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "mat-error");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "Veh\u00EDculo"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.vehicles);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("vehiculoId"));
} }
function OrderFormComponent_ng_template_66_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "input", 53);
    i0.ɵɵelementStart(5, "mat-error");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "ID Veh\u00EDculo"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("vehiculoId"));
} }
function OrderFormComponent_mat_form_field_68_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 11)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "input", 54);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementStart(6, "mat-error");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "Informaci\u00F3n Veh\u00EDculo"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(5, 5, "Marca, Modelo, A\u00F1o"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.getErrorMessage("vehiculoInfo"));
} }
export class OrderFormComponent {
    fb;
    storage;
    dialog;
    settingsService;
    router;
    route;
    orderService;
    snackBar;
    orderForm;
    isEditMode = false;
    orderId = null;
    pageTitle = 'Nueva Orden de Reparación';
    subs = new Subscription();
    constructor(fb, storage, dialog, settingsService, router, route, orderService, snackBar) {
        this.fb = fb;
        this.storage = storage;
        this.dialog = dialog;
        this.settingsService = settingsService;
        this.router = router;
        this.route = route;
        this.orderService = orderService;
        this.snackBar = snackBar;
        this.orderForm = this.createForm();
        this.setupCustomerPicker();
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.orderId = +id;
            this.isEditMode = true;
            this.pageTitle = 'Editar Orden de Reparación';
            this.loadOrder(this.orderId);
        }
    }
    customers = [];
    vehicles = [];
    setupCustomerPicker() {
        this.customers = this.storage.getItem('customers') || [];
        this.subs.add(this.storage.changes$.subscribe(key => {
            if (key === 'customers') {
                this.customers = this.storage.getItem('customers') || [];
                const selected = this.customers.find(c => c.id === +this.orderForm.get('clienteId')?.value);
                this.vehicles = selected?.vehiculos || [];
            }
        }));
        this.subs.add(this.orderForm.get('clienteId')?.valueChanges.subscribe(id => {
            const customer = this.customers.find(c => c.id === +id);
            this.vehicles = customer?.vehiculos || [];
            if (customer) {
                this.orderForm.patchValue({ clienteNombre: `${customer.nombre} ${customer.apellido}` }, { emitEvent: false });
            }
        }));
        this.subs.add(this.orderForm.get('vehiculoId')?.valueChanges.subscribe(id => {
            const vehicle = this.vehicles.find(v => v.id === +id);
            if (vehicle) {
                this.orderForm.patchValue({ vehiculoInfo: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} · ${vehicle.placa}` }, { emitEvent: false });
            }
        }));
    }
    addCustomer() {
        this.dialog
            .open(QuickCustomerDialogComponent, { width: '560px', maxWidth: '95vw' })
            .afterClosed()
            .subscribe(customer => {
            if (!customer) {
                return;
            }
            this.customers = this.storage.getItem('customers') || [];
            this.orderForm.patchValue({ clienteId: customer.id });
            if (customer.vehiculos?.length) {
                this.orderForm.patchValue({ vehiculoId: customer.vehiculos[0].id });
            }
            this.snackBar.open(t('Cliente creado y seleccionado'), t('Cerrar'), { duration: 3000 });
        });
    }
    createForm() {
        return this.fb.group({
            numeroOrden: ['', [Validators.required]],
            clienteId: ['', [Validators.required]],
            clienteNombre: ['', [Validators.required]],
            vehiculoId: ['', [Validators.required]],
            vehiculoInfo: ['', [Validators.required]],
            fechaIngreso: [new Date(), [Validators.required]],
            fechaEstimadaSalida: [''],
            fechaSalida: [''],
            estado: ['Pendiente', [Validators.required]],
            prioridad: ['Media', [Validators.required]],
            mecanicoAsignado: [''],
            mecanicoNombre: [''],
            descripcionProblema: ['', [Validators.required]],
            diagnostico: [''],
            trabajoRealizado: [''],
            costoEstimado: [0, [Validators.required, Validators.min(0)]],
            costoFinal: [0, [Validators.min(0)]],
            aprobadoPorCliente: [false],
            observaciones: ['']
        });
    }
    loadOrder(id) {
        this.orderService.getOrderById(id).subscribe({
            next: (order) => {
                this.orderForm.patchValue(order);
            },
            error: (error) => {
                console.error('Error loading order:', error);
                this.snackBar.open(t('Error al cargar orden'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    onSubmit() {
        if (this.orderForm.valid) {
            const order = {
                ...this.orderForm.value,
                fechaIngreso: new Date(this.orderForm.value.fechaIngreso),
                fechaEstimadaSalida: this.orderForm.value.fechaEstimadaSalida ? new Date(this.orderForm.value.fechaEstimadaSalida) : undefined,
                fechaSalida: this.orderForm.value.fechaSalida ? new Date(this.orderForm.value.fechaSalida) : undefined
            };
            if (this.isEditMode && this.orderId) {
                this.orderService.updateOrder(this.orderId, order).subscribe({
                    next: () => {
                        this.snackBar.open(t('Orden actualizada exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/ordenes']);
                    },
                    error: (error) => {
                        console.error('Error updating order:', error);
                        this.snackBar.open(t('Error al actualizar orden'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
            else {
                this.orderService.createOrder(order).subscribe({
                    next: () => {
                        this.snackBar.open(t('Orden creada exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/ordenes']);
                    },
                    error: (error) => {
                        console.error('Error creating order:', error);
                        this.snackBar.open(t('Error al crear orden'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        }
    }
    cancel() {
        this.router.navigate(['/ordenes']);
    }
    getErrorMessage(field) {
        const control = this.orderForm.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('min')) {
            return t('Valor mínimo es 0');
        }
        return '';
    }
    ngOnDestroy() {
        this.subs.unsubscribe();
    }
    static ɵfac = function OrderFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrderFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.StorageService), i0.ɵɵdirectiveInject(i3.MatDialog), i0.ɵɵdirectiveInject(i4.SettingsService), i0.ɵɵdirectiveInject(i5.Router), i0.ɵɵdirectiveInject(i5.ActivatedRoute), i0.ɵɵdirectiveInject(i6.OrderService), i0.ɵɵdirectiveInject(i7.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrderFormComponent, selectors: [["app-order-form"]], decls: 186, vars: 128, consts: [["fechaIngresoPicker", ""], ["fechaEstimadaPicker", ""], ["fechaSalidaPicker", ""], ["manualClienteId", ""], ["manualVehiculoId", ""], [1, "order-form-container"], [1, "header-section"], ["mat-button", "", 3, "click"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "numeroOrden", "required", ""], ["matInput", "", "formControlName", "fechaIngreso", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "fechaEstimadaSalida", 3, "matDatepicker"], ["matInput", "", "formControlName", "fechaSalida", 3, "matDatepicker"], ["type", "button", "mat-stroked-button", "", "color", "primary", 1, "h2-action", 3, "click"], ["appearance", "outline", 4, "ngIf", "ngIfElse"], ["appearance", "outline", 4, "ngIf"], ["formControlName", "estado"], ["value", "Pendiente"], ["value", "En Progreso"], ["value", "Esperando Partes"], ["value", "Listo"], ["value", "Entregado"], ["value", "Cancelado"], ["formControlName", "prioridad"], ["value", "Baja"], ["value", "Media"], ["value", "Alta"], ["value", "Urgente"], ["matInput", "", "formControlName", "mecanicoAsignado", "type", "number"], ["matInput", "", "formControlName", "mecanicoNombre"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "descripcionProblema", "rows", "3", "required", ""], ["matInput", "", "formControlName", "diagnostico", "rows", "3"], ["matInput", "", "formControlName", "trabajoRealizado", "rows", "3"], ["matInput", "", "formControlName", "costoEstimado", "type", "number", "min", "0", "required", ""], ["matPrefix", ""], ["matInput", "", "formControlName", "costoFinal", "type", "number", "min", "0"], [1, "checkbox-section"], ["formControlName", "aprobadoPorCliente"], ["matInput", "", "formControlName", "observaciones", "rows", "3"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["formControlName", "clienteId", "required", ""], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["matInput", "", "formControlName", "clienteId", "required", "", "type", "number"], ["matInput", "", "formControlName", "clienteNombre", "required", ""], ["formControlName", "vehiculoId", "required", ""], ["matInput", "", "formControlName", "vehiculoId", "required", "", "type", "number"], ["matInput", "", "formControlName", "vehiculoInfo", "required", "", 3, "placeholder"]], template: function OrderFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 5)(1, "div", 6)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 7);
            i0.ɵɵlistener("click", function OrderFormComponent_Template_button_click_5_listener() { return ctx.cancel(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "arrow_back");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "mat-card", 8)(11, "form", 9);
            i0.ɵɵlistener("ngSubmit", function OrderFormComponent_Template_form_ngSubmit_11_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(12, "mat-card-content")(13, "h2");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 10)(17, "mat-form-field", 11)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(21, "input", 12);
            i0.ɵɵelementStart(22, "mat-error");
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "mat-form-field", 11)(25, "mat-label");
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(28, "input", 13)(29, "mat-datepicker-toggle", 14)(30, "mat-datepicker", null, 0);
            i0.ɵɵelementStart(32, "mat-error");
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(34, "div", 10)(35, "mat-form-field", 11)(36, "mat-label");
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(39, "input", 15)(40, "mat-datepicker-toggle", 14)(41, "mat-datepicker", null, 1);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "mat-form-field", 11)(44, "mat-label");
            i0.ɵɵtext(45);
            i0.ɵɵpipe(46, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(47, "input", 16)(48, "mat-datepicker-toggle", 14)(49, "mat-datepicker", null, 2);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(51, "h2");
            i0.ɵɵtext(52);
            i0.ɵɵpipe(53, "t");
            i0.ɵɵelementStart(54, "button", 17);
            i0.ɵɵlistener("click", function OrderFormComponent_Template_button_click_54_listener() { return ctx.addCustomer(); });
            i0.ɵɵelementStart(55, "mat-icon");
            i0.ɵɵtext(56, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(57);
            i0.ɵɵpipe(58, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(59, "div", 10);
            i0.ɵɵtemplate(60, OrderFormComponent_mat_form_field_60_Template, 10, 5, "mat-form-field", 18)(61, OrderFormComponent_ng_template_61_Template, 7, 4, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor)(63, OrderFormComponent_mat_form_field_63_Template, 7, 4, "mat-form-field", 19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(64, "div", 10);
            i0.ɵɵtemplate(65, OrderFormComponent_mat_form_field_65_Template, 10, 5, "mat-form-field", 18)(66, OrderFormComponent_ng_template_66_Template, 7, 4, "ng-template", null, 4, i0.ɵɵtemplateRefExtractor)(68, OrderFormComponent_mat_form_field_68_Template, 8, 7, "mat-form-field", 19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "h2");
            i0.ɵɵtext(70);
            i0.ɵɵpipe(71, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(72, "div", 10)(73, "mat-form-field", 11)(74, "mat-label");
            i0.ɵɵtext(75);
            i0.ɵɵpipe(76, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "mat-select", 20)(78, "mat-option", 21);
            i0.ɵɵtext(79);
            i0.ɵɵpipe(80, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "mat-option", 22);
            i0.ɵɵtext(82);
            i0.ɵɵpipe(83, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(84, "mat-option", 23);
            i0.ɵɵtext(85);
            i0.ɵɵpipe(86, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "mat-option", 24);
            i0.ɵɵtext(88);
            i0.ɵɵpipe(89, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "mat-option", 25);
            i0.ɵɵtext(91);
            i0.ɵɵpipe(92, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(93, "mat-option", 26);
            i0.ɵɵtext(94);
            i0.ɵɵpipe(95, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(96, "mat-form-field", 11)(97, "mat-label");
            i0.ɵɵtext(98);
            i0.ɵɵpipe(99, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "mat-select", 27)(101, "mat-option", 28);
            i0.ɵɵtext(102);
            i0.ɵɵpipe(103, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "mat-option", 29);
            i0.ɵɵtext(105);
            i0.ɵɵpipe(106, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(107, "mat-option", 30);
            i0.ɵɵtext(108);
            i0.ɵɵpipe(109, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "mat-option", 31);
            i0.ɵɵtext(111);
            i0.ɵɵpipe(112, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(113, "div", 10)(114, "mat-form-field", 11)(115, "mat-label");
            i0.ɵɵtext(116);
            i0.ɵɵpipe(117, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(118, "input", 32);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(119, "mat-form-field", 11)(120, "mat-label");
            i0.ɵɵtext(121);
            i0.ɵɵpipe(122, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(123, "input", 33);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(124, "h2");
            i0.ɵɵtext(125);
            i0.ɵɵpipe(126, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(127, "mat-form-field", 34)(128, "mat-label");
            i0.ɵɵtext(129);
            i0.ɵɵpipe(130, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(131, "textarea", 35);
            i0.ɵɵelementStart(132, "mat-error");
            i0.ɵɵtext(133);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(134, "mat-form-field", 34)(135, "mat-label");
            i0.ɵɵtext(136);
            i0.ɵɵpipe(137, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(138, "textarea", 36);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(139, "mat-form-field", 34)(140, "mat-label");
            i0.ɵɵtext(141);
            i0.ɵɵpipe(142, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(143, "textarea", 37);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(144, "h2");
            i0.ɵɵtext(145);
            i0.ɵɵpipe(146, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(147, "div", 10)(148, "mat-form-field", 11)(149, "mat-label");
            i0.ɵɵtext(150);
            i0.ɵɵpipe(151, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(152, "input", 38);
            i0.ɵɵelementStart(153, "span", 39);
            i0.ɵɵtext(154, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(155, "mat-error");
            i0.ɵɵtext(156);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(157, "mat-form-field", 11)(158, "mat-label");
            i0.ɵɵtext(159);
            i0.ɵɵpipe(160, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(161, "input", 40);
            i0.ɵɵelementStart(162, "span", 39);
            i0.ɵɵtext(163, "\u20AC");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(164, "h2");
            i0.ɵɵtext(165);
            i0.ɵɵpipe(166, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(167, "div", 41)(168, "mat-checkbox", 42);
            i0.ɵɵtext(169);
            i0.ɵɵpipe(170, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(171, "mat-form-field", 34)(172, "mat-label");
            i0.ɵɵtext(173);
            i0.ɵɵpipe(174, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(175, "textarea", 43);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(176, "mat-card-actions", 44)(177, "button", 45);
            i0.ɵɵlistener("click", function OrderFormComponent_Template_button_click_177_listener() { return ctx.cancel(); });
            i0.ɵɵtext(178);
            i0.ɵɵpipe(179, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(180, "button", 46)(181, "mat-icon");
            i0.ɵɵtext(182, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(183);
            i0.ɵɵpipe(184, "t");
            i0.ɵɵpipe(185, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const fechaIngresoPicker_r4 = i0.ɵɵreference(31);
            const fechaEstimadaPicker_r5 = i0.ɵɵreference(42);
            const fechaSalidaPicker_r6 = i0.ɵɵreference(50);
            const manualClienteId_r7 = i0.ɵɵreference(62);
            const manualVehiculoId_r8 = i0.ɵɵreference(67);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 54, ctx.pageTitle));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 56, "Volver"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.orderForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 58, "Informaci\u00F3n General"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 60, "N\u00FAmero de Orden"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("numeroOrden"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 62, "Fecha de Ingreso"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaIngresoPicker_r4);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaIngresoPicker_r4);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("fechaIngreso"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(38, 64, "Fecha Estimada de Salida"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaEstimadaPicker_r5);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaEstimadaPicker_r5);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(46, 66, "Fecha de Salida"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaSalidaPicker_r6);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaSalidaPicker_r6);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(53, 68, "Cliente y Veh\u00EDculo"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(58, 70, "Nuevo cliente"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.customers.length)("ngIfElse", manualClienteId_r7);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.customers.length);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.vehicles.length)("ngIfElse", manualVehiculoId_r8);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.vehicles.length);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(71, 72, "Estado y Prioridad"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 74, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(80, 76, "Pendiente"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(83, 78, "En Progreso"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(86, 80, "Esperando Partes"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(89, 82, "Listo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(92, 84, "Entregado"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(95, 86, "Cancelado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(99, 88, "Prioridad"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(103, 90, "Baja"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(106, 92, "Media"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(109, 94, "Alta"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(112, 96, "Urgente"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(117, 98, "ID Mec\u00E1nico Asignado"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(122, 100, "Nombre Mec\u00E1nico"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(126, 102, "Detalles del Problema"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(130, 104, "Descripci\u00F3n del Problema"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("descripcionProblema"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(137, 106, "Diagn\u00F3stico"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(142, 108, "Trabajo Realizado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(146, 110, "Costos"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(151, 112, "Costo Estimado"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("costoEstimado"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(160, 114, "Costo Final"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(166, 116, "Aprobaci\u00F3n y Observaciones"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(170, 118, "Aprobado por Cliente"), " ");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(174, 120, "Observaciones"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(179, 122, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.orderForm.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode ? i0.ɵɵpipeBind1(184, 124, "Actualizar") : i0.ɵɵpipeBind1(185, 126, "Guardar"), " ");
        } }, dependencies: [CommonModule, i8.NgForOf, i8.NgIf, RouterModule,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, FormsModule,
            MatFormFieldModule, i9.MatFormField, i9.MatLabel, i9.MatError, i9.MatPrefix, i9.MatSuffix, MatInputModule, i9.MatInput, MatButtonModule, i10.MatButton, MatIconModule, i11.MatIcon, MatCardModule, i12.MatCard, i12.MatCardActions, i12.MatCardContent, MatSelectModule, i13.MatSelect, i13.MatOption, MatDatepickerModule, i14.MatDatepicker, i14.MatDatepickerInput, i14.MatDatepickerToggle, MatNativeDateModule,
            MatCheckboxModule, i15.MatCheckbox, MatProgressSpinnerModule,
            TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrderFormComponent, [{
        type: Component,
        args: [{ selector: 'app-order-form', standalone: true, imports: [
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
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatCheckboxModule,
                    MatProgressSpinnerModule,
                    TranslatePipe
                ], template: "<div class=\"order-form-container\">\n  <div class=\"header-section\">\n    <h1>{{ pageTitle | t }}</h1>\n    <button mat-button (click)=\"cancel()\">\n      <mat-icon>arrow_back</mat-icon>\n      {{ 'Volver' | t }}\n    </button>\n  </div>\n\n  <mat-card class=\"form-card\">\n    <form [formGroup]=\"orderForm\" (ngSubmit)=\"onSubmit()\">\n      <mat-card-content>\n        <h2>{{ 'Informaci\u00F3n General' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'N\u00FAmero de Orden' | t }}</mat-label>\n            <input matInput formControlName=\"numeroOrden\" required>\n            <mat-error>{{ getErrorMessage('numeroOrden') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha de Ingreso' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaIngresoPicker\" formControlName=\"fechaIngreso\" required>\n            <mat-datepicker-toggle matSuffix [for]=\"fechaIngresoPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaIngresoPicker></mat-datepicker>\n            <mat-error>{{ getErrorMessage('fechaIngreso') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha Estimada de Salida' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaEstimadaPicker\" formControlName=\"fechaEstimadaSalida\">\n            <mat-datepicker-toggle matSuffix [for]=\"fechaEstimadaPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaEstimadaPicker></mat-datepicker>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha de Salida' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaSalidaPicker\" formControlName=\"fechaSalida\">\n            <mat-datepicker-toggle matSuffix [for]=\"fechaSalidaPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaSalidaPicker></mat-datepicker>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Cliente y Veh\u00EDculo' | t }}<button type=\"button\" mat-stroked-button color=\"primary\" class=\"h2-action\" (click)=\"addCustomer()\"><mat-icon>person_add</mat-icon> {{ 'Nuevo cliente' | t }}</button></h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" *ngIf=\"customers.length; else manualClienteId\">\n            <mat-label>{{ 'Cliente' | t }}</mat-label>\n            <mat-select formControlName=\"clienteId\" required>\n              <mat-option *ngFor=\"let c of customers\" [value]=\"c.id\">{{ c.nombre }} {{ c.apellido }} \u00B7 {{ c.telefono }}</mat-option>\n            </mat-select>\n            <mat-icon matPrefix>person</mat-icon>\n            <mat-error>{{ getErrorMessage('clienteId') }}</mat-error>\n          </mat-form-field>\n          <ng-template #manualClienteId><mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Cliente' | t }}</mat-label>\n            <input matInput formControlName=\"clienteId\" required type=\"number\">\n            <mat-error>{{ getErrorMessage('clienteId') }}</mat-error>\n          </mat-form-field></ng-template>\n\n          <mat-form-field appearance=\"outline\" *ngIf=\"!customers.length\">\n            <mat-label>{{ 'Nombre Cliente' | t }}</mat-label>\n            <input matInput formControlName=\"clienteNombre\" required>\n            <mat-error>{{ getErrorMessage('clienteNombre') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" *ngIf=\"vehicles.length; else manualVehiculoId\">\n            <mat-label>{{ 'Veh\u00EDculo' | t }}</mat-label>\n            <mat-select formControlName=\"vehiculoId\" required>\n              <mat-option *ngFor=\"let v of vehicles\" [value]=\"v.id\">{{ v.marca }} {{ v.modelo }} {{ v.anio }} \u00B7 {{ v.placa }}</mat-option>\n            </mat-select>\n            <mat-icon matPrefix>directions_car</mat-icon>\n            <mat-error>{{ getErrorMessage('vehiculoId') }}</mat-error>\n          </mat-form-field>\n          <ng-template #manualVehiculoId><mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Veh\u00EDculo' | t }}</mat-label>\n            <input matInput formControlName=\"vehiculoId\" required type=\"number\">\n            <mat-error>{{ getErrorMessage('vehiculoId') }}</mat-error>\n          </mat-form-field></ng-template>\n\n          <mat-form-field appearance=\"outline\" *ngIf=\"!vehicles.length\">\n            <mat-label>{{ 'Informaci\u00F3n Veh\u00EDculo' | t }}</mat-label>\n            <input matInput formControlName=\"vehiculoInfo\" required [placeholder]=\"'Marca, Modelo, A\u00F1o' | t\">\n            <mat-error>{{ getErrorMessage('vehiculoInfo') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Estado y Prioridad' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Estado' | t }}</mat-label>\n            <mat-select formControlName=\"estado\">\n              <mat-option value=\"Pendiente\">{{ 'Pendiente' | t }}</mat-option>\n              <mat-option value=\"En Progreso\">{{ 'En Progreso' | t }}</mat-option>\n              <mat-option value=\"Esperando Partes\">{{ 'Esperando Partes' | t }}</mat-option>\n              <mat-option value=\"Listo\">{{ 'Listo' | t }}</mat-option>\n              <mat-option value=\"Entregado\">{{ 'Entregado' | t }}</mat-option>\n              <mat-option value=\"Cancelado\">{{ 'Cancelado' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Prioridad' | t }}</mat-label>\n            <mat-select formControlName=\"prioridad\">\n              <mat-option value=\"Baja\">{{ 'Baja' | t }}</mat-option>\n              <mat-option value=\"Media\">{{ 'Media' | t }}</mat-option>\n              <mat-option value=\"Alta\">{{ 'Alta' | t }}</mat-option>\n              <mat-option value=\"Urgente\">{{ 'Urgente' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Mec\u00E1nico Asignado' | t }}</mat-label>\n            <input matInput formControlName=\"mecanicoAsignado\" type=\"number\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Nombre Mec\u00E1nico' | t }}</mat-label>\n            <input matInput formControlName=\"mecanicoNombre\">\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Detalles del Problema' | t }}</h2>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Descripci\u00F3n del Problema' | t }}</mat-label>\n          <textarea matInput formControlName=\"descripcionProblema\" rows=\"3\" required></textarea>\n          <mat-error>{{ getErrorMessage('descripcionProblema') }}</mat-error>\n        </mat-form-field>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Diagn\u00F3stico' | t }}</mat-label>\n          <textarea matInput formControlName=\"diagnostico\" rows=\"3\"></textarea>\n        </mat-form-field>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Trabajo Realizado' | t }}</mat-label>\n          <textarea matInput formControlName=\"trabajoRealizado\" rows=\"3\"></textarea>\n        </mat-form-field>\n\n        <h2>{{ 'Costos' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Costo Estimado' | t }}</mat-label>\n            <input matInput formControlName=\"costoEstimado\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('costoEstimado') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Costo Final' | t }}</mat-label>\n            <input matInput formControlName=\"costoFinal\" type=\"number\" min=\"0\">\n            <span matPrefix>\u20AC</span>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Aprobaci\u00F3n y Observaciones' | t }}</h2>\n        <div class=\"checkbox-section\">\n          <mat-checkbox formControlName=\"aprobadoPorCliente\">\n            {{ 'Aprobado por Cliente' | t }}\n          </mat-checkbox>\n        </div>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Observaciones' | t }}</mat-label>\n          <textarea matInput formControlName=\"observaciones\" rows=\"3\"></textarea>\n        </mat-form-field>\n      </mat-card-content>\n\n      <mat-card-actions align=\"end\">\n        <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n        <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"orderForm.invalid\">\n          <mat-icon>save</mat-icon>\n          {{ isEditMode ? ('Actualizar' | t) : ('Guardar' | t) }}\n        </button>\n      </mat-card-actions>\n    </form>\n  </mat-card>\n</div>\n" }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.StorageService }, { type: i3.MatDialog }, { type: i4.SettingsService }, { type: i5.Router }, { type: i5.ActivatedRoute }, { type: i6.OrderService }, { type: i7.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrderFormComponent, { className: "OrderFormComponent", filePath: "app/features/orden-reparacion/components/order-form/order-form.component.ts", lineNumber: 49 }); })();
//# sourceMappingURL=order-form.component.js.map