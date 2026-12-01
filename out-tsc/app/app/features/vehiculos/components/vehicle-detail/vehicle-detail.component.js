import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { t } from '../../../../core/i18n/i18n';
import { AssignVehicleDialogComponent } from '../assign-vehicle-dialog/assign-vehicle-dialog.component';
import { VehicleMaintenanceDialogComponent } from '../vehicle-maintenance-dialog/vehicle-maintenance-dialog.component';
import { VehicleRepairDialogComponent } from '../vehicle-repair-dialog/vehicle-repair-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/vehicle.service";
import * as i3 from "../../../cliente/services/diagnosis.service";
import * as i4 from "../../../../core/services/pdf.service";
import * as i5 from "../../../facturacion/services/billing.service";
import * as i6 from "../../../../core/services/settings.service";
import * as i7 from "../../../orden-reparacion/services/order.service";
import * as i8 from "@angular/material/dialog";
import * as i9 from "@angular/material/snack-bar";
import * as i10 from "@angular/common";
import * as i11 from "@angular/material/card";
import * as i12 from "@angular/material/button";
import * as i13 from "@angular/material/icon";
import * as i14 from "@angular/material/chips";
import * as i15 from "@angular/material/expansion";
import * as i16 from "@angular/material/progress-spinner";
import * as i17 from "@angular/material/divider";
import * as i18 from "@angular/material/tooltip";
const _c0 = (a0, a1) => ["/vehiculos", a0, a1, "edit"];
const _c1 = () => ["/ordenes/new"];
const _c2 = (a0, a1) => ({ clienteId: a0, vehiculoId: a1 });
const _c3 = a0 => ["/clientes", a0];
const _c4 = a0 => ["/ordenes", a0];
function VehicleDetailComponent_div_0_button_9_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 28);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_button_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.openAssignDialog()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "person_add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Asignar cliente"), " ");
} }
function VehicleDetailComponent_div_0_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 29);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.unassignVehicle()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "person_off");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Quitar propietario"), " ");
} }
function VehicleDetailComponent_div_0_button_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 30)(1, "mat-icon");
    i0.ɵɵtext(2, "add_task");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction0(5, _c1))("queryParams", i0.ɵɵpureFunction2(6, _c2, ctx_r1.customerId, ctx_r1.vehicleId));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 3, "Nueva Orden"), " ");
} }
function VehicleDetailComponent_div_0_div_17_a_35_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 44);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(2, _c3, ctx_r1.vehicle.clienteId));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.vehicle.customerName);
} }
function VehicleDetailComponent_div_0_div_17_span_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 45)(1, "mat-icon");
    i0.ɵɵtext(2, "person_off");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Sin asignar"), " ");
} }
function VehicleDetailComponent_div_0_div_17_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 35)(1, "span", 36);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(3, 2, "Tel\u00E9fono"), ":");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.vehicle.customerPhone);
} }
function VehicleDetailComponent_div_0_div_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31)(1, "mat-card", 32)(2, "mat-card-header")(3, "mat-icon", 33);
    i0.ɵɵtext(4, "directions_car");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "mat-card-title");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "mat-card-subtitle")(8, "span", 34);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(10, "mat-card-content")(11, "div", 35)(12, "span", 36);
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "span");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div", 35)(18, "span", 36);
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "span");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div", 35)(24, "span", 36);
    i0.ɵɵtext(25);
    i0.ɵɵpipe(26, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "span");
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(30, "mat-divider");
    i0.ɵɵelementStart(31, "div", 35)(32, "span", 36);
    i0.ɵɵtext(33);
    i0.ɵɵpipe(34, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(35, VehicleDetailComponent_div_0_div_17_a_35_Template, 2, 4, "a", 37)(36, VehicleDetailComponent_div_0_div_17_span_36_Template, 5, 3, "span", 38);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(37, VehicleDetailComponent_div_0_div_17_div_37_Template, 6, 4, "div", 39);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(38, "mat-card", 40)(39, "mat-card-header")(40, "mat-card-title");
    i0.ɵɵtext(41);
    i0.ɵɵpipe(42, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "mat-card-content")(44, "div", 41)(45, "span", 42);
    i0.ɵɵtext(46);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "span", 43);
    i0.ɵɵtext(48);
    i0.ɵɵpipe(49, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(50, "div", 41)(51, "span", 42);
    i0.ɵɵtext(52);
    i0.ɵɵpipe(53, "money");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "span", 43);
    i0.ɵɵtext(55);
    i0.ɵɵpipe(56, "t");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate3("", ctx_r1.vehicle.marca, " ", ctx_r1.vehicle.modelo, " (", ctx_r1.vehicle.anio, ")");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.vehicle.placa);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(14, 19, "Color"), ":");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.vehicle.color || "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(20, 21, "VIN / Bastidor"), ":");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.vehicle.vin || "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(26, 23, "Kilometraje"), ":");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(29, 25, ctx_r1.vehicle.kilometraje), " km");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(34, 27, "Propietario"), ":");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.vehicle.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.vehicle.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.vehicle.clienteId && ctx_r1.vehicle.customerPhone);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(42, 29, "Resumen"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.procedures.length);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(49, 31, "Reparaciones realizadas"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(53, 33, ctx_r1.totalSpent));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(56, 35, "Total invertido"));
} }
function VehicleDetailComponent_div_0_div_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "mat-icon");
    i0.ɵɵtext(2, "oil_barrel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay cambios de aceite o filtros registrados"));
} }
function VehicleDetailComponent_div_0_div_33_div_1_mat_chip_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-chip", 59);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("vencido", ctx_r1.mantenimientoEstado(m_r6) === "vencido")("proximo", ctx_r1.mantenimientoEstado(m_r6) === "proximo")("ok", ctx_r1.mantenimientoEstado(m_r6) === "ok");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(2, 7, ctx_r1.mantenimientoEstado(m_r6) === "vencido" ? "Vencido" : ctx_r1.mantenimientoEstado(m_r6) === "proximo" ? "Pr\u00F3ximo" : "Al d\u00EDa"), " ");
} }
function VehicleDetailComponent_div_0_div_33_div_1_span_12_span_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "number");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(2, 1, m_r6.proximoCambioKm), " km");
} }
function VehicleDetailComponent_div_0_div_33_div_1_span_12_span_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, " / ");
    i0.ɵɵelementEnd();
} }
function VehicleDetailComponent_div_0_div_33_div_1_span_12_span_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(m_r6.proximoCambioFecha));
} }
function VehicleDetailComponent_div_0_div_33_div_1_span_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵtemplate(3, VehicleDetailComponent_div_0_div_33_div_1_span_12_span_3_Template, 3, 3, "span", 27)(4, VehicleDetailComponent_div_0_div_33_div_1_span_12_span_4_Template, 2, 0, "span", 27)(5, VehicleDetailComponent_div_0_div_33_div_1_span_12_span_5_Template, 2, 1, "span", 27);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u2192 ", i0.ɵɵpipeBind1(2, 4, "Pr\u00F3ximo:"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", m_r6.proximoCambioKm != null);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", m_r6.proximoCambioKm != null && m_r6.proximoCambioFecha);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", m_r6.proximoCambioFecha);
} }
function VehicleDetailComponent_div_0_div_33_div_1_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 60);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mantenimientoDetalle(m_r6));
} }
function VehicleDetailComponent_div_0_div_33_div_1_div_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 61);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const m_r6 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(m_r6.notas);
} }
function VehicleDetailComponent_div_0_div_33_div_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 49)(1, "div", 50)(2, "div", 51)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, VehicleDetailComponent_div_0_div_33_div_1_mat_chip_6_Template, 3, 9, "mat-chip", 52);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "div", 53)(8, "span");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵpipe(11, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(12, VehicleDetailComponent_div_0_div_33_div_1_span_12_Template, 6, 6, "span", 27);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(13, VehicleDetailComponent_div_0_div_33_div_1_div_13_Template, 2, 1, "div", 54)(14, VehicleDetailComponent_div_0_div_33_div_1_div_14_Template, 2, 1, "div", 55);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div", 56)(16, "button", 57);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_33_div_1_Template_button_click_16_listener() { const m_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openMaintenanceDialog(m_r6)); });
    i0.ɵɵelementStart(17, "mat-icon");
    i0.ɵɵtext(18, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "button", 58);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_33_div_1_Template_button_click_19_listener() { const m_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.deleteMaintenance(m_r6)); });
    i0.ɵɵelementStart(20, "mat-icon");
    i0.ɵɵtext(21, "delete");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const m_r6 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 8, m_r6.tipo));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.mantenimientoEstado(m_r6));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate3("", i0.ɵɵpipeBind1(10, 10, "Cambio:"), " ", ctx_r1.formatDate(m_r6.fecha), " \u00B7 ", i0.ɵɵpipeBind1(11, 12, m_r6.kilometraje), " km");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", m_r6.proximoCambioKm != null || m_r6.proximoCambioFecha);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.mantenimientoDetalle(m_r6));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", m_r6.notas);
} }
function VehicleDetailComponent_div_0_div_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47);
    i0.ɵɵtemplate(1, VehicleDetailComponent_div_0_div_33_div_1_Template, 22, 14, "div", 48);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.mantenimientos);
} }
function VehicleDetailComponent_div_0_div_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "mat-icon");
    i0.ɵɵtext(2, "biotech");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay archivos de diagn\u00F3stico para este veh\u00EDculo"));
} }
function VehicleDetailComponent_div_0_div_51_div_1_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r9 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00B7 ", d_r9.pdfFilename);
} }
function VehicleDetailComponent_div_0_div_51_div_1_div_11_p_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 75);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r9 = i0.ɵɵnextContext(2).$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(d_r9.textoTraducido);
} }
function VehicleDetailComponent_div_0_div_51_div_1_div_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 72)(1, "p", 73);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, VehicleDetailComponent_div_0_div_51_div_1_div_11_p_3_Template, 2, 1, "p", 74);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const d_r9 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(d_r9.textoOriginal);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", d_r9.textoTraducido);
} }
function VehicleDetailComponent_div_0_div_51_div_1_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 76);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_51_div_1_button_13_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const d_r9 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.toggleDiagnosisText(d_r9)); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const d_r9 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 2, "Texto extra\u00EDdo"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.expandedDiagnoses.has(d_r9.id) ? "expand_less" : "subject");
} }
function VehicleDetailComponent_div_0_div_51_div_1_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 64)(1, "div", 65)(2, "div", 66)(3, "mat-icon");
    i0.ɵɵtext(4, "picture_as_pdf");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 67)(8, "span");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, VehicleDetailComponent_div_0_div_51_div_1_span_10_Template, 2, 1, "span", 27);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(11, VehicleDetailComponent_div_0_div_51_div_1_div_11_Template, 4, 2, "div", 68);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 69);
    i0.ɵɵtemplate(13, VehicleDetailComponent_div_0_div_51_div_1_button_13_Template, 4, 4, "button", 70);
    i0.ɵɵelementStart(14, "button", 71);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_51_div_1_Template_button_click_14_listener() { const d_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.viewDiagnosis(d_r9)); });
    i0.ɵɵelementStart(16, "mat-icon");
    i0.ɵɵtext(17, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "button", 58);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_51_div_1_Template_button_click_18_listener() { const d_r9 = i0.ɵɵrestoreView(_r8).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.deleteDiagnosis(d_r9)); });
    i0.ɵɵelementStart(19, "mat-icon");
    i0.ɵɵtext(20, "delete");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const d_r9 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(d_r9.titulo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(d_r9.fecha));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", d_r9.pdfFilename);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", d_r9.textoOriginal && ctx_r1.expandedDiagnoses.has(d_r9.id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", d_r9.textoOriginal);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(15, 6, "Ver PDF"));
} }
function VehicleDetailComponent_div_0_div_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 62);
    i0.ɵɵtemplate(1, VehicleDetailComponent_div_0_div_51_div_1_Template, 21, 8, "div", 63);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.diagnoses);
} }
function VehicleDetailComponent_div_0_button_60_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 14);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_button_60_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.generarFacturaReparaciones()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "receipt");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵpipe(5, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate3(" ", i0.ɵɵpipeBind1(4, 3, "Generar factura"), " (", ctx_r1.reparacionesPendientes.length, " \u00B7 ", i0.ɵɵpipeBind1(5, 5, ctx_r1.totalReparacionesPendientes), ") ");
} }
function VehicleDetailComponent_div_0_div_67_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "mat-icon");
    i0.ɵɵtext(2, "handyman");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay reparaciones registradas para este veh\u00EDculo"));
} }
function VehicleDetailComponent_div_0_div_68_div_1_mat_chip_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-chip", 59);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const r_r13 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵstyleProp("background", "#e0e7ff")("color", "#3730a3");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", i0.ɵɵpipeBind1(2, 6, "Facturada"), ": ", r_r13.facturaNumero, " ");
} }
function VehicleDetailComponent_div_0_div_68_div_1_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 87);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const r_r13 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(r_r13.notas);
} }
function VehicleDetailComponent_div_0_div_68_div_1_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 79)(1, "div", 80)(2, "div", 81)(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(5, VehicleDetailComponent_div_0_div_68_div_1_mat_chip_5_Template, 3, 8, "mat-chip", 82);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 83)(7, "span");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span", 84);
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(12, VehicleDetailComponent_div_0_div_68_div_1_div_12_Template, 2, 1, "div", 85);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "div", 86)(14, "button", 57);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_68_div_1_Template_button_click_14_listener() { const r_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.openRepairDialog(r_r13)); });
    i0.ɵɵelementStart(15, "mat-icon");
    i0.ɵɵtext(16, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "button", 58);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_div_68_div_1_Template_button_click_17_listener() { const r_r13 = i0.ɵɵrestoreView(_r12).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.deleteRepair(r_r13)); });
    i0.ɵɵelementStart(18, "mat-icon");
    i0.ɵɵtext(19, "delete");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const r_r13 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(r_r13.descripcion);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", r_r13.facturaNumero);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(r_r13.fecha));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 5, r_r13.precio));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", r_r13.notas);
} }
function VehicleDetailComponent_div_0_div_68_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 77);
    i0.ɵɵtemplate(1, VehicleDetailComponent_div_0_div_68_div_1_Template, 20, 7, "div", 78);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.reparaciones);
} }
function VehicleDetailComponent_div_0_p_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 88);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Asigna un propietario para poder facturar las reparaciones"));
} }
function VehicleDetailComponent_div_0_div_78_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 89)(1, "mat-icon");
    i0.ɵɵtext(2, "build_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay reparaciones registradas para este veh\u00EDculo"));
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const proc_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Trabajo Realizado"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(proc_r14.order.trabajoRealizado);
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const proc_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Diagn\u00F3stico"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(proc_r14.order.diagnostico);
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_23_tr_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "money");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const part_r15 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(part_r15.nombre);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(part_r15.cantidad);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 4, part_r15.precioUnitario));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 6, part_r15.subtotal));
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "table", 102)(5, "thead")(6, "tr")(7, "th");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "th");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "tbody");
    i0.ɵɵtemplate(20, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_23_tr_20_Template, 11, 8, "tr", 103);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const proc_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 6, "Piezas Utilizadas"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 8, "Pieza"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 10, "Cantidad"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 12, "Precio Unit."));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 14, "Subtotal"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", proc_r14.parts);
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_24_tr_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const l_r16 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(l_r16.descripcion);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(l_r16.horas);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 3, l_r16.subtotal));
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "table", 102)(5, "thead")(6, "tr")(7, "th");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "tbody");
    i0.ɵɵtemplate(17, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_24_tr_17_Template, 8, 5, "tr", 103);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const proc_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 5, "Mano de Obra"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 7, "Descripci\u00F3n"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 9, "Horas"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 11, "Subtotal"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", proc_r14.labor);
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 96)(1, "h4");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const proc_r14 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Observaciones"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(proc_r14.order.observaciones);
} }
function VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-expansion-panel", 91)(1, "mat-expansion-panel-header")(2, "mat-panel-title")(3, "span", 92);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 93);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "mat-panel-description")(8, "mat-chip", 59);
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "span", 94);
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "money");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "div", 95)(15, "div", 96)(16, "h4");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "p");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(21, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_21_Template, 6, 4, "div", 97)(22, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_22_Template, 6, 4, "div", 97)(23, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_23_Template, 21, 16, "div", 97)(24, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_24_Template, 18, 13, "div", 97)(25, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_div_25_Template, 6, 4, "div", 97);
    i0.ɵɵelementStart(26, "div", 98)(27, "span", 99);
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "span", 100);
    i0.ɵɵtext(31);
    i0.ɵɵpipe(32, "money");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "a", 101);
    i0.ɵɵtext(34);
    i0.ɵɵpipe(35, "t");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const proc_r14 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("#", proc_r14.order.numeroOrden);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatDate(proc_r14.order.fechaIngreso));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("background", ctx_r1.getEstadoColor(proc_r14.order.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 17, proc_r14.order.estado), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(13, 19, proc_r14.total));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 21, "Problema Reportado"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(proc_r14.order.descripcionProblema);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", proc_r14.order.trabajoRealizado);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", proc_r14.order.diagnostico);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", proc_r14.parts.length > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", proc_r14.labor.length > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", proc_r14.order.observaciones);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(29, 23, "Total"), ":");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 25, proc_r14.total));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction1(29, _c4, proc_r14.order.id));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(35, 27, "Ver Orden"), " ");
} }
function VehicleDetailComponent_div_0_mat_accordion_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-accordion");
    i0.ɵɵtemplate(1, VehicleDetailComponent_div_0_mat_accordion_79_mat_expansion_panel_1_Template, 36, 31, "mat-expansion-panel", 90);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.procedures);
} }
function VehicleDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 3)(1, "div", 4)(2, "button", 5);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goBack()); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "h1");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "div", 6);
    i0.ɵɵtemplate(9, VehicleDetailComponent_div_0_button_9_Template, 5, 3, "button", 7)(10, VehicleDetailComponent_div_0_button_10_Template, 5, 3, "button", 8);
    i0.ɵɵelementStart(11, "button", 9)(12, "mat-icon");
    i0.ɵɵtext(13, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(16, VehicleDetailComponent_div_0_button_16_Template, 5, 9, "button", 10);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(17, VehicleDetailComponent_div_0_div_17_Template, 57, 37, "div", 11);
    i0.ɵɵelementStart(18, "mat-card", 12)(19, "mat-card-header")(20, "mat-card-title")(21, "mat-icon");
    i0.ɵɵtext(22, "build");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(23);
    i0.ɵɵpipe(24, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(25, "span", 13);
    i0.ɵɵelementStart(26, "button", 14);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_Template_button_click_26_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openMaintenanceDialog()); });
    i0.ɵɵelementStart(27, "mat-icon");
    i0.ɵɵtext(28, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(29);
    i0.ɵɵpipe(30, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "mat-card-content");
    i0.ɵɵtemplate(32, VehicleDetailComponent_div_0_div_32_Template, 6, 3, "div", 15)(33, VehicleDetailComponent_div_0_div_33_Template, 2, 1, "div", 16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "mat-card", 17)(35, "mat-card-header")(36, "mat-card-title")(37, "mat-icon");
    i0.ɵɵtext(38, "description");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(39);
    i0.ɵɵpipe(40, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(41, "span", 13);
    i0.ɵɵelementStart(42, "input", 18, 1);
    i0.ɵɵlistener("change", function VehicleDetailComponent_div_0_Template_input_change_42_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onDiagnosisFileSelected($event)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "button", 19);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_Template_button_click_44_listener() { i0.ɵɵrestoreView(_r1); const diagnosisInput_r7 = i0.ɵɵreference(43); return i0.ɵɵresetView(diagnosisInput_r7.click()); });
    i0.ɵɵelementStart(45, "mat-icon");
    i0.ɵɵtext(46);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(47);
    i0.ɵɵpipe(48, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "mat-card-content");
    i0.ɵɵtemplate(50, VehicleDetailComponent_div_0_div_50_Template, 6, 3, "div", 15)(51, VehicleDetailComponent_div_0_div_51_Template, 2, 1, "div", 20);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(52, "mat-card", 21)(53, "mat-card-header")(54, "mat-card-title")(55, "mat-icon");
    i0.ɵɵtext(56, "build_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(57);
    i0.ɵɵpipe(58, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(59, "span", 13);
    i0.ɵɵtemplate(60, VehicleDetailComponent_div_0_button_60_Template, 6, 7, "button", 22);
    i0.ɵɵelementStart(61, "button", 14);
    i0.ɵɵlistener("click", function VehicleDetailComponent_div_0_Template_button_click_61_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openRepairDialog()); });
    i0.ɵɵelementStart(62, "mat-icon");
    i0.ɵɵtext(63, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(64);
    i0.ɵɵpipe(65, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(66, "mat-card-content");
    i0.ɵɵtemplate(67, VehicleDetailComponent_div_0_div_67_Template, 6, 3, "div", 15)(68, VehicleDetailComponent_div_0_div_68_Template, 2, 1, "div", 23)(69, VehicleDetailComponent_div_0_p_69_Template, 3, 3, "p", 24);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(70, "mat-card", 25)(71, "mat-card-header")(72, "mat-card-title")(73, "mat-icon");
    i0.ɵɵtext(74, "history");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(75);
    i0.ɵɵpipe(76, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(77, "mat-card-content");
    i0.ɵɵtemplate(78, VehicleDetailComponent_div_0_div_78_Template, 6, 3, "div", 26)(79, VehicleDetailComponent_div_0_mat_accordion_79_Template, 2, 1, "mat-accordion", 27);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 26, "Ficha del Veh\u00EDculo"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.vehicle && !ctx_r1.vehicle.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.vehicle == null ? null : ctx_r1.vehicle.clienteId) && ctx_r1.procedures.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("routerLink", i0.ɵɵpureFunction2(44, _c0, ctx_r1.customerId, ctx_r1.vehicleId));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 28, "Editar"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.vehicle == null ? null : ctx_r1.vehicle.clienteId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.vehicle);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(24, 30, "Mantenimiento"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(30, 32, "Registrar cambio"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.mantenimientos.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.mantenimientos.length > 0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(40, 34, "Diagn\u00F3sticos"), " ");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.isUploadingDiagnosis);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.isUploadingDiagnosis ? "hourglass_empty" : "upload_file");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(48, 36, ctx_r1.isUploadingDiagnosis ? "Subiendo..." : "Subir diagn\u00F3stico"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.diagnoses.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.diagnoses.length > 0);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(58, 38, "Reparaciones"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.vehicle == null ? null : ctx_r1.vehicle.clienteId) && ctx_r1.reparacionesPendientes.length > 0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(65, 40, "A\u00F1adir reparaci\u00F3n"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.reparaciones.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.reparaciones.length > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !(ctx_r1.vehicle == null ? null : ctx_r1.vehicle.clienteId));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(76, 42, "Historial de Reparaciones"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.procedures.length === 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.procedures.length > 0);
} }
function VehicleDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 104);
    i0.ɵɵelement(1, "mat-spinner");
    i0.ɵɵelementEnd();
} }
export class VehicleDetailComponent {
    route;
    router;
    vehicleService;
    diagnosisService;
    pdfService;
    billingService;
    settingsService;
    orderService;
    dialog;
    snackBar;
    vehicle = null;
    procedures = [];
    diagnoses = [];
    isLoading = true;
    isUploadingDiagnosis = false;
    expandedDiagnoses = new Set();
    diagnosesSub;
    customerId;
    vehicleId;
    constructor(route, router, vehicleService, diagnosisService, pdfService, billingService, settingsService, orderService, dialog, snackBar) {
        this.route = route;
        this.router = router;
        this.vehicleService = vehicleService;
        this.diagnosisService = diagnosisService;
        this.pdfService = pdfService;
        this.billingService = billingService;
        this.settingsService = settingsService;
        this.orderService = orderService;
        this.dialog = dialog;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.customerId = +this.route.snapshot.paramMap.get('customerId');
        this.vehicleId = +this.route.snapshot.paramMap.get('vehicleId');
        this.loadData();
    }
    loadData() {
        this.isLoading = true;
        this.vehicleService.getVehicleById(this.customerId, this.vehicleId).subscribe({
            next: (vehicle) => {
                this.vehicle = vehicle;
                this.vehicleService.getVehicleHistory(this.customerId, this.vehicleId).subscribe({
                    next: (procedures) => {
                        this.procedures = procedures;
                        this.isLoading = false;
                    },
                    error: () => {
                        this.isLoading = false;
                    }
                });
                this.loadDiagnoses();
            },
            error: () => {
                this.isLoading = false;
                this.router.navigate(['/vehiculos']);
            }
        });
    }
    get totalSpent() {
        return this.procedures.reduce((sum, p) => sum + p.total, 0);
    }
    getEstadoColor(estado) {
        const colors = {
            'Pendiente': '#f59e0b',
            'En Progreso': '#3b82f6',
            'Esperando Partes': '#8b5cf6',
            'Listo': '#10b981',
            'Entregado': '#6b7280',
            'Cancelado': '#ef4444'
        };
        return colors[estado] || '#6b7280';
    }
    get mantenimientos() {
        return [...(this.vehicle?.mantenimientos || [])].sort((a, b) => {
            const fa = new Date(a.fecha).getTime();
            const fb = new Date(b.fecha).getTime();
            if (fb !== fa)
                return fb - fa;
            return (b.kilometraje || 0) - (a.kilometraje || 0);
        });
    }
    /** 'vencido' | 'proximo' | 'ok' | null (no next-change data registered) */
    mantenimientoEstado(m) {
        let estado = null;
        if (m.proximoCambioKm != null && this.vehicle) {
            const kmRestantes = m.proximoCambioKm - this.vehicle.kilometraje;
            if (kmRestantes <= 0)
                return 'vencido';
            if (kmRestantes <= 1000)
                estado = 'proximo';
            else
                estado = 'ok';
        }
        if (m.proximoCambioFecha) {
            const dias = Math.ceil((new Date(m.proximoCambioFecha).getTime() - Date.now()) / 86400000);
            if (dias <= 0)
                return 'vencido';
            if (dias <= 30)
                return estado === 'vencido' ? estado : 'proximo';
            if (estado === null)
                estado = 'ok';
        }
        return estado;
    }
    mantenimientoDetalle(m) {
        const partes = [];
        if (m.proximoCambioKm != null && this.vehicle) {
            const km = m.proximoCambioKm - this.vehicle.kilometraje;
            partes.push(km > 0
                ? t('Quedan') + ` ${km.toLocaleString('es-ES')} km`
                : t('Vencido por kilometraje'));
        }
        if (m.proximoCambioFecha) {
            const dias = Math.ceil((new Date(m.proximoCambioFecha).getTime() - Date.now()) / 86400000);
            partes.push(dias > 0
                ? t('Quedan') + ` ${dias} ${t('días')}`
                : t('Vencido por fecha'));
        }
        return partes.join(' · ');
    }
    loadDiagnoses() {
        this.diagnosesSub?.unsubscribe();
        this.diagnosesSub = this.diagnosisService.getDiagnoses().subscribe({
            next: (all) => {
                // Prefer plate matching: vehicle ids are only unique per customer,
                // so the same id can belong to different cars across owners.
                this.diagnoses = all
                    .filter(d => {
                    if (d.vehiculoPlaca) {
                        return d.vehiculoPlaca === this.vehicle?.placa;
                    }
                    return d.vehiculoId === this.vehicleId &&
                        (this.customerId ? d.clienteId === this.customerId : !d.clienteId);
                })
                    .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
            },
            error: () => { }
        });
    }
    ngOnDestroy() {
        this.diagnosesSub?.unsubscribe();
    }
    onDiagnosisFileSelected(event) {
        const input = event.target;
        const file = input.files?.[0];
        input.value = '';
        if (!file || !this.vehicle)
            return;
        if (file.type !== 'application/pdf') {
            this.snackBar.open(t('Por favor seleccione un archivo PDF'), t('Cerrar'), { duration: 3000 });
            return;
        }
        this.isUploadingDiagnosis = true;
        this.pdfService.uploadPdf(file).subscribe({
            next: (result) => {
                if (!result?.success) {
                    this.isUploadingDiagnosis = false;
                    this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
                    return;
                }
                const diagnosis = {
                    fecha: new Date(),
                    titulo: file.name.replace(/\.pdf$/i, ''),
                    pdfFilename: result.filename,
                    pdfUrl: result.url,
                    textoOriginal: '',
                    idiomaOriginal: 'auto',
                    clienteId: this.customerId || undefined,
                    clienteNombre: this.vehicle?.customerName || undefined,
                    vehiculoId: this.vehicleId,
                    vehiculoInfo: this.vehicle ? `${this.vehicle.marca} ${this.vehicle.modelo} (${this.vehicle.anio})` : undefined,
                    vehiculoPlaca: this.vehicle?.placa
                };
                try {
                    this.diagnosisService.createDiagnosis(diagnosis).subscribe({
                        next: () => {
                            this.isUploadingDiagnosis = false;
                            this.snackBar.open(t('Diagnóstico subido'), t('Cerrar'), { duration: 3000 });
                            this.loadDiagnoses();
                        },
                        error: () => {
                            this.isUploadingDiagnosis = false;
                            this.snackBar.open(t('Error al guardar diagnóstico'), t('Cerrar'), { duration: 3000 });
                        }
                    });
                }
                catch (err) {
                    console.error('Error saving diagnosis:', err);
                    this.isUploadingDiagnosis = false;
                    this.snackBar.open(t('Error al guardar diagnóstico'), t('Cerrar'), { duration: 3000 });
                }
            },
            error: () => {
                this.isUploadingDiagnosis = false;
                this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    viewDiagnosis(diagnosis) {
        if (diagnosis.pdfUrl) {
            window.open(diagnosis.pdfUrl, '_blank');
        }
    }
    toggleDiagnosisText(diagnosis) {
        const id = diagnosis.id;
        if (this.expandedDiagnoses.has(id)) {
            this.expandedDiagnoses.delete(id);
        }
        else {
            this.expandedDiagnoses.add(id);
        }
    }
    deleteDiagnosis(diagnosis) {
        if (!diagnosis.id || !confirm(t('¿Eliminar este diagnóstico?')))
            return;
        this.diagnosisService.deleteDiagnosis(diagnosis.id).subscribe({
            next: () => {
                this.snackBar.open(t('Diagnóstico eliminado'), t('Cerrar'), { duration: 2000 });
                this.loadDiagnoses();
            },
            error: () => {
                this.snackBar.open(t('Error al eliminar diagnóstico'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    openMaintenanceDialog(registro) {
        if (!this.vehicle)
            return;
        const data = {
            kilometrajeActual: this.vehicle.kilometraje,
            registro
        };
        this.dialog
            .open(VehicleMaintenanceDialogComponent, { width: '560px', maxWidth: '95vw', data })
            .afterClosed()
            .subscribe((result) => {
            if (!result)
                return;
            const list = [...(this.vehicle.mantenimientos || [])];
            if (registro?.id != null) {
                const idx = list.findIndex(m => m.id === registro.id);
                if (idx !== -1) {
                    list[idx] = { ...result, id: registro.id };
                }
            }
            else {
                const maxId = list.reduce((max, m) => Math.max(max, m.id || 0), 0);
                list.push({ ...result, id: maxId + 1 });
            }
            this.persistMantenimientos(list);
        });
    }
    deleteMaintenance(registro) {
        if (!this.vehicle)
            return;
        if (!confirm(t('¿Eliminar este registro de mantenimiento?')))
            return;
        const list = (this.vehicle.mantenimientos || []).filter(m => m.id !== registro.id);
        this.persistMantenimientos(list);
    }
    persistMantenimientos(list) {
        if (!this.vehicle)
            return;
        // Strip VehicleWithOwner-only fields before persisting
        const { customerName, customerEmail, customerPhone, orderCount, ...vehicle } = this.vehicle;
        const updated = { ...vehicle, mantenimientos: list };
        this.persistVehicleUpdate(updated, t('Mantenimiento guardado'));
    }
    get reparaciones() {
        return [...(this.vehicle?.reparaciones || [])].sort((a, b) => {
            const fa = new Date(a.fecha).getTime();
            const fb = new Date(b.fecha).getTime();
            if (fb !== fa)
                return fb - fa;
            return (a.id || 0) - (b.id || 0);
        });
    }
    get reparacionesPendientes() {
        return this.reparaciones.filter(r => !r.facturaId);
    }
    get totalReparacionesPendientes() {
        return this.reparacionesPendientes.reduce((sum, r) => sum + (r.precio || 0), 0);
    }
    openRepairDialog(reparacion) {
        if (!this.vehicle)
            return;
        const data = { reparacion };
        this.dialog
            .open(VehicleRepairDialogComponent, { width: '520px', maxWidth: '95vw', data })
            .afterClosed()
            .subscribe((result) => {
            if (!result)
                return;
            const list = [...(this.vehicle.reparaciones || [])];
            if (reparacion?.id != null) {
                const idx = list.findIndex(r => r.id === reparacion.id);
                const saved = { ...result, id: reparacion.id, ordenId: reparacion.ordenId, facturaId: reparacion.facturaId, facturaNumero: reparacion.facturaNumero };
                if (idx !== -1) {
                    list[idx] = saved;
                }
                else {
                    list.push(saved);
                }
                this.persistRepairs(list);
                this.syncLinkedOrder(saved);
            }
            else {
                const maxId = list.reduce((max, r) => Math.max(max, r.id || 0), 0);
                const saved = { ...result, id: maxId + 1 };
                list.push(saved);
                this.persistRepairs(list);
                this.createLinkedOrder(saved);
            }
        });
    }
    deleteRepair(reparacion) {
        if (!this.vehicle)
            return;
        if (!confirm(t('¿Eliminar esta reparación?')))
            return;
        const list = (this.vehicle.reparaciones || []).filter(r => r.id !== reparacion.id);
        this.persistRepairs(list);
        if (reparacion.ordenId) {
            this.orderService.deleteOrder(reparacion.ordenId).subscribe({ error: () => { } });
        }
    }
    /** Creates a completed repair order so the repair also appears in order history. */
    createLinkedOrder(repair) {
        if (!this.vehicle?.clienteId)
            return; // orders require an owner
        this.orderService.getOrders().subscribe(orders => {
            const year = new Date().getFullYear();
            const prefix = `ORD-${year}-`;
            const maxNum = orders.reduce((max, o) => {
                if (!o.numeroOrden?.startsWith(prefix))
                    return max;
                const n = parseInt(o.numeroOrden.slice(prefix.length), 10);
                return isNaN(n) ? max : Math.max(max, n);
            }, 0);
            const fecha = repair.fecha ? new Date(repair.fecha) : new Date();
            const order = {
                numeroOrden: `${prefix}${String(maxNum + 1).padStart(3, '0')}`,
                clienteId: this.vehicle.clienteId,
                clienteNombre: this.vehicle.customerName,
                vehiculoId: this.vehicleId,
                vehiculoInfo: `${this.vehicle.marca} ${this.vehicle.modelo} (${this.vehicle.placa})`,
                fechaIngreso: fecha,
                estado: 'Entregado',
                prioridad: 'Media',
                descripcionProblema: repair.descripcion,
                trabajoRealizado: repair.descripcion,
                costoEstimado: repair.precio,
                costoFinal: repair.precio,
                aprobadoPorCliente: true,
                aprobadoPorClienteFecha: fecha,
                observaciones: repair.notas
            };
            this.orderService.createOrder(order).subscribe({
                next: (created) => {
                    const list = (this.vehicle.reparaciones || []).map(r => r.id === repair.id ? { ...r, ordenId: created.id } : r);
                    this.persistRepairs(list);
                },
                error: () => {
                    this.snackBar.open(t('Reparación guardada, pero no se pudo crear la orden'), t('Cerrar'), { duration: 4000 });
                }
            });
        });
    }
    /** Keeps the linked order in sync when a repair is edited. */
    syncLinkedOrder(repair) {
        if (!repair.ordenId) {
            this.createLinkedOrder(repair);
            return;
        }
        this.orderService.getOrderById(repair.ordenId).subscribe({
            next: (order) => {
                this.orderService.updateOrder(repair.ordenId, {
                    ...order,
                    descripcionProblema: repair.descripcion,
                    trabajoRealizado: repair.descripcion,
                    costoEstimado: repair.precio,
                    costoFinal: order.pagos?.length ? order.costoFinal : repair.precio,
                    observaciones: repair.notas
                }).subscribe({ error: () => { } });
            },
            error: () => { }
        });
    }
    persistRepairs(list) {
        if (!this.vehicle)
            return;
        const { customerName, customerEmail, customerPhone, orderCount, ...vehicle } = this.vehicle;
        const updated = { ...vehicle, reparaciones: list };
        this.persistVehicleUpdate(updated, t('Reparación guardada'));
    }
    persistVehicleUpdate(updated, successMsg) {
        this.vehicleService.updateVehicle(this.customerId, this.vehicleId, updated).subscribe({
            next: () => {
                this.snackBar.open(successMsg, t('Cerrar'), { duration: 2000 });
                this.loadData();
            },
            error: () => {
                this.snackBar.open(t('Error al guardar'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    /** Creates an invoice for the vehicle owner with all uninvoiced repairs. */
    generarFacturaReparaciones() {
        if (!this.vehicle?.clienteId || this.reparacionesPendientes.length === 0)
            return;
        this.vehicleService.getCustomers().subscribe(customers => {
            const customer = customers.find(c => c.id === this.vehicle.clienteId);
            const repairs = this.reparacionesPendientes;
            const subtotal = Math.round(repairs.reduce((sum, r) => sum + (r.precio || 0), 0) * 100) / 100;
            const taxRate = this.settingsService.value.taxRate;
            const impuestos = Math.round(subtotal * taxRate) / 100;
            const total = Math.round((subtotal + impuestos) * 100) / 100;
            const now = new Date();
            const vencimiento = new Date(now.getTime() + 30 * 86400000);
            const items = repairs.map((r, i) => ({
                id: i + 1,
                descripcion: r.notas ? `${r.descripcion} — ${r.notas}` : r.descripcion,
                cantidad: 1,
                precioUnitario: r.precio,
                subtotal: r.precio,
                tipo: 'Servicio'
            }));
            this.billingService.getInvoices().subscribe(invoices => {
                const year = now.getFullYear();
                const prefix = `FAC-${year}-`;
                const maxNum = invoices.reduce((max, inv) => {
                    if (!inv.numeroFactura?.startsWith(prefix))
                        return max;
                    const n = parseInt(inv.numeroFactura.slice(prefix.length), 10);
                    return isNaN(n) ? max : Math.max(max, n);
                }, 0);
                const numeroFactura = `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
                const invoice = {
                    numeroFactura,
                    clienteId: this.vehicle.clienteId,
                    clienteNombre: this.vehicle.customerName,
                    clienteNif: customer?.nif || customer?.documento || undefined,
                    clienteDireccion: customer?.direccion || undefined,
                    clienteCiudad: customer?.ciudad || undefined,
                    clienteCodigoPostal: customer?.codigoPostal || undefined,
                    clienteTelefono: customer?.telefono || undefined,
                    clienteEmail: customer?.email || undefined,
                    fechaEmision: now,
                    fechaVencimiento: vencimiento,
                    estado: 'Enviada',
                    subtotal,
                    impuestos,
                    descuento: 0,
                    total,
                    metodoPago: undefined,
                    notas: `Reparaciones — ${this.vehicle.marca} ${this.vehicle.modelo} (${this.vehicle.placa})`,
                    items,
                    pagos: []
                };
                this.billingService.createInvoice(invoice).subscribe({
                    next: (created) => {
                        const list = (this.vehicle.reparaciones || []).map(r => repairs.includes(r)
                            ? { ...r, facturaId: created.id, facturaNumero: numeroFactura }
                            : r);
                        this.persistRepairs(list);
                        this.snackBar.open(t('Factura') + ` ${numeroFactura} ` + t('creada'), t('Cerrar'), { duration: 3000 });
                        if (created.id) {
                            this.router.navigate(['/facturacion', created.id]);
                        }
                    },
                    error: () => {
                        this.snackBar.open(t('Error al crear factura'), t('Cerrar'), { duration: 3000 });
                    }
                });
            });
        });
    }
    openAssignDialog() {
        if (!this.vehicle?.id)
            return;
        this.dialog
            .open(AssignVehicleDialogComponent, {
            width: '480px',
            maxWidth: '95vw',
            data: {
                vehicleId: this.vehicle.id,
                vehicleLabel: `${this.vehicle.marca} ${this.vehicle.modelo} ${this.vehicle.anio}`
            }
        })
            .afterClosed()
            .subscribe(customerId => {
            if (!customerId)
                return;
            this.vehicleService.assignVehicle(this.vehicleId, customerId).subscribe({
                next: (created) => {
                    this.snackBar.open(t('Vehículo asignado'), t('Cerrar'), { duration: 3000 });
                    this.router.navigate(['/vehiculos', customerId, created.id ?? this.vehicleId]);
                },
                error: () => {
                    this.snackBar.open(t('Error al asignar vehículo'), t('Cerrar'), { duration: 3000 });
                }
            });
        });
    }
    unassignVehicle() {
        if (!this.vehicle?.clienteId || this.procedures.length > 0)
            return;
        if (!confirm(t('¿Quitar el propietario de este vehículo?')))
            return;
        this.vehicleService.unassignVehicle(this.customerId, this.vehicleId).subscribe({
            next: (moved) => {
                this.snackBar.open(t('Vehículo sin asignar'), t('Cerrar'), { duration: 3000 });
                this.router.navigate(['/vehiculos', 0, moved.id ?? this.vehicleId]);
            },
            error: () => {
                this.snackBar.open(t('Error al quitar el propietario'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    goBack() {
        this.router.navigate(['/vehiculos']);
    }
    formatDate(date) {
        return new Date(date).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
    static ɵfac = function VehicleDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.VehicleService), i0.ɵɵdirectiveInject(i3.DiagnosisService), i0.ɵɵdirectiveInject(i4.PdfService), i0.ɵɵdirectiveInject(i5.BillingService), i0.ɵɵdirectiveInject(i6.SettingsService), i0.ɵɵdirectiveInject(i7.OrderService), i0.ɵɵdirectiveInject(i8.MatDialog), i0.ɵɵdirectiveInject(i9.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VehicleDetailComponent, selectors: [["app-vehicle-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["diagnosisInput", ""], ["class", "vehicle-detail-container", 4, "ngIf", "ngIfElse"], [1, "vehicle-detail-container"], [1, "detail-header"], ["mat-icon-button", "", 3, "click"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "warn", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "accent", 3, "routerLink"], ["mat-raised-button", "", "color", "primary", 3, "routerLink", "queryParams", 4, "ngIf"], ["class", "vehicle-info-grid", 4, "ngIf"], [1, "maintenance-card"], [1, "spacer"], ["mat-stroked-button", "", "color", "primary", 3, "click"], ["class", "empty-maintenance", 4, "ngIf"], ["class", "maintenance-list", 4, "ngIf"], [1, "diagnoses-card"], ["type", "file", "accept", ".pdf", 2, "display", "none", 3, "change"], ["mat-stroked-button", "", "color", "primary", 3, "click", "disabled"], ["class", "diagnosis-list", 4, "ngIf"], [1, "repairs-card"], ["mat-stroked-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["class", "repair-list", 4, "ngIf"], ["class", "repair-hint", 4, "ngIf"], [1, "history-card"], ["class", "empty-history", 4, "ngIf"], [4, "ngIf"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-raised-button", "", "color", "warn", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "routerLink", "queryParams"], [1, "vehicle-info-grid"], [1, "info-card"], ["mat-card-avatar", ""], [1, "plate-badge"], [1, "info-row"], [1, "label"], ["class", "owner-link", 3, "routerLink", 4, "ngIf"], ["class", "unassigned-owner", 4, "ngIf"], ["class", "info-row", 4, "ngIf"], [1, "stats-card"], [1, "stat-item"], [1, "stat-value"], [1, "stat-label"], [1, "owner-link", 3, "routerLink"], [1, "unassigned-owner"], [1, "empty-maintenance"], [1, "maintenance-list"], ["class", "maintenance-item", 4, "ngFor", "ngForOf"], [1, "maintenance-item"], [1, "maintenance-main"], [1, "maintenance-title"], ["class", "estado-chip", 3, "vencido", "proximo", "ok", 4, "ngIf"], [1, "maintenance-details"], ["class", "maintenance-next", 4, "ngIf"], ["class", "maintenance-notes", 4, "ngIf"], [1, "maintenance-actions"], ["mat-icon-button", "", "color", "primary", 3, "click"], ["mat-icon-button", "", "color", "warn", 3, "click"], [1, "estado-chip"], [1, "maintenance-next"], [1, "maintenance-notes"], [1, "diagnosis-list"], ["class", "diagnosis-item", 4, "ngFor", "ngForOf"], [1, "diagnosis-item"], [1, "diagnosis-main"], [1, "diagnosis-title"], [1, "diagnosis-details"], ["class", "diagnosis-text", 4, "ngIf"], [1, "diagnosis-actions"], ["mat-icon-button", "", 3, "matTooltip", "click", 4, "ngIf"], ["mat-icon-button", "", "color", "primary", 3, "click", "matTooltip"], [1, "diagnosis-text"], [1, "text-preview"], ["class", "text-preview translated", 4, "ngIf"], [1, "text-preview", "translated"], ["mat-icon-button", "", 3, "click", "matTooltip"], [1, "repair-list"], ["class", "repair-item", 4, "ngFor", "ngForOf"], [1, "repair-item"], [1, "repair-main"], [1, "repair-title"], ["class", "estado-chip", 3, "background", "color", 4, "ngIf"], [1, "repair-details"], [1, "repair-price"], ["class", "repair-notes", 4, "ngIf"], [1, "repair-actions"], [1, "repair-notes"], [1, "repair-hint"], [1, "empty-history"], ["class", "procedure-panel", 4, "ngFor", "ngForOf"], [1, "procedure-panel"], [1, "order-number"], [1, "order-date"], [1, "order-total"], [1, "procedure-details"], [1, "procedure-section"], ["class", "procedure-section", 4, "ngIf"], [1, "procedure-footer"], [1, "total-label"], [1, "total-value"], ["mat-button", "", "color", "primary", 3, "routerLink"], [1, "parts-table"], [4, "ngFor", "ngForOf"], [1, "loading-container"]], template: function VehicleDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, VehicleDetailComponent_div_0_Template, 80, 47, "div", 2)(1, VehicleDetailComponent_ng_template_1_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r17 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r17);
        } }, dependencies: [CommonModule, i10.NgForOf, i10.NgIf, RouterModule, i1.RouterLink, MatCardModule, i11.MatCard, i11.MatCardAvatar, i11.MatCardContent, i11.MatCardHeader, i11.MatCardSubtitle, i11.MatCardTitle, MatButtonModule, i12.MatButton, i12.MatIconButton, MatIconModule, i13.MatIcon, MatChipsModule, i14.MatChip, MatExpansionModule, i15.MatAccordion, i15.MatExpansionPanel, i15.MatExpansionPanelHeader, i15.MatExpansionPanelTitle, i15.MatExpansionPanelDescription, MatProgressSpinnerModule, i16.MatProgressSpinner, MatDividerModule, i17.MatDivider, MatTooltipModule, i18.MatTooltip, i10.DecimalPipe, TranslatePipe,
            MoneyPipe], styles: [".vehicle-detail-container[_ngcontent-%COMP%] {\r\n  padding: 24px;\r\n  max-width: 1000px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.detail-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  margin: 0;\r\n  font-size: 24px;\r\n}\r\n\r\n.header-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n\r\n.vehicle-info-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 2fr 1fr;\r\n  gap: 24px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .vehicle-info-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n.info-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.plate-badge[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  padding: 4px 12px;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  border-radius: 6px;\r\n  font-weight: 600;\r\n  font-size: 14px;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.info-row[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f0f0f0;\r\n}\r\n\r\n.info-row[_ngcontent-%COMP%]:last-child {\r\n  border-bottom: none;\r\n}\r\n\r\n.info-row[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link[_ngcontent-%COMP%] {\r\n  color: #2563eb;\r\n  text-decoration: none;\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link[_ngcontent-%COMP%]:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.unassigned-owner[_ngcontent-%COMP%] {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.unassigned-owner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n}\r\n\r\n.stats-card[_ngcontent-%COMP%] {\r\n  height: fit-content;\r\n}\r\n\r\n.stat-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 16px;\r\n  text-align: center;\r\n}\r\n\r\n.stat-value[_ngcontent-%COMP%] {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  color: #2563eb;\r\n}\r\n\r\n.stat-label[_ngcontent-%COMP%] {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-size: 14px;\r\n}\r\n\r\n.maintenance-card[_ngcontent-%COMP%] {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.maintenance-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.maintenance-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   .spacer[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.maintenance-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.empty-maintenance[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 32px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-maintenance[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 48px;\r\n  width: 48px;\r\n  height: 48px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.maintenance-list[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.maintenance-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.maintenance-main[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.maintenance-title[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.maintenance-title[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n  min-height: 22px;\r\n}\r\n\r\n.maintenance-title[_ngcontent-%COMP%]   mat-chip.vencido[_ngcontent-%COMP%] {\r\n  background: #fef2f2;\r\n  color: #b91c1c;\r\n}\r\n\r\n.maintenance-title[_ngcontent-%COMP%]   mat-chip.proximo[_ngcontent-%COMP%] {\r\n  background: #fffbeb;\r\n  color: #b45309;\r\n}\r\n\r\n.maintenance-title[_ngcontent-%COMP%]   mat-chip.ok[_ngcontent-%COMP%] {\r\n  background: #f0fdf4;\r\n  color: #15803d;\r\n}\r\n\r\n.maintenance-details[_ngcontent-%COMP%] {\r\n  font-size: 14px;\r\n  color: rgba(0, 0, 0, 0.7);\r\n}\r\n\r\n.maintenance-next[_ngcontent-%COMP%] {\r\n  font-size: 13px;\r\n  color: #2563eb;\r\n  margin-top: 4px;\r\n}\r\n\r\n.maintenance-notes[_ngcontent-%COMP%] {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n  font-style: italic;\r\n  margin-top: 4px;\r\n}\r\n\r\n.maintenance-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.diagnoses-card[_ngcontent-%COMP%] {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.diagnoses-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.diagnoses-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   .spacer[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.diagnoses-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.diagnosis-list[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.diagnosis-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.diagnosis-main[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.diagnosis-title[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.diagnosis-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  color: #b91c1c;\r\n  font-size: 20px;\r\n  width: 20px;\r\n  height: 20px;\r\n}\r\n\r\n.diagnosis-details[_ngcontent-%COMP%] {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n}\r\n\r\n.diagnosis-text[_ngcontent-%COMP%] {\r\n  margin-top: 10px;\r\n  padding: 10px 12px;\r\n  background: #fff;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 6px;\r\n  max-height: 300px;\r\n  overflow-y: auto;\r\n}\r\n\r\n.diagnosis-text[_ngcontent-%COMP%]   .text-preview[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n\r\n.diagnosis-text[_ngcontent-%COMP%]   .text-preview.translated[_ngcontent-%COMP%] {\r\n  margin-top: 8px;\r\n  padding-top: 8px;\r\n  border-top: 1px dashed #e5e7eb;\r\n  color: #1d4ed8;\r\n}\r\n\r\n.diagnosis-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.repairs-card[_ngcontent-%COMP%] {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.repairs-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.repairs-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   .spacer[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.repairs-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.repair-list[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.repair-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.repair-main[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.repair-title[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 4px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.repair-title[_ngcontent-%COMP%]   mat-chip[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n  min-height: 22px;\r\n}\r\n\r\n.repair-details[_ngcontent-%COMP%] {\r\n  font-size: 14px;\r\n  color: rgba(0, 0, 0, 0.7);\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.repair-price[_ngcontent-%COMP%] {\r\n  font-weight: 600;\r\n  color: #2563eb;\r\n}\r\n\r\n.repair-notes[_ngcontent-%COMP%] {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n  font-style: italic;\r\n  margin-top: 4px;\r\n}\r\n\r\n.repair-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.repair-hint[_ngcontent-%COMP%] {\r\n  margin: 12px 0 0;\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.history-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.history-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.empty-history[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 48px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-history[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.procedure-panel[_ngcontent-%COMP%] {\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.procedure-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\r\n  height: auto;\r\n  padding: 12px 16px;\r\n}\r\n\r\n.order-number[_ngcontent-%COMP%] {\r\n  font-weight: 600;\r\n  margin-right: 16px;\r\n}\r\n\r\n.order-date[_ngcontent-%COMP%] {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-size: 13px;\r\n}\r\n\r\n.order-total[_ngcontent-%COMP%] {\r\n  font-weight: 600;\r\n  color: #2563eb;\r\n}\r\n\r\n.estado-chip[_ngcontent-%COMP%] {\r\n  color: white !important;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n}\r\n\r\n.procedure-details[_ngcontent-%COMP%] {\r\n  padding: 16px;\r\n}\r\n\r\n.procedure-section[_ngcontent-%COMP%] {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.procedure-section[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\r\n  margin: 0 0 8px 0;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: rgba(0, 0, 0, 0.7);\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.procedure-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  line-height: 1.6;\r\n}\r\n\r\n.parts-table[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  font-size: 14px;\r\n}\r\n\r\n.parts-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\r\n  text-align: left;\r\n  padding: 8px;\r\n  background: #f5f5f5;\r\n  font-weight: 600;\r\n  border-bottom: 2px solid #e0e0e0;\r\n}\r\n\r\n.parts-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\r\n  padding: 8px;\r\n  border-bottom: 1px solid #f0f0f0;\r\n}\r\n\r\n.parts-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\r\n  border-bottom: none;\r\n}\r\n\r\n.procedure-footer[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 16px;\r\n  padding-top: 16px;\r\n  border-top: 2px solid #e0e0e0;\r\n  margin-top: 20px;\r\n}\r\n\r\n.total-label[_ngcontent-%COMP%] {\r\n  font-weight: 600;\r\n  color: rgba(0, 0, 0, 0.7);\r\n}\r\n\r\n.total-value[_ngcontent-%COMP%] {\r\n  font-size: 18px;\r\n  font-weight: 700;\r\n  color: #2563eb;\r\n}\r\n\r\n.loading-container[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 64px;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-vehicle-detail', standalone: true, imports: [
                    CommonModule,
                    RouterModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatChipsModule,
                    MatExpansionModule,
                    MatProgressSpinnerModule,
                    MatDividerModule,
                    MatTooltipModule,
                    TranslatePipe,
                    MoneyPipe
                ], template: "<div class=\"vehicle-detail-container\" *ngIf=\"!isLoading; else loading\">\r\n  <div class=\"detail-header\">\r\n    <button mat-icon-button (click)=\"goBack()\">\r\n      <mat-icon>arrow_back</mat-icon>\r\n    </button>\r\n    <h1>{{ 'Ficha del Veh\u00EDculo' | t }}</h1>\r\n    <div class=\"header-actions\">\r\n      <button mat-raised-button *ngIf=\"vehicle && !vehicle.clienteId\" color=\"primary\" (click)=\"openAssignDialog()\">\r\n        <mat-icon>person_add</mat-icon>\r\n        {{ 'Asignar cliente' | t }}\r\n      </button>\r\n      <button mat-raised-button *ngIf=\"vehicle?.clienteId && procedures.length === 0\" color=\"warn\" (click)=\"unassignVehicle()\">\r\n        <mat-icon>person_off</mat-icon>\r\n        {{ 'Quitar propietario' | t }}\r\n      </button>\r\n      <button mat-raised-button color=\"accent\" [routerLink]=\"['/vehiculos', customerId, vehicleId, 'edit']\">\r\n        <mat-icon>edit</mat-icon>\r\n        {{ 'Editar' | t }}\r\n      </button>\r\n      <button mat-raised-button *ngIf=\"vehicle?.clienteId\" color=\"primary\" [routerLink]=\"['/ordenes/new']\" [queryParams]=\"{ clienteId: customerId, vehiculoId: vehicleId }\">\r\n        <mat-icon>add_task</mat-icon>\r\n        {{ 'Nueva Orden' | t }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"vehicle-info-grid\" *ngIf=\"vehicle\">\r\n    <mat-card class=\"info-card\">\r\n      <mat-card-header>\r\n        <mat-icon mat-card-avatar>directions_car</mat-icon>\r\n        <mat-card-title>{{ vehicle.marca }} {{ vehicle.modelo }} ({{ vehicle.anio }})</mat-card-title>\r\n        <mat-card-subtitle>\r\n          <span class=\"plate-badge\">{{ vehicle.placa }}</span>\r\n        </mat-card-subtitle>\r\n      </mat-card-header>\r\n      <mat-card-content>\r\n        <div class=\"info-row\">\r\n          <span class=\"label\">{{ 'Color' | t }}:</span>\r\n          <span>{{ vehicle.color || '\u2014' }}</span>\r\n        </div>\r\n        <div class=\"info-row\">\r\n          <span class=\"label\">{{ 'VIN / Bastidor' | t }}:</span>\r\n          <span>{{ vehicle.vin || '\u2014' }}</span>\r\n        </div>\r\n        <div class=\"info-row\">\r\n          <span class=\"label\">{{ 'Kilometraje' | t }}:</span>\r\n          <span>{{ vehicle.kilometraje | number }} km</span>\r\n        </div>\r\n        <mat-divider></mat-divider>\r\n        <div class=\"info-row\">\r\n          <span class=\"label\">{{ 'Propietario' | t }}:</span>\r\n          <a *ngIf=\"vehicle.clienteId\" [routerLink]=\"['/clientes', vehicle.clienteId]\" class=\"owner-link\">{{ vehicle.customerName }}</a>\r\n          <span *ngIf=\"!vehicle.clienteId\" class=\"unassigned-owner\">\r\n            <mat-icon>person_off</mat-icon> {{ 'Sin asignar' | t }}\r\n          </span>\r\n        </div>\r\n        <div class=\"info-row\" *ngIf=\"vehicle.clienteId && vehicle.customerPhone\">\r\n          <span class=\"label\">{{ 'Tel\u00E9fono' | t }}:</span>\r\n          <span>{{ vehicle.customerPhone }}</span>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n\r\n    <mat-card class=\"stats-card\">\r\n      <mat-card-header>\r\n        <mat-card-title>{{ 'Resumen' | t }}</mat-card-title>\r\n      </mat-card-header>\r\n      <mat-card-content>\r\n        <div class=\"stat-item\">\r\n          <span class=\"stat-value\">{{ procedures.length }}</span>\r\n          <span class=\"stat-label\">{{ 'Reparaciones realizadas' | t }}</span>\r\n        </div>\r\n        <div class=\"stat-item\">\r\n          <span class=\"stat-value\">{{ totalSpent | money }}</span>\r\n          <span class=\"stat-label\">{{ 'Total invertido' | t }}</span>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n  </div>\r\n\r\n  <mat-card class=\"maintenance-card\">\r\n    <mat-card-header>\r\n      <mat-card-title>\r\n        <mat-icon>build</mat-icon>\r\n        {{ 'Mantenimiento' | t }}\r\n      </mat-card-title>\r\n      <span class=\"spacer\"></span>\r\n      <button mat-stroked-button color=\"primary\" (click)=\"openMaintenanceDialog()\">\r\n        <mat-icon>add</mat-icon>\r\n        {{ 'Registrar cambio' | t }}\r\n      </button>\r\n    </mat-card-header>\r\n    <mat-card-content>\r\n      <div class=\"empty-maintenance\" *ngIf=\"mantenimientos.length === 0\">\r\n        <mat-icon>oil_barrel</mat-icon>\r\n        <p>{{ 'No hay cambios de aceite o filtros registrados' | t }}</p>\r\n      </div>\r\n\r\n      <div class=\"maintenance-list\" *ngIf=\"mantenimientos.length > 0\">\r\n        <div class=\"maintenance-item\" *ngFor=\"let m of mantenimientos\">\r\n          <div class=\"maintenance-main\">\r\n            <div class=\"maintenance-title\">\r\n              <strong>{{ m.tipo | t }}</strong>\r\n              <mat-chip class=\"estado-chip\" *ngIf=\"mantenimientoEstado(m)\" [class.vencido]=\"mantenimientoEstado(m) === 'vencido'\" [class.proximo]=\"mantenimientoEstado(m) === 'proximo'\" [class.ok]=\"mantenimientoEstado(m) === 'ok'\">\r\n                {{ (mantenimientoEstado(m) === 'vencido' ? 'Vencido' : mantenimientoEstado(m) === 'proximo' ? 'Pr\u00F3ximo' : 'Al d\u00EDa') | t }}\r\n              </mat-chip>\r\n            </div>\r\n            <div class=\"maintenance-details\">\r\n              <span>{{ 'Cambio:' | t }} {{ formatDate(m.fecha) }} \u00B7 {{ m.kilometraje | number }} km</span>\r\n              <span *ngIf=\"m.proximoCambioKm != null || m.proximoCambioFecha\">\r\n                \u2192 {{ 'Pr\u00F3ximo:' | t }}\r\n                <span *ngIf=\"m.proximoCambioKm != null\">{{ m.proximoCambioKm | number }} km</span>\r\n                <span *ngIf=\"m.proximoCambioKm != null && m.proximoCambioFecha\"> / </span>\r\n                <span *ngIf=\"m.proximoCambioFecha\">{{ formatDate(m.proximoCambioFecha) }}</span>\r\n              </span>\r\n            </div>\r\n            <div class=\"maintenance-next\" *ngIf=\"mantenimientoDetalle(m)\">{{ mantenimientoDetalle(m) }}</div>\r\n            <div class=\"maintenance-notes\" *ngIf=\"m.notas\">{{ m.notas }}</div>\r\n          </div>\r\n          <div class=\"maintenance-actions\">\r\n            <button mat-icon-button color=\"primary\" (click)=\"openMaintenanceDialog(m)\">\r\n              <mat-icon>edit</mat-icon>\r\n            </button>\r\n            <button mat-icon-button color=\"warn\" (click)=\"deleteMaintenance(m)\">\r\n              <mat-icon>delete</mat-icon>\r\n            </button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </mat-card-content>\r\n  </mat-card>\r\n\r\n  <mat-card class=\"diagnoses-card\">\r\n    <mat-card-header>\r\n      <mat-card-title>\r\n        <mat-icon>description</mat-icon>\r\n        {{ 'Diagn\u00F3sticos' | t }}\r\n      </mat-card-title>\r\n      <span class=\"spacer\"></span>\r\n      <input type=\"file\" #diagnosisInput accept=\".pdf\" style=\"display: none\" (change)=\"onDiagnosisFileSelected($event)\">\r\n      <button mat-stroked-button color=\"primary\" (click)=\"diagnosisInput.click()\" [disabled]=\"isUploadingDiagnosis\">\r\n        <mat-icon>{{ isUploadingDiagnosis ? 'hourglass_empty' : 'upload_file' }}</mat-icon>\r\n        {{ (isUploadingDiagnosis ? 'Subiendo...' : 'Subir diagn\u00F3stico') | t }}\r\n      </button>\r\n    </mat-card-header>\r\n    <mat-card-content>\r\n      <div class=\"empty-maintenance\" *ngIf=\"diagnoses.length === 0\">\r\n        <mat-icon>biotech</mat-icon>\r\n        <p>{{ 'No hay archivos de diagn\u00F3stico para este veh\u00EDculo' | t }}</p>\r\n      </div>\r\n\r\n      <div class=\"diagnosis-list\" *ngIf=\"diagnoses.length > 0\">\r\n        <div class=\"diagnosis-item\" *ngFor=\"let d of diagnoses\">\r\n          <div class=\"diagnosis-main\">\r\n            <div class=\"diagnosis-title\">\r\n              <mat-icon>picture_as_pdf</mat-icon>\r\n              <strong>{{ d.titulo }}</strong>\r\n            </div>\r\n            <div class=\"diagnosis-details\">\r\n              <span>{{ formatDate(d.fecha) }}</span>\r\n              <span *ngIf=\"d.pdfFilename\"> \u00B7 {{ d.pdfFilename }}</span>\r\n            </div>\r\n            <div class=\"diagnosis-text\" *ngIf=\"d.textoOriginal && expandedDiagnoses.has(d.id!)\">\r\n              <p class=\"text-preview\">{{ d.textoOriginal }}</p>\r\n              <p class=\"text-preview translated\" *ngIf=\"d.textoTraducido\">{{ d.textoTraducido }}</p>\r\n            </div>\r\n          </div>\r\n          <div class=\"diagnosis-actions\">\r\n            <button mat-icon-button *ngIf=\"d.textoOriginal\" (click)=\"toggleDiagnosisText(d)\" [matTooltip]=\"'Texto extra\u00EDdo' | t\">\r\n              <mat-icon>{{ expandedDiagnoses.has(d.id!) ? 'expand_less' : 'subject' }}</mat-icon>\r\n            </button>\r\n            <button mat-icon-button color=\"primary\" (click)=\"viewDiagnosis(d)\" [matTooltip]=\"'Ver PDF' | t\">\r\n              <mat-icon>visibility</mat-icon>\r\n            </button>\r\n            <button mat-icon-button color=\"warn\" (click)=\"deleteDiagnosis(d)\">\r\n              <mat-icon>delete</mat-icon>\r\n            </button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </mat-card-content>\r\n  </mat-card>\r\n\r\n  <mat-card class=\"repairs-card\">\r\n    <mat-card-header>\r\n      <mat-card-title>\r\n        <mat-icon>build_circle</mat-icon>\r\n        {{ 'Reparaciones' | t }}\r\n      </mat-card-title>\r\n      <span class=\"spacer\"></span>\r\n      <button mat-stroked-button color=\"primary\" *ngIf=\"vehicle?.clienteId && reparacionesPendientes.length > 0\" (click)=\"generarFacturaReparaciones()\">\r\n        <mat-icon>receipt</mat-icon>\r\n        {{ 'Generar factura' | t }} ({{ reparacionesPendientes.length }} \u00B7 {{ totalReparacionesPendientes | money }})\r\n      </button>\r\n      <button mat-stroked-button color=\"primary\" (click)=\"openRepairDialog()\">\r\n        <mat-icon>add</mat-icon>\r\n        {{ 'A\u00F1adir reparaci\u00F3n' | t }}\r\n      </button>\r\n    </mat-card-header>\r\n    <mat-card-content>\r\n      <div class=\"empty-maintenance\" *ngIf=\"reparaciones.length === 0\">\r\n        <mat-icon>handyman</mat-icon>\r\n        <p>{{ 'No hay reparaciones registradas para este veh\u00EDculo' | t }}</p>\r\n      </div>\r\n\r\n      <div class=\"repair-list\" *ngIf=\"reparaciones.length > 0\">\r\n        <div class=\"repair-item\" *ngFor=\"let r of reparaciones\">\r\n          <div class=\"repair-main\">\r\n            <div class=\"repair-title\">\r\n              <strong>{{ r.descripcion }}</strong>\r\n              <mat-chip class=\"estado-chip\" *ngIf=\"r.facturaNumero\" [style.background]=\"'#e0e7ff'\" [style.color]=\"'#3730a3'\">\r\n                {{ 'Facturada' | t }}: {{ r.facturaNumero }}\r\n              </mat-chip>\r\n            </div>\r\n            <div class=\"repair-details\">\r\n              <span>{{ formatDate(r.fecha) }}</span>\r\n              <span class=\"repair-price\">{{ r.precio | money }}</span>\r\n            </div>\r\n            <div class=\"repair-notes\" *ngIf=\"r.notas\">{{ r.notas }}</div>\r\n          </div>\r\n          <div class=\"repair-actions\">\r\n            <button mat-icon-button color=\"primary\" (click)=\"openRepairDialog(r)\">\r\n              <mat-icon>edit</mat-icon>\r\n            </button>\r\n            <button mat-icon-button color=\"warn\" (click)=\"deleteRepair(r)\">\r\n              <mat-icon>delete</mat-icon>\r\n            </button>\r\n          </div>\r\n        </div>\r\n      </div>\r\n      <p class=\"repair-hint\" *ngIf=\"!vehicle?.clienteId\">{{ 'Asigna un propietario para poder facturar las reparaciones' | t }}</p>\r\n    </mat-card-content>\r\n  </mat-card>\r\n\r\n  <mat-card class=\"history-card\">\r\n    <mat-card-header>\r\n      <mat-card-title>\r\n        <mat-icon>history</mat-icon>\r\n        {{ 'Historial de Reparaciones' | t }}\r\n      </mat-card-title>\r\n    </mat-card-header>\r\n    <mat-card-content>\r\n      <div class=\"empty-history\" *ngIf=\"procedures.length === 0\">\r\n        <mat-icon>build_circle</mat-icon>\r\n        <p>{{ 'No hay reparaciones registradas para este veh\u00EDculo' | t }}</p>\r\n      </div>\r\n\r\n      <mat-accordion *ngIf=\"procedures.length > 0\">\r\n        <mat-expansion-panel *ngFor=\"let proc of procedures\" class=\"procedure-panel\">\r\n          <mat-expansion-panel-header>\r\n            <mat-panel-title>\r\n              <span class=\"order-number\">#{{ proc.order.numeroOrden }}</span>\r\n              <span class=\"order-date\">{{ formatDate(proc.order.fechaIngreso) }}</span>\r\n            </mat-panel-title>\r\n            <mat-panel-description>\r\n              <mat-chip [style.background]=\"getEstadoColor(proc.order.estado)\" class=\"estado-chip\">\r\n                {{ proc.order.estado | t }}\r\n              </mat-chip>\r\n              <span class=\"order-total\">{{ proc.total | money }}</span>\r\n            </mat-panel-description>\r\n          </mat-expansion-panel-header>\r\n\r\n          <div class=\"procedure-details\">\r\n            <div class=\"procedure-section\">\r\n              <h4>{{ 'Problema Reportado' | t }}</h4>\r\n              <p>{{ proc.order.descripcionProblema }}</p>\r\n            </div>\r\n\r\n            <div class=\"procedure-section\" *ngIf=\"proc.order.trabajoRealizado\">\r\n              <h4>{{ 'Trabajo Realizado' | t }}</h4>\r\n              <p>{{ proc.order.trabajoRealizado }}</p>\r\n            </div>\r\n\r\n            <div class=\"procedure-section\" *ngIf=\"proc.order.diagnostico\">\r\n              <h4>{{ 'Diagn\u00F3stico' | t }}</h4>\r\n              <p>{{ proc.order.diagnostico }}</p>\r\n            </div>\r\n\r\n            <div class=\"procedure-section\" *ngIf=\"proc.parts.length > 0\">\r\n              <h4>{{ 'Piezas Utilizadas' | t }}</h4>\r\n              <table class=\"parts-table\">\r\n                <thead>\r\n                  <tr>\r\n                    <th>{{ 'Pieza' | t }}</th>\r\n                    <th>{{ 'Cantidad' | t }}</th>\r\n                    <th>{{ 'Precio Unit.' | t }}</th>\r\n                    <th>{{ 'Subtotal' | t }}</th>\r\n                  </tr>\r\n                </thead>\r\n                <tbody>\r\n                  <tr *ngFor=\"let part of proc.parts\">\r\n                    <td>{{ part.nombre }}</td>\r\n                    <td>{{ part.cantidad }}</td>\r\n                    <td>{{ part.precioUnitario | money }}</td>\r\n                    <td>{{ part.subtotal | money }}</td>\r\n                  </tr>\r\n                </tbody>\r\n              </table>\r\n            </div>\r\n\r\n            <div class=\"procedure-section\" *ngIf=\"proc.labor.length > 0\">\r\n              <h4>{{ 'Mano de Obra' | t }}</h4>\r\n              <table class=\"parts-table\">\r\n                <thead>\r\n                  <tr>\r\n                    <th>{{ 'Descripci\u00F3n' | t }}</th>\r\n                    <th>{{ 'Horas' | t }}</th>\r\n                    <th>{{ 'Subtotal' | t }}</th>\r\n                  </tr>\r\n                </thead>\r\n                <tbody>\r\n                  <tr *ngFor=\"let l of proc.labor\">\r\n                    <td>{{ l.descripcion }}</td>\r\n                    <td>{{ l.horas }}</td>\r\n                    <td>{{ l.subtotal | money }}</td>\r\n                  </tr>\r\n                </tbody>\r\n              </table>\r\n            </div>\r\n\r\n            <div class=\"procedure-section\" *ngIf=\"proc.order.observaciones\">\r\n              <h4>{{ 'Observaciones' | t }}</h4>\r\n              <p>{{ proc.order.observaciones }}</p>\r\n            </div>\r\n\r\n            <div class=\"procedure-footer\">\r\n              <span class=\"total-label\">{{ 'Total' | t }}:</span>\r\n              <span class=\"total-value\">{{ proc.total | money }}</span>\r\n              <a mat-button [routerLink]=\"['/ordenes', proc.order.id]\" color=\"primary\">\r\n                {{ 'Ver Orden' | t }}\r\n              </a>\r\n            </div>\r\n          </div>\r\n        </mat-expansion-panel>\r\n      </mat-accordion>\r\n    </mat-card-content>\r\n  </mat-card>\r\n</div>\r\n\r\n<ng-template #loading>\r\n  <div class=\"loading-container\">\r\n    <mat-spinner></mat-spinner>\r\n  </div>\r\n</ng-template>\r\n", styles: [".vehicle-detail-container {\r\n  padding: 24px;\r\n  max-width: 1000px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.detail-header h1 {\r\n  flex: 1;\r\n  margin: 0;\r\n  font-size: 24px;\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n\r\n.vehicle-info-grid {\r\n  display: grid;\r\n  grid-template-columns: 2fr 1fr;\r\n  gap: 24px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .vehicle-info-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n.info-card mat-card-header {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.plate-badge {\r\n  display: inline-block;\r\n  padding: 4px 12px;\r\n  background: #eff6ff;\r\n  color: #1d4ed8;\r\n  border-radius: 6px;\r\n  font-weight: 600;\r\n  font-size: 14px;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.info-row {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f0f0f0;\r\n}\r\n\r\n.info-row:last-child {\r\n  border-bottom: none;\r\n}\r\n\r\n.info-row .label {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link {\r\n  color: #2563eb;\r\n  text-decoration: none;\r\n  font-weight: 500;\r\n}\r\n\r\n.owner-link:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.unassigned-owner {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.unassigned-owner mat-icon {\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n}\r\n\r\n.stats-card {\r\n  height: fit-content;\r\n}\r\n\r\n.stat-item {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 16px;\r\n  text-align: center;\r\n}\r\n\r\n.stat-value {\r\n  font-size: 28px;\r\n  font-weight: 700;\r\n  color: #2563eb;\r\n}\r\n\r\n.stat-label {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-size: 14px;\r\n}\r\n\r\n.maintenance-card {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.maintenance-card mat-card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.maintenance-card mat-card-header .spacer {\r\n  flex: 1;\r\n}\r\n\r\n.maintenance-card mat-card-header mat-icon {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.empty-maintenance {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 32px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-maintenance mat-icon {\r\n  font-size: 48px;\r\n  width: 48px;\r\n  height: 48px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.maintenance-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.maintenance-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.maintenance-main {\r\n  flex: 1;\r\n}\r\n\r\n.maintenance-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.maintenance-title mat-chip {\r\n  font-size: 11px;\r\n  min-height: 22px;\r\n}\r\n\r\n.maintenance-title mat-chip.vencido {\r\n  background: #fef2f2;\r\n  color: #b91c1c;\r\n}\r\n\r\n.maintenance-title mat-chip.proximo {\r\n  background: #fffbeb;\r\n  color: #b45309;\r\n}\r\n\r\n.maintenance-title mat-chip.ok {\r\n  background: #f0fdf4;\r\n  color: #15803d;\r\n}\r\n\r\n.maintenance-details {\r\n  font-size: 14px;\r\n  color: rgba(0, 0, 0, 0.7);\r\n}\r\n\r\n.maintenance-next {\r\n  font-size: 13px;\r\n  color: #2563eb;\r\n  margin-top: 4px;\r\n}\r\n\r\n.maintenance-notes {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n  font-style: italic;\r\n  margin-top: 4px;\r\n}\r\n\r\n.maintenance-actions {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.diagnoses-card {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.diagnoses-card mat-card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.diagnoses-card mat-card-header .spacer {\r\n  flex: 1;\r\n}\r\n\r\n.diagnoses-card mat-card-header mat-icon {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.diagnosis-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.diagnosis-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.diagnosis-main {\r\n  flex: 1;\r\n}\r\n\r\n.diagnosis-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-bottom: 4px;\r\n}\r\n\r\n.diagnosis-title mat-icon {\r\n  color: #b91c1c;\r\n  font-size: 20px;\r\n  width: 20px;\r\n  height: 20px;\r\n}\r\n\r\n.diagnosis-details {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n}\r\n\r\n.diagnosis-text {\r\n  margin-top: 10px;\r\n  padding: 10px 12px;\r\n  background: #fff;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 6px;\r\n  max-height: 300px;\r\n  overflow-y: auto;\r\n}\r\n\r\n.diagnosis-text .text-preview {\r\n  margin: 0;\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n\r\n.diagnosis-text .text-preview.translated {\r\n  margin-top: 8px;\r\n  padding-top: 8px;\r\n  border-top: 1px dashed #e5e7eb;\r\n  color: #1d4ed8;\r\n}\r\n\r\n.diagnosis-actions {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.repairs-card {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.repairs-card mat-card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 16px;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.repairs-card mat-card-header .spacer {\r\n  flex: 1;\r\n}\r\n\r\n.repairs-card mat-card-header mat-icon {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.repair-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.repair-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: #fafafa;\r\n}\r\n\r\n.repair-main {\r\n  flex: 1;\r\n}\r\n\r\n.repair-title {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 4px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.repair-title mat-chip {\r\n  font-size: 11px;\r\n  min-height: 22px;\r\n}\r\n\r\n.repair-details {\r\n  font-size: 14px;\r\n  color: rgba(0, 0, 0, 0.7);\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.repair-price {\r\n  font-weight: 600;\r\n  color: #2563eb;\r\n}\r\n\r\n.repair-notes {\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.55);\r\n  font-style: italic;\r\n  margin-top: 4px;\r\n}\r\n\r\n.repair-actions {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.repair-hint {\r\n  margin: 12px 0 0;\r\n  font-size: 13px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n  font-style: italic;\r\n}\r\n\r\n.history-card mat-card-header {\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.history-card mat-card-header mat-icon {\r\n  vertical-align: middle;\r\n  margin-right: 8px;\r\n}\r\n\r\n.empty-history {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  padding: 48px;\r\n  color: rgba(0, 0, 0, 0.5);\r\n}\r\n\r\n.empty-history mat-icon {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.procedure-panel {\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.procedure-panel mat-expansion-panel-header {\r\n  height: auto;\r\n  padding: 12px 16px;\r\n}\r\n\r\n.order-number {\r\n  font-weight: 600;\r\n  margin-right: 16px;\r\n}\r\n\r\n.order-date {\r\n  color: rgba(0, 0, 0, 0.6);\r\n  font-size: 13px;\r\n}\r\n\r\n.order-total {\r\n  font-weight: 600;\r\n  color: #2563eb;\r\n}\r\n\r\n.estado-chip {\r\n  color: white !important;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n}\r\n\r\n.procedure-details {\r\n  padding: 16px;\r\n}\r\n\r\n.procedure-section {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.procedure-section h4 {\r\n  margin: 0 0 8px 0;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: rgba(0, 0, 0, 0.7);\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.procedure-section p {\r\n  margin: 0;\r\n  line-height: 1.6;\r\n}\r\n\r\n.parts-table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  font-size: 14px;\r\n}\r\n\r\n.parts-table th {\r\n  text-align: left;\r\n  padding: 8px;\r\n  background: #f5f5f5;\r\n  font-weight: 600;\r\n  border-bottom: 2px solid #e0e0e0;\r\n}\r\n\r\n.parts-table td {\r\n  padding: 8px;\r\n  border-bottom: 1px solid #f0f0f0;\r\n}\r\n\r\n.parts-table tr:last-child td {\r\n  border-bottom: none;\r\n}\r\n\r\n.procedure-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 16px;\r\n  padding-top: 16px;\r\n  border-top: 2px solid #e0e0e0;\r\n  margin-top: 20px;\r\n}\r\n\r\n.total-label {\r\n  font-weight: 600;\r\n  color: rgba(0, 0, 0, 0.7);\r\n}\r\n\r\n.total-value {\r\n  font-size: 18px;\r\n  font-weight: 700;\r\n  color: #2563eb;\r\n}\r\n\r\n.loading-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 64px;\r\n}\r\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.VehicleService }, { type: i3.DiagnosisService }, { type: i4.PdfService }, { type: i5.BillingService }, { type: i6.SettingsService }, { type: i7.OrderService }, { type: i8.MatDialog }, { type: i9.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VehicleDetailComponent, { className: "VehicleDetailComponent", filePath: "app/features/vehiculos/components/vehicle-detail/vehicle-detail.component.ts", lineNumber: 53 }); })();
//# sourceMappingURL=vehicle-detail.component.js.map