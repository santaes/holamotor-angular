import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/order.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/card";
import * as i8 from "@angular/material/tabs";
import * as i9 from "@angular/material/progress-spinner";
import * as i10 from "@angular/material/table";
const _c0 = () => ["nombre", "cantidad", "precioUnitario", "subtotal"];
const _c1 = () => ["mecanicoNombre", "descripcion", "horas", "tarifaPorHora", "subtotal"];
const _c2 = () => ["monto", "metodo", "fecha", "referencia"];
function OrderDetailComponent_div_0_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 23);
    i0.ɵɵlistener("click", function OrderDetailComponent_div_0_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.approveOrder()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "check_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Aprobar"), " ");
} }
function OrderDetailComponent_div_0_div_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 20)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Diagn\u00F3stico"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order.diagnostico);
} }
function OrderDetailComponent_div_0_div_91_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 20)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Trabajo Realizado"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order.trabajoRealizado);
} }
function OrderDetailComponent_div_0_div_92_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 20)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Observaciones"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order.observaciones);
} }
function OrderDetailComponent_div_0_mat_card_96_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Parte"));
} }
function OrderDetailComponent_div_0_mat_card_96_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const part_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(part_r4.nombre);
} }
function OrderDetailComponent_div_0_mat_card_96_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cantidad"));
} }
function OrderDetailComponent_div_0_mat_card_96_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const part_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(part_r5.cantidad);
} }
function OrderDetailComponent_div_0_mat_card_96_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Precio Unitario"));
} }
function OrderDetailComponent_div_0_mat_card_96_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const part_r6 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, part_r6.precioUnitario || 0));
} }
function OrderDetailComponent_div_0_mat_card_96_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Subtotal"));
} }
function OrderDetailComponent_div_0_mat_card_96_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const part_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, part_r7.subtotal || 0));
} }
function OrderDetailComponent_div_0_mat_card_96_tr_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 35);
} }
function OrderDetailComponent_div_0_mat_card_96_tr_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 36);
} }
function OrderDetailComponent_div_0_mat_card_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 24);
    i0.ɵɵelementContainerStart(2, 25);
    i0.ɵɵtemplate(3, OrderDetailComponent_div_0_mat_card_96_th_3_Template, 3, 3, "th", 26)(4, OrderDetailComponent_div_0_mat_card_96_td_4_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 28);
    i0.ɵɵtemplate(6, OrderDetailComponent_div_0_mat_card_96_th_6_Template, 3, 3, "th", 26)(7, OrderDetailComponent_div_0_mat_card_96_td_7_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 29);
    i0.ɵɵtemplate(9, OrderDetailComponent_div_0_mat_card_96_th_9_Template, 3, 3, "th", 26)(10, OrderDetailComponent_div_0_mat_card_96_td_10_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 30);
    i0.ɵɵtemplate(12, OrderDetailComponent_div_0_mat_card_96_th_12_Template, 3, 3, "th", 26)(13, OrderDetailComponent_div_0_mat_card_96_td_13_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(14, OrderDetailComponent_div_0_mat_card_96_tr_14_Template, 1, 0, "tr", 31)(15, OrderDetailComponent_div_0_mat_card_96_tr_15_Template, 1, 0, "tr", 32);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.order.partesUsadas);
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c0));
} }
function OrderDetailComponent_div_0_ng_template_97_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37)(1, "mat-icon");
    i0.ɵɵtext(2, "inventory_2");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay partes registradas"));
} }
function OrderDetailComponent_div_0_mat_card_102_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Mec\u00E1nico"));
} }
function OrderDetailComponent_div_0_mat_card_102_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const labor_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(labor_r8.mecanicoNombre);
} }
function OrderDetailComponent_div_0_mat_card_102_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Descripci\u00F3n"));
} }
function OrderDetailComponent_div_0_mat_card_102_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const labor_r9 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(labor_r9.descripcion);
} }
function OrderDetailComponent_div_0_mat_card_102_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Horas"));
} }
function OrderDetailComponent_div_0_mat_card_102_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const labor_r10 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(labor_r10.horas);
} }
function OrderDetailComponent_div_0_mat_card_102_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Tarifa/Hora"));
} }
function OrderDetailComponent_div_0_mat_card_102_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const labor_r11 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, labor_r11.tarifaPorHora || 0));
} }
function OrderDetailComponent_div_0_mat_card_102_th_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Subtotal"));
} }
function OrderDetailComponent_div_0_mat_card_102_td_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const labor_r12 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, labor_r12.subtotal || 0));
} }
function OrderDetailComponent_div_0_mat_card_102_tr_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 35);
} }
function OrderDetailComponent_div_0_mat_card_102_tr_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 36);
} }
function OrderDetailComponent_div_0_mat_card_102_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 38);
    i0.ɵɵelementContainerStart(2, 39);
    i0.ɵɵtemplate(3, OrderDetailComponent_div_0_mat_card_102_th_3_Template, 3, 3, "th", 26)(4, OrderDetailComponent_div_0_mat_card_102_td_4_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 40);
    i0.ɵɵtemplate(6, OrderDetailComponent_div_0_mat_card_102_th_6_Template, 3, 3, "th", 26)(7, OrderDetailComponent_div_0_mat_card_102_td_7_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 41);
    i0.ɵɵtemplate(9, OrderDetailComponent_div_0_mat_card_102_th_9_Template, 3, 3, "th", 26)(10, OrderDetailComponent_div_0_mat_card_102_td_10_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 42);
    i0.ɵɵtemplate(12, OrderDetailComponent_div_0_mat_card_102_th_12_Template, 3, 3, "th", 26)(13, OrderDetailComponent_div_0_mat_card_102_td_13_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(14, 30);
    i0.ɵɵtemplate(15, OrderDetailComponent_div_0_mat_card_102_th_15_Template, 3, 3, "th", 26)(16, OrderDetailComponent_div_0_mat_card_102_td_16_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(17, OrderDetailComponent_div_0_mat_card_102_tr_17_Template, 1, 0, "tr", 31)(18, OrderDetailComponent_div_0_mat_card_102_tr_18_Template, 1, 0, "tr", 32);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.order.labor);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c1));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c1));
} }
function OrderDetailComponent_div_0_ng_template_103_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37)(1, "mat-icon");
    i0.ɵɵtext(2, "engineering");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay labor registrada"));
} }
function OrderDetailComponent_div_0_mat_card_108_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Monto"));
} }
function OrderDetailComponent_div_0_mat_card_108_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r13 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, payment_r13.monto || 0));
} }
function OrderDetailComponent_div_0_mat_card_108_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00E9todo"));
} }
function OrderDetailComponent_div_0_mat_card_108_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r14 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, payment_r14.metodo));
} }
function OrderDetailComponent_div_0_mat_card_108_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha"));
} }
function OrderDetailComponent_div_0_mat_card_108_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r15 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, payment_r15.fecha, "dd/MM/yyyy HH:mm"));
} }
function OrderDetailComponent_div_0_mat_card_108_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 33);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Referencia"));
} }
function OrderDetailComponent_div_0_mat_card_108_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 34);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r16 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(payment_r16.referencia || "-");
} }
function OrderDetailComponent_div_0_mat_card_108_tr_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 35);
} }
function OrderDetailComponent_div_0_mat_card_108_tr_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 36);
} }
function OrderDetailComponent_div_0_mat_card_108_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 43);
    i0.ɵɵelementContainerStart(2, 44);
    i0.ɵɵtemplate(3, OrderDetailComponent_div_0_mat_card_108_th_3_Template, 3, 3, "th", 26)(4, OrderDetailComponent_div_0_mat_card_108_td_4_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 45);
    i0.ɵɵtemplate(6, OrderDetailComponent_div_0_mat_card_108_th_6_Template, 3, 3, "th", 26)(7, OrderDetailComponent_div_0_mat_card_108_td_7_Template, 3, 3, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 46);
    i0.ɵɵtemplate(9, OrderDetailComponent_div_0_mat_card_108_th_9_Template, 3, 3, "th", 26)(10, OrderDetailComponent_div_0_mat_card_108_td_10_Template, 3, 4, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 47);
    i0.ɵɵtemplate(12, OrderDetailComponent_div_0_mat_card_108_th_12_Template, 3, 3, "th", 26)(13, OrderDetailComponent_div_0_mat_card_108_td_13_Template, 2, 1, "td", 27);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(14, OrderDetailComponent_div_0_mat_card_108_tr_14_Template, 1, 0, "tr", 31)(15, OrderDetailComponent_div_0_mat_card_108_tr_15_Template, 1, 0, "tr", 32);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.order.pagos);
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c2));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c2));
} }
function OrderDetailComponent_div_0_ng_template_109_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 37)(1, "mat-icon");
    i0.ɵɵtext(2, "payments");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay pagos registrados"));
} }
function OrderDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 5)(1, "div", 6)(2, "div", 7)(3, "button", 8);
    i0.ɵɵlistener("click", function OrderDetailComponent_div_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.router.navigate(["/ordenes"])); });
    i0.ɵɵelementStart(4, "mat-icon");
    i0.ɵɵtext(5, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h1");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 9);
    i0.ɵɵtemplate(10, OrderDetailComponent_div_0_button_10_Template, 5, 3, "button", 10);
    i0.ɵɵelementStart(11, "button", 11);
    i0.ɵɵlistener("click", function OrderDetailComponent_div_0_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editOrder()); });
    i0.ɵɵelementStart(12, "mat-icon");
    i0.ɵɵtext(13, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 12)(17, "mat-card", 13)(18, "mat-card-header")(19, "mat-card-title");
    i0.ɵɵtext(20);
    i0.ɵɵpipe(21, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "mat-card-content")(23, "div", 14)(24, "div", 15)(25, "label");
    i0.ɵɵtext(26);
    i0.ɵɵpipe(27, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "span");
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "div", 15)(31, "label");
    i0.ɵɵtext(32);
    i0.ɵɵpipe(33, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "span");
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "div", 15)(37, "label");
    i0.ɵɵtext(38);
    i0.ɵɵpipe(39, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "span");
    i0.ɵɵtext(41);
    i0.ɵɵpipe(42, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "div", 15)(44, "label");
    i0.ɵɵtext(45);
    i0.ɵɵpipe(46, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "span");
    i0.ɵɵtext(48);
    i0.ɵɵpipe(49, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(50, "div", 15)(51, "label");
    i0.ɵɵtext(52);
    i0.ɵɵpipe(53, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "span", 16);
    i0.ɵɵtext(55);
    i0.ɵɵpipe(56, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(57, "div", 15)(58, "label");
    i0.ɵɵtext(59);
    i0.ɵɵpipe(60, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "span", 16);
    i0.ɵɵtext(62);
    i0.ɵɵpipe(63, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(64, "div", 15)(65, "label");
    i0.ɵɵtext(66);
    i0.ɵɵpipe(67, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "span");
    i0.ɵɵtext(69);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(70, "div", 15)(71, "label");
    i0.ɵɵtext(72);
    i0.ɵɵpipe(73, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "span", 16);
    i0.ɵɵtext(75);
    i0.ɵɵpipe(76, "t");
    i0.ɵɵpipe(77, "t");
    i0.ɵɵelementEnd()()()()()();
    i0.ɵɵelementStart(78, "mat-tab-group", 17);
    i0.ɵɵtwoWayListener("selectedIndexChange", function OrderDetailComponent_div_0_Template_mat_tab_group_selectedIndexChange_78_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selectedTab, $event) || (ctx_r1.selectedTab = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(79, "mat-tab", 18);
    i0.ɵɵpipe(80, "t");
    i0.ɵɵelementStart(81, "div", 19)(82, "mat-card")(83, "mat-card-content")(84, "div", 20)(85, "h3");
    i0.ɵɵtext(86);
    i0.ɵɵpipe(87, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(88, "p");
    i0.ɵɵtext(89);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(90, OrderDetailComponent_div_0_div_90_Template, 6, 4, "div", 21)(91, OrderDetailComponent_div_0_div_91_Template, 6, 4, "div", 21)(92, OrderDetailComponent_div_0_div_92_Template, 6, 4, "div", 21);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(93, "mat-tab", 18);
    i0.ɵɵpipe(94, "t");
    i0.ɵɵelementStart(95, "div", 19);
    i0.ɵɵtemplate(96, OrderDetailComponent_div_0_mat_card_96_Template, 16, 5, "mat-card", 22)(97, OrderDetailComponent_div_0_ng_template_97_Template, 6, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(99, "mat-tab", 18);
    i0.ɵɵpipe(100, "t");
    i0.ɵɵelementStart(101, "div", 19);
    i0.ɵɵtemplate(102, OrderDetailComponent_div_0_mat_card_102_Template, 19, 5, "mat-card", 22)(103, OrderDetailComponent_div_0_ng_template_103_Template, 6, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(105, "mat-tab", 18);
    i0.ɵɵpipe(106, "t");
    i0.ɵɵelementStart(107, "div", 19);
    i0.ɵɵtemplate(108, OrderDetailComponent_div_0_mat_card_108_Template, 16, 5, "mat-card", 22)(109, OrderDetailComponent_div_0_ng_template_109_Template, 6, 3, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const noParts_r17 = i0.ɵɵreference(98);
    const noLabor_r18 = i0.ɵɵreference(104);
    const noPayments_r19 = i0.ɵɵreference(110);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(8, 43, "Orden #"), "", ctx_r1.order == null ? null : ctx_r1.order.numeroOrden);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", !(ctx_r1.order == null ? null : ctx_r1.order.aprobadoPorCliente));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 45, "Editar"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 47, "Informaci\u00F3n de la Orden"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 49, "Cliente:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order == null ? null : ctx_r1.order.clienteNombre);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(33, 51, "Veh\u00EDculo:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order == null ? null : ctx_r1.order.vehiculoInfo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(39, 53, "Fecha Ingreso:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(42, 55, ctx_r1.order == null ? null : ctx_r1.order.fechaIngreso, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(46, 58, "Fecha Estimada Salida:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind3(49, 60, ctx_r1.order == null ? null : ctx_r1.order.fechaEstimadaSalida, "dd/MM/yyyy HH:mm", "-"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(53, 64, "Estado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getEstadoColor((ctx_r1.order == null ? null : ctx_r1.order.estado) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(56, 66, ctx_r1.order == null ? null : ctx_r1.order.estado));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(60, 68, "Prioridad:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getPrioridadColor((ctx_r1.order == null ? null : ctx_r1.order.prioridad) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(63, 70, ctx_r1.order == null ? null : ctx_r1.order.prioridad));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(67, 72, "Mec\u00E1nico Asignado:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate((ctx_r1.order == null ? null : ctx_r1.order.mecanicoNombre) || "No asignado");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(73, 74, "Aprobado por Cliente:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", (ctx_r1.order == null ? null : ctx_r1.order.aprobadoPorCliente) ? "#16a34a" : "#64748b");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate((ctx_r1.order == null ? null : ctx_r1.order.aprobadoPorCliente) ? i0.ɵɵpipeBind1(76, 76, "S\u00ED") : i0.ɵɵpipeBind1(77, 78, "No"));
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("selectedIndex", ctx_r1.selectedTab);
    i0.ɵɵadvance();
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(80, 80, "Detalles del Problema"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(87, 82, "Descripci\u00F3n del Problema"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.order == null ? null : ctx_r1.order.descripcionProblema);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.order == null ? null : ctx_r1.order.diagnostico);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.order == null ? null : ctx_r1.order.trabajoRealizado);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.order == null ? null : ctx_r1.order.observaciones);
    i0.ɵɵadvance();
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(94, 84, "Partes Usadas"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.order == null ? null : ctx_r1.order.partesUsadas) && ctx_r1.order.partesUsadas.length > 0)("ngIfElse", noParts_r17);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(100, 86, "Labor"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.order == null ? null : ctx_r1.order.labor) && ctx_r1.order.labor.length > 0)("ngIfElse", noLabor_r18);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(106, 88, "Pagos"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.order == null ? null : ctx_r1.order.pagos) && ctx_r1.order.pagos.length > 0)("ngIfElse", noPayments_r19);
} }
function OrderDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 48);
    i0.ɵɵelement(1, "mat-spinner", 49);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando informaci\u00F3n de la orden..."));
} }
export class OrderDetailComponent {
    route;
    router;
    orderService;
    snackBar;
    order = null;
    isLoading = true;
    selectedTab = 0;
    constructor(route, router, orderService, snackBar) {
        this.route = route;
        this.router = router;
        this.orderService = orderService;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadOrder(+id);
        }
    }
    loadOrder(id) {
        this.isLoading = true;
        this.orderService.getOrderById(id).subscribe({
            next: (order) => {
                this.order = order;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading order:', error);
                this.snackBar.open(t('Error al cargar orden'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    editOrder() {
        if (this.order?.id) {
            this.router.navigate(['/ordenes', this.order.id, 'edit']);
        }
    }
    approveOrder() {
        if (this.order?.id) {
            this.orderService.approveOrder(this.order.id).subscribe({
                next: () => {
                    this.snackBar.open(t('Orden aprobada'), t('Cerrar'), { duration: 3000 });
                    this.loadOrder(this.order.id);
                },
                error: (error) => {
                    console.error('Error approving order:', error);
                    this.snackBar.open(t('Error al aprobar orden'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    getEstadoColor(estado) {
        switch (estado) {
            case 'Pendiente': return '#ff9800';
            case 'En Progreso': return '#2196f3';
            case 'Esperando Partes': return '#9c27b0';
            case 'Listo': return '#4caf50';
            case 'Entregado': return '#009688';
            case 'Cancelado': return '#f44336';
            default: return '#999';
        }
    }
    getPrioridadColor(prioridad) {
        switch (prioridad) {
            case 'Baja': return '#4caf50';
            case 'Media': return '#ff9800';
            case 'Alta': return '#f44336';
            case 'Urgente': return '#d32f2f';
            default: return '#999';
        }
    }
    static ɵfac = function OrderDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrderDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.OrderService), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrderDetailComponent, selectors: [["app-order-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["noParts", ""], ["noLabor", ""], ["noPayments", ""], ["class", "order-detail-container", 4, "ngIf", "ngIfElse"], [1, "order-detail-container"], [1, "header-section"], [1, "header-content"], ["mat-button", "", 3, "click"], [1, "header-actions"], ["mat-raised-button", "", "color", "accent", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "order-info-section"], [1, "info-card"], [1, "info-grid"], [1, "info-item"], [1, "badge"], [1, "tabs-section", 3, "selectedIndexChange", "selectedIndex"], [3, "label"], [1, "tab-content"], [1, "detail-section"], ["class", "detail-section", 4, "ngIf"], [4, "ngIf", "ngIfElse"], ["mat-raised-button", "", "color", "accent", 3, "click"], ["mat-table", "", 1, "parts-table", 3, "dataSource"], ["matColumnDef", "nombre"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "cantidad"], ["matColumnDef", "precioUnitario"], ["matColumnDef", "subtotal"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], ["mat-table", "", 1, "labor-table", 3, "dataSource"], ["matColumnDef", "mecanicoNombre"], ["matColumnDef", "descripcion"], ["matColumnDef", "horas"], ["matColumnDef", "tarifaPorHora"], ["mat-table", "", 1, "payments-table", 3, "dataSource"], ["matColumnDef", "monto"], ["matColumnDef", "metodo"], ["matColumnDef", "fecha"], ["matColumnDef", "referencia"], [1, "loading-container"], ["diameter", "50"]], template: function OrderDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, OrderDetailComponent_div_0_Template, 111, 90, "div", 4)(1, OrderDetailComponent_ng_template_1_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r20 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r20);
        } }, dependencies: [CommonModule, i4.NgIf, RouterModule,
            MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatCardModule, i7.MatCard, i7.MatCardContent, i7.MatCardHeader, i7.MatCardTitle, MatTabsModule, i8.MatTab, i8.MatTabGroup, MatChipsModule,
            MatProgressSpinnerModule, i9.MatProgressSpinner, MatTableModule, i10.MatTable, i10.MatHeaderCellDef, i10.MatHeaderRowDef, i10.MatColumnDef, i10.MatCellDef, i10.MatRowDef, i10.MatHeaderCell, i10.MatCell, i10.MatHeaderRow, i10.MatRow, i4.DatePipe, TranslatePipe,
            MoneyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrderDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-order-detail', standalone: true, imports: [CommonModule,
                    RouterModule,
                    MatButtonModule,
                    MatIconModule,
                    MatCardModule,
                    MatTabsModule,
                    MatChipsModule,
                    TranslatePipe,
                    MoneyPipe,
                    MatProgressSpinnerModule,
                    MatTableModule], template: "<div class=\"order-detail-container\" *ngIf=\"!isLoading; else loading\">\n  <div class=\"header-section\">\n    <div class=\"header-content\">\n      <button mat-button (click)=\"router.navigate(['/ordenes'])\">\n        <mat-icon>arrow_back</mat-icon>\n      </button>\n      <h1>{{ 'Orden #' | t }}{{ order?.numeroOrden }}</h1>\n    </div>\n    <div class=\"header-actions\">\n      <button mat-raised-button color=\"accent\" (click)=\"approveOrder()\" *ngIf=\"!order?.aprobadoPorCliente\">\n        <mat-icon>check_circle</mat-icon>\n        {{ 'Aprobar' | t }}\n      </button>\n      <button mat-raised-button color=\"primary\" (click)=\"editOrder()\">\n        <mat-icon>edit</mat-icon>\n        {{ 'Editar' | t }}\n      </button>\n    </div>\n  </div>\n\n  <div class=\"order-info-section\">\n    <mat-card class=\"info-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Informaci\u00F3n de la Orden' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"info-grid\">\n          <div class=\"info-item\">\n            <label>{{ 'Cliente:' | t }}</label>\n            <span>{{ order?.clienteNombre }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Veh\u00EDculo:' | t }}</label>\n            <span>{{ order?.vehiculoInfo }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Fecha Ingreso:' | t }}</label>\n            <span>{{ order?.fechaIngreso | date:'dd/MM/yyyy HH:mm' }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Fecha Estimada Salida:' | t }}</label>\n            <span>{{ order?.fechaEstimadaSalida | date:'dd/MM/yyyy HH:mm' : '-' }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Estado:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(order?.estado || '')\">{{ order?.estado | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Prioridad:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"getPrioridadColor(order?.prioridad || '')\">{{ order?.prioridad | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Mec\u00E1nico Asignado:' | t }}</label>\n            <span>{{ order?.mecanicoNombre || 'No asignado' }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Aprobado por Cliente:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"order?.aprobadoPorCliente ? '#16a34a' : '#64748b'\">{{ order?.aprobadoPorCliente ? ('S\u00ED' | t) : ('No' | t) }}</span>\n          </div>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <mat-tab-group [(selectedIndex)]=\"selectedTab\" class=\"tabs-section\">\n    <mat-tab [label]=\"'Detalles del Problema' | t\">\n      <div class=\"tab-content\">\n        <mat-card>\n          <mat-card-content>\n            <div class=\"detail-section\">\n              <h3>{{ 'Descripci\u00F3n del Problema' | t }}</h3>\n              <p>{{ order?.descripcionProblema }}</p>\n            </div>\n            <div class=\"detail-section\" *ngIf=\"order?.diagnostico\">\n              <h3>{{ 'Diagn\u00F3stico' | t }}</h3>\n              <p>{{ order.diagnostico }}</p>\n            </div>\n            <div class=\"detail-section\" *ngIf=\"order?.trabajoRealizado\">\n              <h3>{{ 'Trabajo Realizado' | t }}</h3>\n              <p>{{ order.trabajoRealizado }}</p>\n            </div>\n            <div class=\"detail-section\" *ngIf=\"order?.observaciones\">\n              <h3>{{ 'Observaciones' | t }}</h3>\n              <p>{{ order.observaciones }}</p>\n            </div>\n          </mat-card-content>\n        </mat-card>\n      </div>\n    </mat-tab>\n\n    <mat-tab [label]=\"'Partes Usadas' | t\">\n      <div class=\"tab-content\">\n        <mat-card *ngIf=\"order?.partesUsadas && order.partesUsadas.length > 0; else noParts\">\n          <table mat-table [dataSource]=\"order.partesUsadas\" class=\"parts-table\">\n            <ng-container matColumnDef=\"nombre\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Parte' | t }}</th>\n              <td mat-cell *matCellDef=\"let part\">{{ part.nombre }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"cantidad\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Cantidad' | t }}</th>\n              <td mat-cell *matCellDef=\"let part\">{{ part.cantidad }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"precioUnitario\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Precio Unitario' | t }}</th>\n              <td mat-cell *matCellDef=\"let part\">{{ (part.precioUnitario || 0) | money }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"subtotal\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Subtotal' | t }}</th>\n              <td mat-cell *matCellDef=\"let part\">{{ (part.subtotal || 0) | money }}</td>\n            </ng-container>\n\n            <tr mat-header-row *matHeaderRowDef=\"['nombre', 'cantidad', 'precioUnitario', 'subtotal']\"></tr>\n            <tr mat-row *matRowDef=\"let row; columns: ['nombre', 'cantidad', 'precioUnitario', 'subtotal']\"></tr>\n          </table>\n        </mat-card>\n        <ng-template #noParts>\n          <div class=\"no-data\">\n            <mat-icon>inventory_2</mat-icon>\n            <p>{{ 'No hay partes registradas' | t }}</p>\n          </div>\n        </ng-template>\n      </div>\n    </mat-tab>\n\n    <mat-tab [label]=\"'Labor' | t\">\n      <div class=\"tab-content\">\n        <mat-card *ngIf=\"order?.labor && order.labor.length > 0; else noLabor\">\n          <table mat-table [dataSource]=\"order.labor\" class=\"labor-table\">\n            <ng-container matColumnDef=\"mecanicoNombre\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Mec\u00E1nico' | t }}</th>\n              <td mat-cell *matCellDef=\"let labor\">{{ labor.mecanicoNombre }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"descripcion\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Descripci\u00F3n' | t }}</th>\n              <td mat-cell *matCellDef=\"let labor\">{{ labor.descripcion }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"horas\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Horas' | t }}</th>\n              <td mat-cell *matCellDef=\"let labor\">{{ labor.horas }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"tarifaPorHora\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Tarifa/Hora' | t }}</th>\n              <td mat-cell *matCellDef=\"let labor\">{{ (labor.tarifaPorHora || 0) | money }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"subtotal\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Subtotal' | t }}</th>\n              <td mat-cell *matCellDef=\"let labor\">{{ (labor.subtotal || 0) | money }}</td>\n            </ng-container>\n\n            <tr mat-header-row *matHeaderRowDef=\"['mecanicoNombre', 'descripcion', 'horas', 'tarifaPorHora', 'subtotal']\"></tr>\n            <tr mat-row *matRowDef=\"let row; columns: ['mecanicoNombre', 'descripcion', 'horas', 'tarifaPorHora', 'subtotal']\"></tr>\n          </table>\n        </mat-card>\n        <ng-template #noLabor>\n          <div class=\"no-data\">\n            <mat-icon>engineering</mat-icon>\n            <p>{{ 'No hay labor registrada' | t }}</p>\n          </div>\n        </ng-template>\n      </div>\n    </mat-tab>\n\n    <mat-tab [label]=\"'Pagos' | t\">\n      <div class=\"tab-content\">\n        <mat-card *ngIf=\"order?.pagos && order.pagos.length > 0; else noPayments\">\n          <table mat-table [dataSource]=\"order.pagos\" class=\"payments-table\">\n            <ng-container matColumnDef=\"monto\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Monto' | t }}</th>\n              <td mat-cell *matCellDef=\"let payment\">{{ (payment.monto || 0) | money }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"metodo\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'M\u00E9todo' | t }}</th>\n              <td mat-cell *matCellDef=\"let payment\">{{ payment.metodo | t }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"fecha\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Fecha' | t }}</th>\n              <td mat-cell *matCellDef=\"let payment\">{{ payment.fecha | date:'dd/MM/yyyy HH:mm' }}</td>\n            </ng-container>\n\n            <ng-container matColumnDef=\"referencia\">\n              <th mat-header-cell *matHeaderCellDef>{{ 'Referencia' | t }}</th>\n              <td mat-cell *matCellDef=\"let payment\">{{ payment.referencia || '-' }}</td>\n            </ng-container>\n\n            <tr mat-header-row *matHeaderRowDef=\"['monto', 'metodo', 'fecha', 'referencia']\"></tr>\n            <tr mat-row *matRowDef=\"let row; columns: ['monto', 'metodo', 'fecha', 'referencia']\"></tr>\n          </table>\n        </mat-card>\n        <ng-template #noPayments>\n          <div class=\"no-data\">\n            <mat-icon>payments</mat-icon>\n            <p>{{ 'No hay pagos registrados' | t }}</p>\n          </div>\n        </ng-template>\n      </div>\n    </mat-tab>\n  </mat-tab-group>\n</div>\n\n<ng-template #loading>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"50\"></mat-spinner>\n    <p>{{ 'Cargando informaci\u00F3n de la orden...' | t }}</p>\n  </div>\n</ng-template>\n" }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.OrderService }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrderDetailComponent, { className: "OrderDetailComponent", filePath: "app/features/orden-reparacion/components/order-detail/order-detail.component.ts", lineNumber: 35 }); })();
//# sourceMappingURL=order-detail.component.js.map