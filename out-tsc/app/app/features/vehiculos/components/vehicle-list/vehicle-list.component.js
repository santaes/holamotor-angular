import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { t } from '../../../../core/i18n/i18n';
import { AssignVehicleDialogComponent } from '../assign-vehicle-dialog/assign-vehicle-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "../../services/vehicle.service";
import * as i2 from "@angular/material/snack-bar";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/common";
import * as i5 from "@angular/router";
import * as i6 from "@angular/forms";
import * as i7 from "@angular/material/table";
import * as i8 from "@angular/material/card";
import * as i9 from "@angular/material/button";
import * as i10 from "@angular/material/icon";
import * as i11 from "@angular/material/input";
import * as i12 from "@angular/material/chips";
import * as i13 from "@angular/material/progress-spinner";
import * as i14 from "@angular/material/tooltip";
const _c0 = a0 => ["/clientes", a0];
const _c1 = (a0, a1) => ["/vehiculos", a0, a1];
const _c2 = (a0, a1) => ["/vehiculos", a0, a1, "edit"];
function VehicleListComponent_div_20_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Veh\u00EDculo"));
} }
function VehicleListComponent_div_20_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 24)(1, "div", 25)(2, "mat-icon", 26);
    i0.ɵɵtext(3, "directions_car");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const v_r2 = ctx.$implicit;
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate2("", v_r2.marca, " ", v_r2.modelo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", v_r2.anio, " \u00B7 ", v_r2.color || "\u2014");
} }
function VehicleListComponent_div_20_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Matr\u00EDcula"));
} }
function VehicleListComponent_div_20_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 24)(1, "span", 27);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const v_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(v_r3.placa);
} }
function VehicleListComponent_div_20_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Propietario"));
} }
function VehicleListComponent_div_20_td_11_a_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 30);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c0, v_r4.clienteId));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(v_r4.customerName);
} }
function VehicleListComponent_div_20_td_11_span_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 31)(1, "mat-icon");
    i0.ɵɵtext(2, "person_off");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Sin asignar"), " ");
} }
function VehicleListComponent_div_20_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 24);
    i0.ɵɵtemplate(1, VehicleListComponent_div_20_td_11_a_1_Template, 2, 4, "a", 28)(2, VehicleListComponent_div_20_td_11_span_2_Template, 5, 3, "span", 29);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", v_r4.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !v_r4.clienteId);
} }
function VehicleListComponent_div_20_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Kilometraje"));
} }
function VehicleListComponent_div_20_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "number");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(2, 1, v_r5.kilometraje), " km");
} }
function VehicleListComponent_div_20_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Reparaciones"));
} }
function VehicleListComponent_div_20_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 24)(1, "mat-chip", 32);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const v_r6 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(v_r6.orderCount || 0);
} }
function VehicleListComponent_div_20_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 23);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function VehicleListComponent_div_20_td_20_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 38);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵlistener("click", function VehicleListComponent_div_20_td_20_button_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r8); const v_r9 = i0.ɵɵnextContext().$implicit; const ctx_r9 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r9.openAssignDialog(v_r9)); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "person_add");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 1, "Asignar cliente"));
} }
function VehicleListComponent_div_20_td_20_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 24)(1, "div", 33);
    i0.ɵɵtemplate(2, VehicleListComponent_div_20_td_20_button_2_Template, 4, 3, "button", 34);
    i0.ɵɵelementStart(3, "button", 35);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementStart(5, "mat-icon");
    i0.ɵɵtext(6, "history");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 36);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementStart(9, "mat-icon");
    i0.ɵɵtext(10, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "button", 37);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵlistener("click", function VehicleListComponent_div_20_td_20_Template_button_click_11_listener() { const v_r9 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r9 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r9.confirmDelete(v_r9)); });
    i0.ɵɵelementStart(13, "mat-icon");
    i0.ɵɵtext(14, "delete");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const v_r9 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", !v_r9.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(12, _c1, v_r9.clienteId, v_r9.id))("matTooltip", i0.ɵɵpipeBind1(4, 6, "Ver historial"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(15, _c2, v_r9.clienteId, v_r9.id))("matTooltip", i0.ɵɵpipeBind1(8, 8, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(12, 10, "Eliminar"));
} }
function VehicleListComponent_div_20_tr_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 39);
} }
function VehicleListComponent_div_20_tr_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 40);
} }
function VehicleListComponent_div_20_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 41)(1, "mat-icon");
    i0.ɵɵtext(2, "directions_car");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 4)(7, "mat-icon");
    i0.ɵɵtext(8, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 2, "No hay veh\u00EDculos registrados"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 4, "A\u00F1adir Veh\u00EDculo"), " ");
} }
function VehicleListComponent_div_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 10)(1, "mat-card")(2, "table", 11);
    i0.ɵɵelementContainerStart(3, 12);
    i0.ɵɵtemplate(4, VehicleListComponent_div_20_th_4_Template, 3, 3, "th", 13)(5, VehicleListComponent_div_20_td_5_Template, 9, 4, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 15);
    i0.ɵɵtemplate(7, VehicleListComponent_div_20_th_7_Template, 3, 3, "th", 13)(8, VehicleListComponent_div_20_td_8_Template, 3, 1, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 16);
    i0.ɵɵtemplate(10, VehicleListComponent_div_20_th_10_Template, 3, 3, "th", 13)(11, VehicleListComponent_div_20_td_11_Template, 3, 2, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 17);
    i0.ɵɵtemplate(13, VehicleListComponent_div_20_th_13_Template, 3, 3, "th", 13)(14, VehicleListComponent_div_20_td_14_Template, 3, 3, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 18);
    i0.ɵɵtemplate(16, VehicleListComponent_div_20_th_16_Template, 3, 3, "th", 13)(17, VehicleListComponent_div_20_td_17_Template, 3, 1, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 19);
    i0.ɵɵtemplate(19, VehicleListComponent_div_20_th_19_Template, 3, 3, "th", 13)(20, VehicleListComponent_div_20_td_20_Template, 15, 18, "td", 14);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(21, VehicleListComponent_div_20_tr_21_Template, 1, 0, "tr", 20)(22, VehicleListComponent_div_20_tr_22_Template, 1, 0, "tr", 21);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(23, VehicleListComponent_div_20_div_23_Template, 11, 6, "div", 22);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r9 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r9.filteredVehicles);
    i0.ɵɵadvance(19);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r9.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r9.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r9.filteredVehicles.length === 0);
} }
function VehicleListComponent_ng_template_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 42);
    i0.ɵɵelement(1, "mat-spinner");
    i0.ɵɵelementEnd();
} }
export class VehicleListComponent {
    vehicleService;
    snackBar;
    dialog;
    vehicles = [];
    filteredVehicles = [];
    searchTerm = '';
    isLoading = true;
    displayedColumns = ['vehiculo', 'placa', 'propietario', 'kilometraje', 'ordenes', 'acciones'];
    constructor(vehicleService, snackBar, dialog) {
        this.vehicleService = vehicleService;
        this.snackBar = snackBar;
        this.dialog = dialog;
    }
    ngOnInit() {
        this.loadVehicles();
    }
    loadVehicles() {
        this.isLoading = true;
        this.vehicleService.getAllVehicles().subscribe({
            next: (vehicles) => {
                this.vehicles = vehicles;
                this.applyFilter();
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }
    applyFilter() {
        const term = this.searchTerm.toLowerCase().trim();
        this.filteredVehicles = term
            ? this.vehicles.filter(v => `${v.marca} ${v.modelo} ${v.anio} ${v.placa} ${v.customerName}`.toLowerCase().includes(term))
            : [...this.vehicles];
    }
    onSearch() {
        this.applyFilter();
    }
    vehicleLabel(v) {
        return `${v.marca} ${v.modelo} ${v.anio}`;
    }
    openAssignDialog(vehicle) {
        this.dialog
            .open(AssignVehicleDialogComponent, {
            width: '480px',
            maxWidth: '95vw',
            data: { vehicleId: vehicle.id, vehicleLabel: this.vehicleLabel(vehicle) }
        })
            .afterClosed()
            .subscribe(customerId => {
            if (!customerId || !vehicle.id)
                return;
            this.vehicleService.assignVehicle(vehicle.id, customerId).subscribe({
                next: () => {
                    this.snackBar.open(t('Vehículo asignado'), t('Cerrar'), { duration: 3000 });
                    this.loadVehicles();
                },
                error: () => {
                    this.snackBar.open(t('Error al asignar vehículo'), t('Cerrar'), { duration: 3000 });
                }
            });
        });
    }
    confirmDelete(vehicle) {
        if (confirm(t('¿Eliminar este vehículo? Esta acción no se puede deshacer.'))) {
            this.vehicleService.deleteVehicle(vehicle.clienteId, vehicle.id).subscribe({
                next: () => {
                    this.snackBar.open(t('Vehículo eliminado'), t('Cerrar'), { duration: 3000 });
                    this.loadVehicles();
                },
                error: () => {
                    this.snackBar.open(t('Error al eliminar vehículo'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    static ɵfac = function VehicleListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleListComponent)(i0.ɵɵdirectiveInject(i1.VehicleService), i0.ɵɵdirectiveInject(i2.MatSnackBar), i0.ɵɵdirectiveInject(i3.MatDialog)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleListComponent, selectors: [["app-vehicle-list"]], decls: 23, vars: 15, consts: [["loading", ""], [1, "vehicle-list-container"], [1, "header-section"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", "routerLink", "/vehiculos/new"], [1, "search-section"], ["appearance", "outline", 1, "search-field"], ["matInput", "", 3, "ngModelChange", "input", "ngModel", "placeholder"], ["matSuffix", ""], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "vehicle-table", 3, "dataSource"], ["matColumnDef", "vehiculo"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "placa"], ["matColumnDef", "propietario"], ["matColumnDef", "kilometraje"], ["matColumnDef", "ordenes"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "empty-state", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "vehicle-info"], [1, "vehicle-icon"], [1, "plate-badge"], ["class", "owner-link", 3, "routerLink", 4, "ngIf"], ["class", "unassigned-owner", 4, "ngIf"], [1, "owner-link", 3, "routerLink"], [1, "unassigned-owner"], [1, "order-chip"], [1, "action-buttons"], ["mat-icon-button", "", "color", "primary", 3, "matTooltip", "click", 4, "ngIf"], ["mat-icon-button", "", "color", "primary", 3, "routerLink", "matTooltip"], ["mat-icon-button", "", "color", "accent", 3, "routerLink", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "primary", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "empty-state"], [1, "loading-container"]], template: function VehicleListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 3)(6, "button", 4)(7, "mat-icon");
            i0.ɵɵtext(8, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(11, "div", 5)(12, "mat-form-field", 6)(13, "mat-label");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "input", 7);
            i0.ɵɵpipe(17, "t");
            i0.ɵɵtwoWayListener("ngModelChange", function VehicleListComponent_Template_input_ngModelChange_16_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("input", function VehicleListComponent_Template_input_input_16_listener() { return ctx.onSearch(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "mat-icon", 8);
            i0.ɵɵtext(19, "search");
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(20, VehicleListComponent_div_20_Template, 24, 4, "div", 9)(21, VehicleListComponent_ng_template_21_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r11 = i0.ɵɵreference(22);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 7, "Veh\u00EDculos"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 9, "A\u00F1adir Veh\u00EDculo"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 11, "Buscar veh\u00EDculo"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchTerm);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(17, 13, "Marca, modelo, matr\u00EDcula, propietario..."));
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r11);
        } }, dependencies: [CommonModule, i4.NgIf, RouterModule, i5.RouterLink, FormsModule, i6.DefaultValueAccessor, i6.NgControlStatus, i6.NgModel, MatTableModule, i7.MatTable, i7.MatHeaderCellDef, i7.MatHeaderRowDef, i7.MatColumnDef, i7.MatCellDef, i7.MatRowDef, i7.MatHeaderCell, i7.MatCell, i7.MatHeaderRow, i7.MatRow, MatCardModule, i8.MatCard, MatButtonModule, i9.MatButton, i9.MatIconButton, MatIconModule, i10.MatIcon, MatInputModule, i11.MatInput, i11.MatFormField, i11.MatLabel, i11.MatSuffix, MatFormFieldModule,
            MatChipsModule, i12.MatChip, MatProgressSpinnerModule, i13.MatProgressSpinner, MatTooltipModule, i14.MatTooltip, i4.DecimalPipe, TranslatePipe], styles: [".vehicle-list-container[_ngcontent-%COMP%] {\r\n  padding: 24px;\r\n}\r\n\r\n.header-section[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.header-section[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n}\r\n\r\n.search-section[_ngcontent-%COMP%] {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.search-field[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  max-width: 500px;\r\n}\r\n\r\n.vehicle-table[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n.vehicle-info[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.vehicle-icon[_ngcontent-%COMP%] {\r\n  color: #2563eb;\r\n}\r\n\r\n.vehicle-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n\r\n.vehicle-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\r\n  color: rgba(0, 0, 0, 0.6);\r\n}\r\n\r\n.plate-badge[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  padding: 4px 10px;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  border-radius: 6px;\r\n  font-weight: 600;\r\n  font-size: 13px;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.owner-link[_ngcontent-%COMP%] {\r\n  color: #2563eb;\r\n  text-decoration: none;\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link[_ngcontent-%COMP%]:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.unassigned-owner[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.unassigned-owner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n}\r\n\r\n.order-chip[_ngcontent-%COMP%] {\r\n  background: #fef3c7 !important;\r\n  color: #92400e !important;\r\n  font-weight: 600;\r\n}\r\n\r\n.action-buttons[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.empty-state[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 48px 24px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.loading-container[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 64px;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleListComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-list', standalone: true, imports: [
                    CommonModule,
                    RouterModule,
                    FormsModule,
                    MatTableModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatChipsModule,
                    MatProgressSpinnerModule,
                    MatTooltipModule,
                    TranslatePipe
                ], template: "<div class=\"vehicle-list-container\">\r\n  <div class=\"header-section\">\r\n    <h1>{{ 'Veh\u00EDculos' | t }}</h1>\r\n    <div class=\"header-actions\">\r\n      <button mat-raised-button color=\"primary\" routerLink=\"/vehiculos/new\">\r\n        <mat-icon>add</mat-icon>\r\n        {{ 'A\u00F1adir Veh\u00EDculo' | t }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"search-section\">\r\n    <mat-form-field appearance=\"outline\" class=\"search-field\">\r\n      <mat-label>{{ 'Buscar veh\u00EDculo' | t }}</mat-label>\r\n      <input matInput [(ngModel)]=\"searchTerm\" (input)=\"onSearch()\" [placeholder]=\"'Marca, modelo, matr\u00EDcula, propietario...' | t\">\r\n      <mat-icon matSuffix>search</mat-icon>\r\n    </mat-form-field>\r\n  </div>\r\n\r\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\r\n    <mat-card>\r\n      <table mat-table [dataSource]=\"filteredVehicles\" class=\"vehicle-table\">\r\n        <ng-container matColumnDef=\"vehiculo\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Veh\u00EDculo' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">\r\n            <div class=\"vehicle-info\">\r\n              <mat-icon class=\"vehicle-icon\">directions_car</mat-icon>\r\n              <div>\r\n                <strong>{{ v.marca }} {{ v.modelo }}</strong>\r\n                <small>{{ v.anio }} \u00B7 {{ v.color || '\u2014' }}</small>\r\n              </div>\r\n            </div>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"placa\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Matr\u00EDcula' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">\r\n            <span class=\"plate-badge\">{{ v.placa }}</span>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"propietario\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Propietario' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">\r\n            <a *ngIf=\"v.clienteId\" class=\"owner-link\" [routerLink]=\"['/clientes', v.clienteId]\">{{ v.customerName }}</a>\r\n            <span *ngIf=\"!v.clienteId\" class=\"unassigned-owner\">\r\n              <mat-icon>person_off</mat-icon> {{ 'Sin asignar' | t }}\r\n            </span>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"kilometraje\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Kilometraje' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">{{ v.kilometraje | number }} km</td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"ordenes\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Reparaciones' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">\r\n            <mat-chip class=\"order-chip\">{{ v.orderCount || 0 }}</mat-chip>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"acciones\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let v\">\r\n            <div class=\"action-buttons\">\r\n              <button mat-icon-button *ngIf=\"!v.clienteId\" (click)=\"openAssignDialog(v)\" [matTooltip]=\"'Asignar cliente' | t\" color=\"primary\">\r\n                <mat-icon>person_add</mat-icon>\r\n              </button>\r\n              <button mat-icon-button [routerLink]=\"['/vehiculos', v.clienteId, v.id]\" [matTooltip]=\"'Ver historial' | t\" color=\"primary\">\r\n                <mat-icon>history</mat-icon>\r\n              </button>\r\n              <button mat-icon-button [routerLink]=\"['/vehiculos', v.clienteId, v.id, 'edit']\" [matTooltip]=\"'Editar' | t\" color=\"accent\">\r\n                <mat-icon>edit</mat-icon>\r\n              </button>\r\n              <button mat-icon-button (click)=\"confirmDelete(v)\" [matTooltip]=\"'Eliminar' | t\" color=\"warn\">\r\n                <mat-icon>delete</mat-icon>\r\n              </button>\r\n            </div>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\r\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns;\"></tr>\r\n      </table>\r\n\r\n      <div class=\"empty-state\" *ngIf=\"filteredVehicles.length === 0\">\r\n        <mat-icon>directions_car</mat-icon>\r\n        <p>{{ 'No hay veh\u00EDculos registrados' | t }}</p>\r\n        <button mat-raised-button color=\"primary\" routerLink=\"/vehiculos/new\">\r\n          <mat-icon>add</mat-icon>\r\n          {{ 'A\u00F1adir Veh\u00EDculo' | t }}\r\n        </button>\r\n      </div>\r\n    </mat-card>\r\n  </div>\r\n\r\n  <ng-template #loading>\r\n    <div class=\"loading-container\">\r\n      <mat-spinner></mat-spinner>\r\n    </div>\r\n  </ng-template>\r\n</div>\r\n", styles: [".vehicle-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header-section {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.header-section h1 {\r\n  margin: 0;\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n}\r\n\r\n.search-section {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.search-field {\r\n  width: 100%;\r\n  max-width: 500px;\r\n}\r\n\r\n.vehicle-table {\r\n  width: 100%;\r\n}\r\n\r\n.vehicle-info {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n}\r\n\r\n.vehicle-icon {\r\n  color: #2563eb;\r\n}\r\n\r\n.vehicle-info strong {\r\n  display: block;\r\n}\r\n\r\n.vehicle-info small {\r\n  color: rgba(0, 0, 0, 0.6);\r\n}\r\n\r\n.plate-badge {\r\n  display: inline-block;\r\n  padding: 4px 10px;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  border-radius: 6px;\r\n  font-weight: 600;\r\n  font-size: 13px;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.owner-link {\r\n  color: #2563eb;\r\n  text-decoration: none;\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.unassigned-owner {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.unassigned-owner mat-icon {\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n}\r\n\r\n.order-chip {\r\n  background: #fef3c7 !important;\r\n  color: #92400e !important;\r\n  font-weight: 600;\r\n}\r\n\r\n.action-buttons {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.empty-state {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 48px 24px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-state mat-icon {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.empty-state p {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.loading-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 64px;\r\n}\r\n"] }]
    }], () => [{ type: i1.VehicleService }, { type: i2.MatSnackBar }, { type: i3.MatDialog }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleListComponent, { className: "VehicleListComponent", filePath: "app/features/vehiculos/components/vehicle-list/vehicle-list.component.ts", lineNumber: 43 }); })();
//# sourceMappingURL=vehicle-list.component.js.map