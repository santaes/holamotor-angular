import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { t } from '../../../../core/i18n/i18n';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "../../services/customer.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/common";
import * as i6 from "@angular/forms";
import * as i7 from "@angular/material/button";
import * as i8 from "@angular/material/table";
import * as i9 from "@angular/material/icon";
import * as i10 from "@angular/material/card";
import * as i11 from "@angular/material/input";
import * as i12 from "@angular/material/tooltip";
import * as i13 from "@angular/material/progress-spinner";
function CustomerListComponent_div_28_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Nombre"));
} }
function CustomerListComponent_div_28_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "div", 27)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const customer_r2 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", customer_r2.nombre, " ", customer_r2.apellido);
} }
function CustomerListComponent_div_28_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Email"));
} }
function CustomerListComponent_div_28_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const customer_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(customer_r3.email);
} }
function CustomerListComponent_div_28_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Tel\u00E9fono"));
} }
function CustomerListComponent_div_28_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const customer_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(customer_r4.telefono);
} }
function CustomerListComponent_div_28_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Nivel Lealtad"));
} }
function CustomerListComponent_div_28_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "span", 28);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const customer_r5 = ctx.$implicit;
    const ctx_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r5.getLoyaltyColor(customer_r5.nivelLealtad));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, customer_r5.nivelLealtad));
} }
function CustomerListComponent_div_28_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function CustomerListComponent_div_28_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "span", 28);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const customer_r7 = ctx.$implicit;
    const ctx_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r5.getEstadoColor(customer_r7.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, customer_r7.estado));
} }
function CustomerListComponent_div_28_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function CustomerListComponent_div_28_td_20_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 26)(1, "button", 29);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵlistener("click", function CustomerListComponent_div_28_td_20_Template_button_click_1_listener() { const customer_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.viewCustomer(customer_r9.id)); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 29);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function CustomerListComponent_div_28_td_20_Template_button_click_5_listener() { const customer_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.editCustomer(customer_r9.id)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 30);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵlistener("click", function CustomerListComponent_div_28_td_20_Template_button_click_9_listener() { const customer_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.deleteCustomer(customer_r9.id)); });
    i0.ɵɵelementStart(11, "mat-icon");
    i0.ɵɵtext(12, "delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(2, 3, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 5, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(10, 7, "Eliminar"));
} }
function CustomerListComponent_div_28_tr_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 31);
} }
function CustomerListComponent_div_28_tr_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 32);
} }
function CustomerListComponent_div_28_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 33)(1, "mat-icon");
    i0.ɵɵtext(2, "person_search");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay clientes registrados"));
} }
function CustomerListComponent_div_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 12)(1, "mat-card")(2, "table", 13);
    i0.ɵɵelementContainerStart(3, 14);
    i0.ɵɵtemplate(4, CustomerListComponent_div_28_th_4_Template, 3, 3, "th", 15)(5, CustomerListComponent_div_28_td_5_Template, 4, 2, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 17);
    i0.ɵɵtemplate(7, CustomerListComponent_div_28_th_7_Template, 3, 3, "th", 15)(8, CustomerListComponent_div_28_td_8_Template, 2, 1, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 18);
    i0.ɵɵtemplate(10, CustomerListComponent_div_28_th_10_Template, 3, 3, "th", 15)(11, CustomerListComponent_div_28_td_11_Template, 2, 1, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 19);
    i0.ɵɵtemplate(13, CustomerListComponent_div_28_th_13_Template, 3, 3, "th", 15)(14, CustomerListComponent_div_28_td_14_Template, 4, 5, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 20);
    i0.ɵɵtemplate(16, CustomerListComponent_div_28_th_16_Template, 3, 3, "th", 15)(17, CustomerListComponent_div_28_td_17_Template, 4, 5, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 21);
    i0.ɵɵtemplate(19, CustomerListComponent_div_28_th_19_Template, 3, 3, "th", 15)(20, CustomerListComponent_div_28_td_20_Template, 13, 9, "td", 16);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(21, CustomerListComponent_div_28_tr_21_Template, 1, 0, "tr", 22)(22, CustomerListComponent_div_28_tr_22_Template, 1, 0, "tr", 23);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(23, CustomerListComponent_div_28_div_23_Template, 6, 3, "div", 24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r5 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r5.customers);
    i0.ɵɵadvance(19);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r5.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r5.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r5.customers.length === 0);
} }
function CustomerListComponent_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 34);
    i0.ɵɵelement(1, "mat-spinner", 35);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando clientes..."));
} }
export class CustomerListComponent {
    customerService;
    router;
    dialog;
    snackBar;
    customers = [];
    displayedColumns = ['nombre', 'email', 'telefono', 'nivelLealtad', 'estado', 'acciones'];
    isLoading = true;
    searchTerm = '';
    constructor(customerService, router, dialog, snackBar) {
        this.customerService = customerService;
        this.router = router;
        this.dialog = dialog;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.loadCustomers();
    }
    loadCustomers() {
        this.isLoading = true;
        this.customerService.getCustomers().subscribe({
            next: (data) => {
                this.customers = data;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading customers:', error);
                this.snackBar.open(t('Error al cargar clientes'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    search() {
        if (this.searchTerm.trim()) {
            this.customerService.searchCustomers(this.searchTerm).subscribe({
                next: (data) => {
                    this.customers = data;
                },
                error: (error) => {
                    console.error('Error searching customers:', error);
                }
            });
        }
        else {
            this.loadCustomers();
        }
    }
    viewCustomer(id) {
        this.router.navigate(['/clientes', id]);
    }
    editCustomer(id) {
        this.router.navigate(['/clientes', id, 'edit']);
    }
    deleteCustomer(id) {
        if (confirm(t('¿Está seguro de eliminar este cliente?'))) {
            this.customerService.deleteCustomer(id).subscribe({
                next: () => {
                    this.snackBar.open(t('Cliente eliminado exitosamente'), t('Cerrar'), { duration: 3000 });
                    this.loadCustomers();
                },
                error: (error) => {
                    console.error('Error deleting customer:', error);
                    this.snackBar.open(t('Error al eliminar cliente'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    getLoyaltyColor(level) {
        switch (level) {
            case 'Bronce': return '#b45309';
            case 'Plata': return '#64748b';
            case 'Oro': return '#ca8a04';
            case 'Platino': return '#2563eb';
            default: return '#999';
        }
    }
    getEstadoColor(estado) {
        return estado === 'Activo' ? '#4caf50' : '#f44336';
    }
    static ɵfac = function CustomerListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CustomerListComponent)(i0.ɵɵdirectiveInject(i1.CustomerService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.MatDialog), i0.ɵɵdirectiveInject(i4.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CustomerListComponent, selectors: [["app-customer-list"]], decls: 31, vars: 21, consts: [["loading", ""], [1, "customer-list-container"], [1, "header-section"], [1, "header-actions"], ["mat-raised-button", "", "color", "accent", "routerLink", "/clientes/diagnoses"], ["mat-raised-button", "", "color", "primary", "routerLink", "/clientes/new"], [1, "search-section"], ["appearance", "outline", 1, "search-field"], ["matInput", "", 3, "ngModelChange", "keyup.enter", "ngModel", "placeholder"], ["matSuffix", ""], ["mat-raised-button", "", "color", "accent", 3, "click"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "customer-table", 3, "dataSource"], ["matColumnDef", "nombre"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "email"], ["matColumnDef", "telefono"], ["matColumnDef", "nivelLealtad"], ["matColumnDef", "estado"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "customer-name"], [1, "badge"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function CustomerListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 3)(6, "button", 4)(7, "mat-icon");
            i0.ɵɵtext(8, "description");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 5)(12, "mat-icon");
            i0.ɵɵtext(13, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(16, "div", 6)(17, "mat-form-field", 7)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "input", 8);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵtwoWayListener("ngModelChange", function CustomerListComponent_Template_input_ngModelChange_21_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("keyup.enter", function CustomerListComponent_Template_input_keyup_enter_21_listener() { return ctx.search(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "mat-icon", 9);
            i0.ɵɵtext(24, "search");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "button", 10);
            i0.ɵɵlistener("click", function CustomerListComponent_Template_button_click_25_listener() { return ctx.search(); });
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(28, CustomerListComponent_div_28_Template, 24, 4, "div", 11)(29, CustomerListComponent_ng_template_29_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r10 = i0.ɵɵreference(30);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 9, "Gesti\u00F3n de Clientes"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 11, "Gesti\u00F3n de Diagn\u00F3sticos"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 13, "Nuevo Cliente"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 15, "Buscar cliente"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchTerm);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(22, 17, "Nombre, email, tel\u00E9fono..."));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 19, "Buscar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r10);
        } }, dependencies: [CommonModule, i5.NgIf, RouterModule, i2.RouterLink, FormsModule, i6.DefaultValueAccessor, i6.NgControlStatus, i6.NgModel, MatButtonModule, i7.MatButton, i7.MatIconButton, MatTableModule, i8.MatTable, i8.MatHeaderCellDef, i8.MatHeaderRowDef, i8.MatColumnDef, i8.MatCellDef, i8.MatRowDef, i8.MatHeaderCell, i8.MatCell, i8.MatHeaderRow, i8.MatRow, MatIconModule, i9.MatIcon, MatCardModule, i10.MatCard, MatInputModule, i11.MatInput, i11.MatFormField, i11.MatLabel, i11.MatSuffix, MatFormFieldModule,
            MatSelectModule,
            MatChipsModule,
            MatMenuModule,
            MatTooltipModule, i12.MatTooltip, MatProgressSpinnerModule, i13.MatProgressSpinner, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CustomerListComponent, [{
        type: Component,
        args: [{ selector: 'app-customer-list', standalone: true, imports: [CommonModule,
                    RouterModule,
                    FormsModule,
                    MatButtonModule,
                    MatTableModule,
                    MatIconModule,
                    MatCardModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatSelectModule,
                    MatChipsModule,
                    MatMenuModule,
                    MatTooltipModule,
                    TranslatePipe,
                    MatProgressSpinnerModule], template: "<div class=\"customer-list-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Gesti\u00F3n de Clientes' | t }}</h1>\n    <div class=\"header-actions\">\n      <button mat-raised-button color=\"accent\" routerLink=\"/clientes/diagnoses\">\n        <mat-icon>description</mat-icon>\n        {{ 'Gesti\u00F3n de Diagn\u00F3sticos' | t }}\n      </button>\n      <button mat-raised-button color=\"primary\" routerLink=\"/clientes/new\">\n        <mat-icon>add</mat-icon>\n        {{ 'Nuevo Cliente' | t }}\n      </button>\n    </div>\n  </div>\n\n  <div class=\"search-section\">\n    <mat-form-field appearance=\"outline\" class=\"search-field\">\n      <mat-label>{{ 'Buscar cliente' | t }}</mat-label>\n      <input matInput [(ngModel)]=\"searchTerm\" (keyup.enter)=\"search()\" [placeholder]=\"'Nombre, email, tel\u00E9fono...' | t\">\n      <mat-icon matSuffix>search</mat-icon>\n    </mat-form-field>\n    <button mat-raised-button color=\"accent\" (click)=\"search()\">{{ 'Buscar' | t }}</button>\n  </div>\n\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\n    <mat-card>\n      <table mat-table [dataSource]=\"customers\" class=\"customer-table\">\n        <ng-container matColumnDef=\"nombre\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Nombre' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">\n            <div class=\"customer-name\">\n              <strong>{{ customer.nombre }} {{ customer.apellido }}</strong>\n            </div>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"email\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Email' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">{{ customer.email }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"telefono\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Tel\u00E9fono' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">{{ customer.telefono }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"nivelLealtad\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Nivel Lealtad' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">\n            <span class=\"badge\" [style.--badge]=\"getLoyaltyColor(customer.nivelLealtad)\">{{ customer.nivelLealtad | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"estado\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(customer.estado)\">{{ customer.estado | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"acciones\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\n          <td mat-cell *matCellDef=\"let customer\">\n            <button mat-icon-button (click)=\"viewCustomer(customer.id)\" [matTooltip]=\"'Ver detalles' | t\">\n              <mat-icon>visibility</mat-icon>\n            </button>\n            <button mat-icon-button (click)=\"editCustomer(customer.id)\" [matTooltip]=\"'Editar' | t\">\n              <mat-icon>edit</mat-icon>\n            </button>\n            <button mat-icon-button color=\"warn\" (click)=\"deleteCustomer(customer.id)\" [matTooltip]=\"'Eliminar' | t\">\n              <mat-icon>delete</mat-icon>\n            </button>\n          </td>\n        </ng-container>\n\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\n      </table>\n\n      <div class=\"no-data\" *ngIf=\"customers.length === 0\">\n        <mat-icon>person_search</mat-icon>\n        <p>{{ 'No hay clientes registrados' | t }}</p>\n      </div>\n    </mat-card>\n  </div>\n\n  <ng-template #loading>\n    <div class=\"loading-container\">\n      <mat-spinner diameter=\"50\"></mat-spinner>\n      <p>{{ 'Cargando clientes...' | t }}</p>\n    </div>\n  </ng-template>\n</div>\n" }]
    }], () => [{ type: i1.CustomerService }, { type: i2.Router }, { type: i3.MatDialog }, { type: i4.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CustomerListComponent, { className: "CustomerListComponent", filePath: "app/features/cliente/components/customer-list/customer-list.component.ts", lineNumber: 45 }); })();
//# sourceMappingURL=customer-list.component.js.map