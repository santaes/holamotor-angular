import { Component } from '@angular/core';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { InvoiceItemDialogComponent } from '../invoice-item-dialog/invoice-item-dialog.component';
import { InvoicePaymentDialogComponent } from '../invoice-payment-dialog/invoice-payment-dialog.component';
import { InvoiceInfoDialogComponent } from '../invoice-info-dialog/invoice-info-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/billing.service";
import * as i3 from "../../services/excel-parser.service";
import * as i4 from "../../../../core/services/settings.service";
import * as i5 from "@angular/material/dialog";
import * as i6 from "@angular/material/snack-bar";
import * as i7 from "@angular/common";
import * as i8 from "@angular/material/card";
import * as i9 from "@angular/material/icon";
import * as i10 from "@angular/material/tabs";
import * as i11 from "@angular/material/progress-spinner";
import * as i12 from "@angular/material/table";
import * as i13 from "@angular/material/button";
const _c0 = () => ["descripcion", "cantidad", "precioUnitario", "subtotal", "acciones"];
const _c1 = () => ["monto", "metodo", "fecha", "referencia", "acciones"];
function InvoiceDetailComponent_div_0_div_25_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("NIF/DNI: ", ctx_r1.invoice.clienteNif);
} }
function InvoiceDetailComponent_div_0_div_25_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.invoice.clienteDireccion);
} }
function InvoiceDetailComponent_div_0_div_25_p_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3(" ", ctx_r1.invoice.clienteCodigoPostal, "", ctx_r1.invoice.clienteCodigoPostal && ctx_r1.invoice.clienteCiudad ? ", " : "", "", ctx_r1.invoice.clienteCiudad, " ");
} }
function InvoiceDetailComponent_div_0_div_25_p_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Tel: ", ctx_r1.invoice.clienteTelefono);
} }
function InvoiceDetailComponent_div_0_div_25_p_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.invoice.clienteEmail);
} }
function InvoiceDetailComponent_div_0_div_25_p_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("ID: ", ctx_r1.invoice.clienteId);
} }
function InvoiceDetailComponent_div_0_div_25_tr_56_Template(rf, ctx) { if (rf & 1) {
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
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.descripcion);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.cantidad);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 4, item_r3.precioUnitario));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 6, item_r3.subtotal));
} }
function InvoiceDetailComponent_div_0_div_25_div_69_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 49)(1, "span");
    i0.ɵɵtext(2, "Impuestos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, ctx_r1.invoice.impuestos));
} }
function InvoiceDetailComponent_div_0_div_25_div_70_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 49)(1, "span");
    i0.ɵɵtext(2, "Descuento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("-", i0.ɵɵpipeBind1(5, 1, ctx_r1.invoice.descuento));
} }
function InvoiceDetailComponent_div_0_div_25_div_78_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 49)(1, "span");
    i0.ɵɵtext(2, "Total pagado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, ctx_r1.totalPagado));
} }
function InvoiceDetailComponent_div_0_div_25_div_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 56)(1, "span");
    i0.ɵɵtext(2, "Pendiente de pago");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "money");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 1, ctx_r1.pendiente));
} }
function InvoiceDetailComponent_div_0_div_25_p_88_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2, "N\u00FAmero de cuenta:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3, " [Tu n\u00FAmero de cuenta]");
    i0.ɵɵelementEnd();
} }
function InvoiceDetailComponent_div_0_div_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 32)(1, "div", 33)(2, "div", 34);
    i0.ɵɵelement(3, "img", 35);
    i0.ɵɵelementStart(4, "div", 36)(5, "h3");
    i0.ɵɵtext(6, "HOLAMOTOR S.L.U.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, "CIF B05727524");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10, "C/Barranquet 3 bj 2, Villajoyosa, 03570");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p");
    i0.ɵɵtext(12, "Tel: 865741988");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "div", 37)(14, "h1");
    i0.ɵɵtext(15, "FACTURA");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 38)(17, "div", 39)(18, "h3");
    i0.ɵɵtext(19, "FACTURAR A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "p")(21, "strong");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(23, InvoiceDetailComponent_div_0_div_25_p_23_Template, 2, 1, "p", 40)(24, InvoiceDetailComponent_div_0_div_25_p_24_Template, 2, 1, "p", 40)(25, InvoiceDetailComponent_div_0_div_25_p_25_Template, 2, 3, "p", 40)(26, InvoiceDetailComponent_div_0_div_25_p_26_Template, 2, 1, "p", 40)(27, InvoiceDetailComponent_div_0_div_25_p_27_Template, 2, 1, "p", 40)(28, InvoiceDetailComponent_div_0_div_25_p_28_Template, 2, 1, "p", 40);
    i0.ɵɵelementStart(29, "p");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "div", 41)(32, "p")(33, "strong");
    i0.ɵɵtext(34, "FACTURA N\u00BA");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(35, "p");
    i0.ɵɵtext(36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "p")(38, "strong");
    i0.ɵɵtext(39, "FECHA");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(40, "p");
    i0.ɵɵtext(41);
    i0.ɵɵpipe(42, "date");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(43, "div", 42)(44, "table", 43)(45, "thead")(46, "tr")(47, "th");
    i0.ɵɵtext(48, "DESCRIPCI\u00D3N");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "th");
    i0.ɵɵtext(50, "CANTIDAD");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "th");
    i0.ɵɵtext(52, "PRECIO UNITARIO");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "th");
    i0.ɵɵtext(54, "IMPORTE");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(55, "tbody");
    i0.ɵɵtemplate(56, InvoiceDetailComponent_div_0_div_25_tr_56_Template, 11, 8, "tr", 44);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(57, "div", 45)(58, "div", 46);
    i0.ɵɵelement(59, "img", 47);
    i0.ɵɵelementStart(60, "p");
    i0.ɵɵtext(61, "Firma del Director");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(62, "div", 48)(63, "div", 49)(64, "span");
    i0.ɵɵtext(65, "Subtotal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "span");
    i0.ɵɵtext(67);
    i0.ɵɵpipe(68, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(69, InvoiceDetailComponent_div_0_div_25_div_69_Template, 6, 3, "div", 50)(70, InvoiceDetailComponent_div_0_div_25_div_70_Template, 6, 3, "div", 50);
    i0.ɵɵelementStart(71, "div", 51)(72, "span");
    i0.ɵɵtext(73, "Total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "span")(75, "strong");
    i0.ɵɵtext(76);
    i0.ɵɵpipe(77, "money");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(78, InvoiceDetailComponent_div_0_div_25_div_78_Template, 6, 3, "div", 50)(79, InvoiceDetailComponent_div_0_div_25_div_79_Template, 7, 3, "div", 52);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(80, "div", 53)(81, "p", 54);
    i0.ɵɵtext(82, "EMPRESA ACOGIDA AL R.E.B.U (r\u00E9gimen de bienes usados) seg\u00FAn art\u00EDculo 135 de la ley 37/1992, de 28 de diciembre del impuesto sobre el valor a\u00F1adido");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(83, "div", 55)(84, "p")(85, "strong");
    i0.ɵɵtext(86, "Forma de pago:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(87);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(88, InvoiceDetailComponent_div_0_div_25_p_88_Template, 4, 0, "p", 40);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(22);
    i0.ɵɵtextInterpolate(ctx_r1.invoice.clienteNombre);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.clienteNif);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.clienteDireccion);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.clienteCodigoPostal || ctx_r1.invoice.clienteCiudad);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.clienteTelefono);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.clienteEmail);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.hasBillingData);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.invoice.notas || "");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.invoice.numeroFactura);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(42, 19, ctx_r1.invoice.fechaEmision, "dd/MM/yyyy"));
    i0.ɵɵadvance(15);
    i0.ɵɵproperty("ngForOf", ctx_r1.invoice.items);
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 22, ctx_r1.invoice.subtotal));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.impuestos);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.descuento);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(77, 24, ctx_r1.invoice.total));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.totalPagado > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.pendiente > 0);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.invoice.metodoPago || "Efectivo");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.invoice.metodoPago === "Transferencia");
} }
function InvoiceDetailComponent_div_0_div_127_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 57)(1, "button", 58);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_div_127_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.addItem()); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(5, 1, "Agregar Posici\u00F3n"), " ");
} }
function InvoiceDetailComponent_div_0_mat_card_128_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Descripci\u00F3n"));
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r5.descripcion);
} }
function InvoiceDetailComponent_div_0_mat_card_128_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cantidad"));
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r6 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r6.cantidad);
} }
function InvoiceDetailComponent_div_0_mat_card_128_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Precio Unitario"));
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, item_r7.precioUnitario || 0));
} }
function InvoiceDetailComponent_div_0_mat_card_128_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Subtotal"));
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, item_r8.subtotal || item_r8.cantidad * item_r8.precioUnitario || 0));
} }
function InvoiceDetailComponent_div_0_mat_card_128_th_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "th", 69);
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_16_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 73);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_mat_card_128_td_16_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const i_r10 = i0.ɵɵnextContext().index; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editItem(i_r10)); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "edit");
    i0.ɵɵelementEnd()();
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_16_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 74);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_mat_card_128_td_16_button_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r11); const i_r10 = i0.ɵɵnextContext().index; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.removeItem(i_r10)); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "delete");
    i0.ɵɵelementEnd()();
} }
function InvoiceDetailComponent_div_0_mat_card_128_td_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtemplate(1, InvoiceDetailComponent_div_0_mat_card_128_td_16_button_1_Template, 3, 0, "button", 71)(2, InvoiceDetailComponent_div_0_mat_card_128_td_16_button_2_Template, 3, 0, "button", 72);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) !== "Cancelada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) !== "Cancelada");
} }
function InvoiceDetailComponent_div_0_mat_card_128_tr_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 75);
} }
function InvoiceDetailComponent_div_0_mat_card_128_tr_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 76);
} }
function InvoiceDetailComponent_div_0_mat_card_128_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 59);
    i0.ɵɵelementContainerStart(2, 60);
    i0.ɵɵtemplate(3, InvoiceDetailComponent_div_0_mat_card_128_th_3_Template, 3, 3, "th", 61)(4, InvoiceDetailComponent_div_0_mat_card_128_td_4_Template, 2, 1, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 63);
    i0.ɵɵtemplate(6, InvoiceDetailComponent_div_0_mat_card_128_th_6_Template, 3, 3, "th", 61)(7, InvoiceDetailComponent_div_0_mat_card_128_td_7_Template, 2, 1, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 64);
    i0.ɵɵtemplate(9, InvoiceDetailComponent_div_0_mat_card_128_th_9_Template, 3, 3, "th", 61)(10, InvoiceDetailComponent_div_0_mat_card_128_td_10_Template, 3, 3, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 65);
    i0.ɵɵtemplate(12, InvoiceDetailComponent_div_0_mat_card_128_th_12_Template, 3, 3, "th", 61)(13, InvoiceDetailComponent_div_0_mat_card_128_td_13_Template, 3, 3, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(14, 66);
    i0.ɵɵtemplate(15, InvoiceDetailComponent_div_0_mat_card_128_th_15_Template, 1, 0, "th", 61)(16, InvoiceDetailComponent_div_0_mat_card_128_td_16_Template, 3, 2, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(17, InvoiceDetailComponent_div_0_mat_card_128_tr_17_Template, 1, 0, "tr", 67)(18, InvoiceDetailComponent_div_0_mat_card_128_tr_18_Template, 1, 0, "tr", 68);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.invoice.items);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c0));
} }
function InvoiceDetailComponent_div_0_ng_template_129_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 77)(1, "mat-icon");
    i0.ɵɵtext(2, "list");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay items en la factura"));
} }
function InvoiceDetailComponent_div_0_div_134_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 57)(1, "button", 58);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_div_134_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r12); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.addPayment()); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(5, 1, "Agregar Pago"), " ");
} }
function InvoiceDetailComponent_div_0_mat_card_135_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Monto"));
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r13 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, payment_r13.monto || 0));
} }
function InvoiceDetailComponent_div_0_mat_card_135_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00E9todo"));
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r14 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, payment_r14.metodo));
} }
function InvoiceDetailComponent_div_0_mat_card_135_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha"));
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r15 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, payment_r15.fecha, "dd/MM/yyyy HH:mm"));
} }
function InvoiceDetailComponent_div_0_mat_card_135_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 69);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Referencia"));
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const payment_r16 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(payment_r16.referencia || "-");
} }
function InvoiceDetailComponent_div_0_mat_card_135_th_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "th", 69);
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_16_button_1_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 73);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_mat_card_135_td_16_button_1_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r17); const i_r18 = i0.ɵɵnextContext().index; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editPayment(i_r18)); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "edit");
    i0.ɵɵelementEnd()();
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_16_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 74);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_mat_card_135_td_16_button_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r19); const i_r18 = i0.ɵɵnextContext().index; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.deletePayment(i_r18)); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "delete");
    i0.ɵɵelementEnd()();
} }
function InvoiceDetailComponent_div_0_mat_card_135_td_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 70);
    i0.ɵɵtemplate(1, InvoiceDetailComponent_div_0_mat_card_135_td_16_button_1_Template, 3, 0, "button", 71)(2, InvoiceDetailComponent_div_0_mat_card_135_td_16_button_2_Template, 3, 0, "button", 72);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) !== "Cancelada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) !== "Cancelada");
} }
function InvoiceDetailComponent_div_0_mat_card_135_tr_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 75);
} }
function InvoiceDetailComponent_div_0_mat_card_135_tr_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 76);
} }
function InvoiceDetailComponent_div_0_mat_card_135_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 78);
    i0.ɵɵelementContainerStart(2, 79);
    i0.ɵɵtemplate(3, InvoiceDetailComponent_div_0_mat_card_135_th_3_Template, 3, 3, "th", 61)(4, InvoiceDetailComponent_div_0_mat_card_135_td_4_Template, 3, 3, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 80);
    i0.ɵɵtemplate(6, InvoiceDetailComponent_div_0_mat_card_135_th_6_Template, 3, 3, "th", 61)(7, InvoiceDetailComponent_div_0_mat_card_135_td_7_Template, 3, 3, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 81);
    i0.ɵɵtemplate(9, InvoiceDetailComponent_div_0_mat_card_135_th_9_Template, 3, 3, "th", 61)(10, InvoiceDetailComponent_div_0_mat_card_135_td_10_Template, 3, 4, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 82);
    i0.ɵɵtemplate(12, InvoiceDetailComponent_div_0_mat_card_135_th_12_Template, 3, 3, "th", 61)(13, InvoiceDetailComponent_div_0_mat_card_135_td_13_Template, 2, 1, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(14, 66);
    i0.ɵɵtemplate(15, InvoiceDetailComponent_div_0_mat_card_135_th_15_Template, 1, 0, "th", 61)(16, InvoiceDetailComponent_div_0_mat_card_135_td_16_Template, 3, 2, "td", 62);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(17, InvoiceDetailComponent_div_0_mat_card_135_tr_17_Template, 1, 0, "tr", 67)(18, InvoiceDetailComponent_div_0_mat_card_135_tr_18_Template, 1, 0, "tr", 68);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.invoice.pagos);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c1));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c1));
} }
function InvoiceDetailComponent_div_0_ng_template_136_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 77)(1, "mat-icon");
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
function InvoiceDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 4)(1, "div", 5)(2, "div", 6)(3, "button", 7);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.router.navigate(["/facturacion"])); });
    i0.ɵɵelementStart(4, "mat-icon");
    i0.ɵɵtext(5, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h1");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 8)(10, "button", 9);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.printInvoice()); });
    i0.ɵɵelementStart(11, "mat-icon");
    i0.ɵɵtext(12, "print");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 10);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.exportToExcel()); });
    i0.ɵɵelementStart(16, "mat-icon");
    i0.ɵɵtext(17, "download");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "button", 11);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_Template_button_click_20_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editInvoice()); });
    i0.ɵɵelementStart(21, "mat-icon");
    i0.ɵɵtext(22, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(23);
    i0.ɵɵpipe(24, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(25, InvoiceDetailComponent_div_0_div_25_Template, 89, 26, "div", 12);
    i0.ɵɵelementStart(26, "div", 13)(27, "div", 14)(28, "mat-card", 15)(29, "mat-card-header")(30, "mat-card-title");
    i0.ɵɵtext(31);
    i0.ɵɵpipe(32, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(33, "span", 16);
    i0.ɵɵelementStart(34, "button", 17);
    i0.ɵɵlistener("click", function InvoiceDetailComponent_div_0_Template_button_click_34_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editInfo()); });
    i0.ɵɵelementStart(35, "mat-icon");
    i0.ɵɵtext(36, "edit");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(37, "mat-card-content")(38, "div", 18)(39, "div", 19)(40, "label");
    i0.ɵɵtext(41);
    i0.ɵɵpipe(42, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "span");
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(45, "div", 19)(46, "label");
    i0.ɵɵtext(47);
    i0.ɵɵpipe(48, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "span");
    i0.ɵɵtext(50);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "div", 19)(52, "label");
    i0.ɵɵtext(53);
    i0.ɵɵpipe(54, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "span");
    i0.ɵɵtext(56);
    i0.ɵɵpipe(57, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(58, "div", 19)(59, "label");
    i0.ɵɵtext(60);
    i0.ɵɵpipe(61, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "span");
    i0.ɵɵtext(63);
    i0.ɵɵpipe(64, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(65, "div", 19)(66, "label");
    i0.ɵɵtext(67);
    i0.ɵɵpipe(68, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "span");
    i0.ɵɵtext(70);
    i0.ɵɵpipe(71, "date");
    i0.ɵɵpipe(72, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(73, "div", 19)(74, "label");
    i0.ɵɵtext(75);
    i0.ɵɵpipe(76, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(77, "span", 20);
    i0.ɵɵtext(78);
    i0.ɵɵpipe(79, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(80, "div", 19)(81, "label");
    i0.ɵɵtext(82);
    i0.ɵɵpipe(83, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(84, "span");
    i0.ɵɵtext(85);
    i0.ɵɵpipe(86, "t");
    i0.ɵɵelementEnd()()()()()();
    i0.ɵɵelementStart(87, "div", 21)(88, "mat-card", 22)(89, "mat-card-header")(90, "mat-card-title");
    i0.ɵɵtext(91);
    i0.ɵɵpipe(92, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(93, "mat-card-content")(94, "div", 23)(95, "div", 24)(96, "label");
    i0.ɵɵtext(97);
    i0.ɵɵpipe(98, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(99, "span");
    i0.ɵɵtext(100);
    i0.ɵɵpipe(101, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(102, "div", 24)(103, "label");
    i0.ɵɵtext(104);
    i0.ɵɵpipe(105, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(106, "span");
    i0.ɵɵtext(107);
    i0.ɵɵpipe(108, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(109, "div", 24)(110, "label");
    i0.ɵɵtext(111);
    i0.ɵɵpipe(112, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(113, "span");
    i0.ɵɵtext(114);
    i0.ɵɵpipe(115, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(116, "div", 25)(117, "label");
    i0.ɵɵtext(118);
    i0.ɵɵpipe(119, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(120, "span", 26);
    i0.ɵɵtext(121);
    i0.ɵɵpipe(122, "money");
    i0.ɵɵelementEnd()()()()()();
    i0.ɵɵelementStart(123, "mat-tab-group", 27);
    i0.ɵɵtwoWayListener("selectedIndexChange", function InvoiceDetailComponent_div_0_Template_mat_tab_group_selectedIndexChange_123_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selectedTab, $event) || (ctx_r1.selectedTab = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(124, "mat-tab", 28);
    i0.ɵɵpipe(125, "t");
    i0.ɵɵelementStart(126, "div", 29);
    i0.ɵɵtemplate(127, InvoiceDetailComponent_div_0_div_127_Template, 6, 3, "div", 30)(128, InvoiceDetailComponent_div_0_mat_card_128_Template, 19, 5, "mat-card", 31)(129, InvoiceDetailComponent_div_0_ng_template_129_Template, 6, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(131, "mat-tab", 28);
    i0.ɵɵpipe(132, "t");
    i0.ɵɵelementStart(133, "div", 29);
    i0.ɵɵtemplate(134, InvoiceDetailComponent_div_0_div_134_Template, 6, 3, "div", 30)(135, InvoiceDetailComponent_div_0_mat_card_135_Template, 19, 5, "mat-card", 31)(136, InvoiceDetailComponent_div_0_ng_template_136_Template, 6, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const noItems_r20 = i0.ɵɵreference(130);
    const noPayments_r21 = i0.ɵɵreference(137);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(8, 42, "Factura #"), "", ctx_r1.invoice == null ? null : ctx_r1.invoice.numeroFactura);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(14, 44, "Imprimir"), " ");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(19, 46, "Exportar Excel"), " ");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(24, 48, "Editar"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.invoice);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 50, "Informaci\u00F3n de la Factura"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("disabled", (ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) === "Cancelada");
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(42, 52, "Cliente:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.invoice == null ? null : ctx_r1.invoice.clienteNombre);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 54, "Orden de Reparaci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate((ctx_r1.invoice == null ? null : ctx_r1.invoice.numeroOrden) || "N/A");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(54, 56, "Fecha Emisi\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(57, 58, ctx_r1.invoice == null ? null : ctx_r1.invoice.fechaEmision, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(61, 61, "Fecha Vencimiento:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(64, 63, ctx_r1.invoice == null ? null : ctx_r1.invoice.fechaVencimiento, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 66, "Fecha Pago:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate((ctx_r1.invoice == null ? null : ctx_r1.invoice.fechaPago) ? i0.ɵɵpipeBind2(71, 68, ctx_r1.invoice.fechaPago, "dd/MM/yyyy HH:mm") : i0.ɵɵpipeBind1(72, 71, "No pagada"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 73, "Estado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getEstadoColor((ctx_r1.invoice == null ? null : ctx_r1.invoice.estado) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(79, 75, ctx_r1.invoice == null ? null : ctx_r1.invoice.estado));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(83, 77, "M\u00E9todo de Pago:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(86, 79, (ctx_r1.invoice == null ? null : ctx_r1.invoice.metodoPago) || "N/A"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(92, 81, "Resumen de Montos"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(98, 83, "Subtotal:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(101, 85, (ctx_r1.invoice == null ? null : ctx_r1.invoice.subtotal) || 0));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(105, 87, "Impuestos:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(108, 89, (ctx_r1.invoice == null ? null : ctx_r1.invoice.impuestos) || 0));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(112, 91, "Descuento:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("-", i0.ɵɵpipeBind1(115, 93, (ctx_r1.invoice == null ? null : ctx_r1.invoice.descuento) || 0));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(119, 95, "Total:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(122, 97, (ctx_r1.invoice == null ? null : ctx_r1.invoice.total) || 0));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("selectedIndex", ctx_r1.selectedTab);
    i0.ɵɵadvance();
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(125, 99, "Items"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.invoice && ctx_r1.invoice.estado !== "Cancelada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.items) && ctx_r1.invoice.items.length > 0)("ngIfElse", noItems_r20);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(132, 101, "Pagos"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.invoice && ctx_r1.invoice.estado !== "Cancelada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.invoice == null ? null : ctx_r1.invoice.pagos) && ctx_r1.invoice.pagos.length > 0)("ngIfElse", noPayments_r21);
} }
function InvoiceDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 83);
    i0.ɵɵelement(1, "mat-spinner", 84);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando informaci\u00F3n de la factura..."));
} }
export class InvoiceDetailComponent {
    route;
    router;
    billingService;
    excelParserService;
    settingsService;
    dialog;
    snackBar;
    location;
    invoice = null;
    isLoading = true;
    selectedTab = 0;
    constructor(route, router, billingService, excelParserService, settingsService, dialog, snackBar, location) {
        this.route = route;
        this.router = router;
        this.billingService = billingService;
        this.excelParserService = excelParserService;
        this.settingsService = settingsService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.location = location;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadInvoice(+id);
        }
        // Check if print query parameter is present
        if (this.route.snapshot.queryParams['print']) {
            setTimeout(() => this.printInvoice(), 500);
        }
    }
    loadInvoice(id) {
        this.isLoading = true;
        this.billingService.getInvoiceById(id).subscribe({
            next: (invoice) => {
                this.invoice = invoice;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading invoice:', error);
                this.snackBar.open(t('Error al cargar factura'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    editInvoice() {
        if (this.invoice?.id) {
            this.router.navigate(['/facturacion', this.invoice.id, 'edit']);
        }
    }
    printInvoice() {
        window.print();
    }
    async exportToExcel() {
        if (!this.invoice)
            return;
        try {
            const workbook = this.excelParserService.exportInvoiceToExcel(this.invoice);
            const filename = `Factura_${this.invoice.numeroFactura}.xlsx`;
            await this.excelParserService.downloadExcel(workbook, filename);
            this.snackBar.open(t('Factura exportada exitosamente'), t('Cerrar'), { duration: 3000 });
        }
        catch (error) {
            console.error('Error exporting invoice:', error);
            this.snackBar.open(t('Error al exportar factura'), t('Cerrar'), { duration: 3000 });
        }
    }
    get hasBillingData() {
        const inv = this.invoice;
        return !!(inv?.clienteNif || inv?.clienteDireccion || inv?.clienteCiudad ||
            inv?.clienteCodigoPostal || inv?.clienteTelefono || inv?.clienteEmail);
    }
    get totalPagado() {
        return (this.invoice?.pagos || []).reduce((sum, p) => sum + (p.monto || 0), 0);
    }
    get pendiente() {
        return Math.max(0, (this.invoice?.total || 0) - this.totalPagado);
    }
    getEstadoColor(estado) {
        switch (estado) {
            case 'Borrador': return '#9e9e9e';
            case 'Enviada': return '#2196f3';
            case 'Pagada': return '#4caf50';
            case 'Vencida': return '#f44336';
            case 'Cancelada': return '#757575';
            default: return '#999';
        }
    }
    addItem() {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
            width: '560px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((item) => {
            if (item && this.invoice) {
                const items = [...(this.invoice.items || [])];
                items.push({
                    ...item,
                    id: items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1,
                    subtotal: item.cantidad * item.precioUnitario
                });
                this.saveItems(items);
                this.snackBar.open(t('Posición agregada'), t('Cerrar'), { duration: 2000 });
            }
        });
    }
    editItem(index) {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        const item = this.invoice.items?.[index];
        if (!item)
            return;
        const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
            width: '560px',
            maxWidth: '95vw',
            data: item
        });
        dialogRef.afterClosed().subscribe((updated) => {
            if (updated && this.invoice) {
                const items = [...(this.invoice.items || [])];
                items[index] = { ...updated, id: item.id };
                this.saveItems(items);
                this.snackBar.open(t('Posición actualizada'), t('Cerrar'), { duration: 2000 });
            }
        });
    }
    removeItem(index) {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        if (!confirm(t('¿Eliminar esta posición de la factura?')))
            return;
        const items = (this.invoice.items || []).filter((_, i) => i !== index);
        this.saveItems(items);
        this.snackBar.open(t('Posición eliminada'), t('Cerrar'), { duration: 2000 });
    }
    saveItems(items) {
        if (!this.invoice?.id)
            return;
        const subtotal = Math.round(items.reduce((sum, item) => sum + (item.subtotal || item.cantidad * item.precioUnitario || 0), 0) * 100) / 100;
        const impuestos = Math.round(subtotal * this.settingsService.value.taxRate) / 100;
        const descuento = this.invoice.descuento || 0;
        const total = Math.max(0, Math.round((subtotal + impuestos - descuento) * 100) / 100);
        const updatedInvoice = { ...this.invoice, items, subtotal, impuestos, total };
        this.syncEstadoFromPayments(updatedInvoice);
        this.billingService.updateInvoice(this.invoice.id, updatedInvoice).subscribe({
            next: () => {
                this.loadInvoice(this.invoice.id);
            },
            error: (error) => {
                console.error('Error updating invoice items:', error);
                this.snackBar.open(t('Error al actualizar factura'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    addPayment() {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        const dialogRef = this.dialog.open(InvoicePaymentDialogComponent, {
            width: '480px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((payment) => {
            if (payment && this.invoice) {
                const pagos = [...(this.invoice.pagos || [])];
                pagos.push({ ...payment, id: pagos.length > 0 ? Math.max(...pagos.map(p => p.id || 0)) + 1 : 1 });
                this.savePayments(pagos);
                this.snackBar.open(t('Pago registrado exitosamente'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    editPayment(index) {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        const payment = this.invoice.pagos?.[index];
        if (!payment)
            return;
        const dialogRef = this.dialog.open(InvoicePaymentDialogComponent, {
            width: '480px',
            maxWidth: '95vw',
            data: payment
        });
        dialogRef.afterClosed().subscribe((updated) => {
            if (updated && this.invoice) {
                const pagos = [...(this.invoice.pagos || [])];
                pagos[index] = { ...updated, id: payment.id };
                this.savePayments(pagos);
                this.snackBar.open(t('Pago actualizado'), t('Cerrar'), { duration: 2000 });
            }
        });
    }
    deletePayment(index) {
        if (!this.invoice || this.invoice.estado === 'Cancelada')
            return;
        if (!confirm(t('¿Eliminar este pago?')))
            return;
        const pagos = (this.invoice.pagos || []).filter((_, i) => i !== index);
        this.savePayments(pagos);
        this.snackBar.open(t('Pago eliminado'), t('Cerrar'), { duration: 2000 });
    }
    editInfo() {
        if (!this.invoice)
            return;
        const dialogRef = this.dialog.open(InvoiceInfoDialogComponent, {
            width: '560px',
            maxWidth: '95vw',
            data: this.invoice
        });
        dialogRef.afterClosed().subscribe((result) => {
            if (!result || !this.invoice?.id)
                return;
            const total = Math.max(0, Math.round(((this.invoice.subtotal || 0) + (this.invoice.impuestos || 0) - (result.descuento || 0)) * 100) / 100);
            const fechaPago = result.estado === 'Pagada'
                ? (result.fechaPago || this.invoice.fechaPago || new Date())
                : undefined;
            const updatedInvoice = {
                ...this.invoice,
                estado: result.estado,
                metodoPago: result.metodoPago,
                fechaEmision: result.fechaEmision,
                fechaVencimiento: result.fechaVencimiento,
                fechaPago,
                descuento: result.descuento,
                total,
                notas: result.notas
            };
            this.billingService.updateInvoice(this.invoice.id, updatedInvoice).subscribe({
                next: () => {
                    this.snackBar.open(t('Factura actualizada'), t('Cerrar'), { duration: 2000 });
                    this.loadInvoice(this.invoice.id);
                },
                error: (error) => {
                    console.error('Error updating invoice:', error);
                    this.snackBar.open(t('Error al actualizar factura'), t('Cerrar'), { duration: 3000 });
                }
            });
        });
    }
    savePayments(pagos) {
        if (!this.invoice?.id)
            return;
        const updatedInvoice = { ...this.invoice, pagos };
        this.syncEstadoFromPayments(updatedInvoice);
        this.billingService.updateInvoice(this.invoice.id, updatedInvoice).subscribe({
            next: () => {
                this.loadInvoice(this.invoice.id);
            },
            error: (error) => {
                console.error('Error updating invoice payments:', error);
                this.snackBar.open(t('Error al actualizar factura'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    syncEstadoFromPayments(invoice) {
        if (invoice.estado === 'Cancelada' || invoice.estado === 'Borrador')
            return;
        const totalPaid = (invoice.pagos || []).reduce((sum, p) => sum + (p.monto || 0), 0);
        if (totalPaid >= (invoice.total || 0) && (invoice.total || 0) > 0) {
            invoice.estado = 'Pagada';
            if (!invoice.fechaPago)
                invoice.fechaPago = new Date();
        }
        else if (invoice.estado === 'Pagada' && totalPaid < (invoice.total || 0)) {
            invoice.estado = 'Enviada';
            invoice.fechaPago = undefined;
        }
    }
    static ɵfac = function InvoiceDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoiceDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.BillingService), i0.ɵɵdirectiveInject(i3.ExcelParserService), i0.ɵɵdirectiveInject(i4.SettingsService), i0.ɵɵdirectiveInject(i5.MatDialog), i0.ɵɵdirectiveInject(i6.MatSnackBar), i0.ɵɵdirectiveInject(i7.Location)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoiceDetailComponent, selectors: [["app-invoice-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["noItems", ""], ["noPayments", ""], ["class", "invoice-detail-container", 4, "ngIf", "ngIfElse"], [1, "invoice-detail-container"], [1, "header-section", "no-print"], [1, "header-content"], ["mat-button", "", 3, "click"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-raised-button", "", "color", "warn", 3, "click"], ["mat-raised-button", "", "color", "accent", 3, "click"], ["class", "printable-invoice", 4, "ngIf"], [1, "screen-view", "no-print"], [1, "invoice-info-section"], [1, "info-card"], [1, "spacer"], ["mat-icon-button", "", 3, "click", "disabled"], [1, "info-grid"], [1, "info-item"], [1, "badge"], [1, "amounts-section"], [1, "amounts-card"], [1, "amounts-grid"], [1, "amount-item"], [1, "amount-item", "total"], [1, "total-amount"], [1, "tabs-section", 3, "selectedIndexChange", "selectedIndex"], [3, "label"], [1, "tab-content"], ["class", "payment-actions", 4, "ngIf"], [4, "ngIf", "ngIfElse"], [1, "printable-invoice"], [1, "invoice-header"], [1, "company-info"], ["src", "favicon.ico", "alt", "Logo", 1, "company-logo"], [1, "company-details"], [1, "invoice-title"], [1, "invoice-meta"], [1, "client-info"], [4, "ngIf"], [1, "invoice-number"], [1, "invoice-items"], [1, "items-table-print"], [4, "ngFor", "ngForOf"], [1, "invoice-totals"], [1, "signature-line"], ["src", "assets/signature.png", "alt", "Firma del Director", 1, "signature-image"], [1, "totals"], [1, "total-row"], ["class", "total-row", 4, "ngIf"], [1, "total-row", "final"], ["class", "total-row pending", 4, "ngIf"], [1, "invoice-footer"], [1, "rebu-notice"], [1, "payment-info"], [1, "total-row", "pending"], [1, "payment-actions"], ["mat-raised-button", "", "color", "primary", "type", "button", 3, "click"], ["mat-table", "", 1, "items-table", 3, "dataSource"], ["matColumnDef", "descripcion"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "cantidad"], ["matColumnDef", "precioUnitario"], ["matColumnDef", "subtotal"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-icon-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "color", "warn", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "color", "primary", 3, "click"], ["mat-icon-button", "", "color", "warn", 3, "click"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], ["mat-table", "", 1, "payments-table", 3, "dataSource"], ["matColumnDef", "monto"], ["matColumnDef", "metodo"], ["matColumnDef", "fecha"], ["matColumnDef", "referencia"], [1, "loading-container"], ["diameter", "50"]], template: function InvoiceDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, InvoiceDetailComponent_div_0_Template, 138, 103, "div", 3)(1, InvoiceDetailComponent_ng_template_1_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r22 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r22);
        } }, dependencies: [CommonModule, i7.NgForOf, i7.NgIf, MatCardModule, i8.MatCard, i8.MatCardContent, i8.MatCardHeader, i8.MatCardTitle, MatIconModule, i9.MatIcon, MatTabsModule, i10.MatTab, i10.MatTabGroup, MatProgressSpinnerModule, i11.MatProgressSpinner, MatTableModule, i12.MatTable, i12.MatHeaderCellDef, i12.MatHeaderRowDef, i12.MatColumnDef, i12.MatCellDef, i12.MatRowDef, i12.MatHeaderCell, i12.MatCell, i12.MatHeaderRow, i12.MatRow, MatButtonModule, i13.MatButton, i13.MatIconButton, MatDialogModule, i7.DatePipe, TranslatePipe,
            MoneyPipe], styles: ["\r\n\r\n\r\n.no-print[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n\r\n.screen-view[_ngcontent-%COMP%] {\r\n  display: block;\r\n}\r\n\r\n\r\n.printable-invoice[_ngcontent-%COMP%] {\r\n  display: none;\r\n  background: white;\r\n  padding: 40px;\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n  border: 1px solid #ddd;\r\n}\r\n\r\n.invoice-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  margin-bottom: 40px;\r\n  padding-bottom: 20px;\r\n  border-bottom: 2px solid #333;\r\n}\r\n\r\n.company-info[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 20px;\r\n  align-items: center;\r\n}\r\n\r\n.company-logo[_ngcontent-%COMP%] {\r\n  width: 80px;\r\n  height: 80px;\r\n  object-fit: contain;\r\n}\r\n\r\n.company-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 5px 0;\r\n  font-size: 18px;\r\n}\r\n\r\n.company-details[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  color: #666;\r\n}\r\n\r\n.invoice-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 32px;\r\n  color: #333;\r\n}\r\n\r\n.invoice-meta[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  margin-bottom: 30px;\r\n}\r\n\r\n.client-info[_ngcontent-%COMP%], \r\n.invoice-number[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.client-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \r\n.invoice-number[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0 0 10px 0;\r\n  font-size: 14px;\r\n  color: #666;\r\n}\r\n\r\n.client-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 5px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.invoice-number[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 5px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.invoice-number[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  color: #333;\r\n}\r\n\r\n.invoice-items[_ngcontent-%COMP%] {\r\n  margin-bottom: 30px;\r\n}\r\n\r\n.items-table-print[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n}\r\n\r\n.items-table-print[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\r\n  background: #f5f5f5;\r\n}\r\n\r\n.items-table-print[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\r\n  padding: 12px;\r\n  text-align: left;\r\n  border-bottom: 2px solid #333;\r\n  font-weight: bold;\r\n  font-size: 14px;\r\n}\r\n\r\n.items-table-print[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\r\n  padding: 12px;\r\n  border-bottom: 1px solid #ddd;\r\n}\r\n\r\n.items-table-print[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\r\n  border-bottom: 2px solid #333;\r\n}\r\n\r\n.invoice-totals[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-end;\r\n  margin-bottom: 40px;\r\n  padding-top: 20px;\r\n  border-top: 1px solid #ddd;\r\n}\r\n\r\n.signature-line[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  padding-right: 40px;\r\n  text-align: center;\r\n}\r\n\r\n.signature-image[_ngcontent-%COMP%] {\r\n  max-width: 200px;\r\n  max-height: 80px;\r\n  object-fit: contain;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.signature-line[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 14px;\r\n  color: #666;\r\n}\r\n\r\n.signature-line[_ngcontent-%COMP%]::after {\r\n  content: '';\r\n  display: block;\r\n  width: 200px;\r\n  height: 1px;\r\n  background: #333;\r\n  margin: 20px auto 0;\r\n}\r\n\r\n.totals[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  max-width: 300px;\r\n}\r\n\r\n.total-row[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 10px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.total-row.final[_ngcontent-%COMP%] {\r\n  font-size: 20px;\r\n  font-weight: bold;\r\n  padding-top: 15px;\r\n  border-top: 2px solid #333;\r\n}\r\n\r\n.total-row.pending[_ngcontent-%COMP%] {\r\n  color: #ea580c;\r\n  font-weight: bold;\r\n}\r\n\r\n.invoice-footer[_ngcontent-%COMP%] {\r\n  padding-top: 20px;\r\n  border-top: 1px solid #ddd;\r\n}\r\n\r\n.rebu-notice[_ngcontent-%COMP%] {\r\n  font-size: 11px;\r\n  color: #666;\r\n  line-height: 1.4;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.payment-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 5px 0;\r\n  font-size: 14px;\r\n}\r\n\r\n.payment-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  color: #333;\r\n}\r\n\r\n.payment-actions[_ngcontent-%COMP%] {\r\n  margin-bottom: 20px;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n}\r\n\r\n.payment-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  margin-left: 10px;\r\n}\r\n\r\n.info-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.info-card[_ngcontent-%COMP%]   .spacer[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n\r\n@media print {\r\n  .no-print[_ngcontent-%COMP%] {\r\n    display: none !important;\r\n  }\r\n\r\n  .screen-view[_ngcontent-%COMP%] {\r\n    display: none !important;\r\n  }\r\n\r\n  .printable-invoice[_ngcontent-%COMP%] {\r\n    display: block !important;\r\n  }\r\n\r\n  .invoice-detail-container[_ngcontent-%COMP%] {\r\n    padding: 0;\r\n    max-width: none;\r\n    margin: 0;\r\n  }\r\n\r\n  .invoice-info-section[_ngcontent-%COMP%], \r\n   .amounts-section[_ngcontent-%COMP%] {\r\n    margin-bottom: 20px;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .info-card[_ngcontent-%COMP%], \r\n   .amounts-card[_ngcontent-%COMP%] {\r\n    box-shadow: none;\r\n    border: 1px solid #ddd;\r\n  }\r\n\r\n  mat-card[_ngcontent-%COMP%] {\r\n    box-shadow: none !important;\r\n    border: 1px solid #ddd !important;\r\n  }\r\n\r\n  mat-card-header[_ngcontent-%COMP%] {\r\n    border-bottom: 1px solid #ddd;\r\n  }\r\n\r\n  .tabs-section[_ngcontent-%COMP%] {\r\n    display: none;\r\n  }\r\n\r\n  .items-table[_ngcontent-%COMP%] {\r\n    display: table !important;\r\n  }\r\n\r\n  .tab-content[_ngcontent-%COMP%] {\r\n    display: block !important;\r\n  }\r\n\r\n  body[_ngcontent-%COMP%] {\r\n    background: white;\r\n  }\r\n\r\n  @page {\r\n    margin: 1cm;\r\n  }\r\n\r\n  \r\n  .invoice-header[_ngcontent-%COMP%] {\r\n    page-break-after: avoid;\r\n  }\r\n\r\n  .invoice-meta[_ngcontent-%COMP%] {\r\n    page-break-after: avoid;\r\n  }\r\n\r\n  .invoice-items[_ngcontent-%COMP%] {\r\n    page-break-inside: auto;\r\n  }\r\n\r\n  .items-table-print[_ngcontent-%COMP%] {\r\n    page-break-inside: auto;\r\n  }\r\n\r\n  .items-table-print[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\r\n    page-break-after: avoid;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .items-table-print[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\r\n    page-break-inside: avoid;\r\n    page-break-after: auto;\r\n  }\r\n\r\n  .invoice-totals[_ngcontent-%COMP%] {\r\n    page-break-before: auto;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .invoice-footer[_ngcontent-%COMP%] {\r\n    page-break-before: auto;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  \r\n  .printable-invoice[_ngcontent-%COMP%] {\r\n    padding: 0;\r\n    border: none;\r\n    max-width: none;\r\n  }\r\n\r\n  .invoice-header[_ngcontent-%COMP%] {\r\n    margin-bottom: 15px;\r\n    padding-bottom: 10px;\r\n  }\r\n\r\n  .company-logo[_ngcontent-%COMP%] {\r\n    width: 56px;\r\n    height: 56px;\r\n  }\r\n\r\n  .company-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n    font-size: 15px;\r\n  }\r\n\r\n  .invoice-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n    font-size: 24px;\r\n  }\r\n\r\n  .invoice-meta[_ngcontent-%COMP%] {\r\n    margin-bottom: 15px;\r\n  }\r\n\r\n  .client-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .client-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], \r\n   .invoice-number[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    font-size: 13px;\r\n  }\r\n\r\n  .invoice-items[_ngcontent-%COMP%] {\r\n    margin-bottom: 15px;\r\n  }\r\n\r\n  .items-table-print[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \r\n   .items-table-print[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\r\n    padding: 7px 10px;\r\n    font-size: 12px;\r\n  }\r\n\r\n  .invoice-totals[_ngcontent-%COMP%] {\r\n    margin-bottom: 15px;\r\n    padding-top: 10px;\r\n  }\r\n\r\n  .signature-image[_ngcontent-%COMP%] {\r\n    max-width: 160px;\r\n    max-height: 56px;\r\n    margin-bottom: 6px;\r\n  }\r\n\r\n  .signature-line[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .signature-line[_ngcontent-%COMP%]::after {\r\n    width: 160px;\r\n    margin-top: 10px;\r\n  }\r\n\r\n  .total-row[_ngcontent-%COMP%] {\r\n    font-size: 13px;\r\n    padding: 5px 0;\r\n  }\r\n\r\n  .total-row.final[_ngcontent-%COMP%] {\r\n    font-size: 16px;\r\n    padding-top: 8px;\r\n  }\r\n\r\n  .invoice-footer[_ngcontent-%COMP%] {\r\n    padding-top: 10px;\r\n  }\r\n\r\n  .rebu-notice[_ngcontent-%COMP%] {\r\n    font-size: 9px;\r\n    margin-bottom: 10px;\r\n  }\r\n\r\n  .payment-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n    font-size: 12px;\r\n    margin: 3px 0;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoiceDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-detail', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatTabsModule,
                    MatProgressSpinnerModule,
                    MatTableModule,
                    MatButtonModule,
                    MatDialogModule,
                    TranslatePipe,
                    MoneyPipe], template: "<div class=\"invoice-detail-container\" *ngIf=\"!isLoading; else loading\">\n  <div class=\"header-section no-print\">\n    <div class=\"header-content\">\n      <button mat-button (click)=\"router.navigate(['/facturacion'])\">\n        <mat-icon>arrow_back</mat-icon>\n      </button>\n      <h1>{{ 'Factura #' | t }}{{ invoice?.numeroFactura }}</h1>\n    </div>\n    <div class=\"header-actions\">\n      <button mat-raised-button color=\"primary\" (click)=\"printInvoice()\">\n        <mat-icon>print</mat-icon>\n        {{ 'Imprimir' | t }}\n      </button>\n      <button mat-raised-button color=\"warn\" (click)=\"exportToExcel()\">\n        <mat-icon>download</mat-icon>\n        {{ 'Exportar Excel' | t }}\n      </button>\n      <button mat-raised-button color=\"accent\" (click)=\"editInvoice()\">\n        <mat-icon>edit</mat-icon>\n        {{ 'Editar' | t }}\n      </button>\n    </div>\n  </div>\n\n  <!-- Printable Invoice Template - Always in Spanish -->\n  <div class=\"printable-invoice\" *ngIf=\"invoice\">\n    <div class=\"invoice-header\">\n      <div class=\"company-info\">\n        <img src=\"favicon.ico\" alt=\"Logo\" class=\"company-logo\">\n        <div class=\"company-details\">\n          <h3>HOLAMOTOR S.L.U.</h3>\n          <p>CIF B05727524</p>\n          <p>C/Barranquet 3 bj 2, Villajoyosa, 03570</p>\n          <p>Tel: 865741988</p>\n        </div>\n      </div>\n      <div class=\"invoice-title\">\n        <h1>FACTURA</h1>\n      </div>\n    </div>\n\n    <div class=\"invoice-meta\">\n      <div class=\"client-info\">\n        <h3>FACTURAR A</h3>\n        <p><strong>{{ invoice.clienteNombre }}</strong></p>\n        <p *ngIf=\"invoice.clienteNif\">NIF/DNI: {{ invoice.clienteNif }}</p>\n        <p *ngIf=\"invoice.clienteDireccion\">{{ invoice.clienteDireccion }}</p>\n        <p *ngIf=\"invoice.clienteCodigoPostal || invoice.clienteCiudad\">\n          {{ invoice.clienteCodigoPostal }}{{ invoice.clienteCodigoPostal && invoice.clienteCiudad ? ', ' : '' }}{{ invoice.clienteCiudad }}\n        </p>\n        <p *ngIf=\"invoice.clienteTelefono\">Tel: {{ invoice.clienteTelefono }}</p>\n        <p *ngIf=\"invoice.clienteEmail\">{{ invoice.clienteEmail }}</p>\n        <p *ngIf=\"!hasBillingData\">ID: {{ invoice.clienteId }}</p>\n        <p>{{ invoice.notas || '' }}</p>\n      </div>\n      <div class=\"invoice-number\">\n        <p><strong>FACTURA N\u00BA</strong></p>\n        <p>{{ invoice.numeroFactura }}</p>\n        <p><strong>FECHA</strong></p>\n        <p>{{ invoice.fechaEmision | date:'dd/MM/yyyy' }}</p>\n      </div>\n    </div>\n\n    <div class=\"invoice-items\">\n      <table class=\"items-table-print\">\n        <thead>\n          <tr>\n            <th>DESCRIPCI\u00D3N</th>\n            <th>CANTIDAD</th>\n            <th>PRECIO UNITARIO</th>\n            <th>IMPORTE</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let item of invoice.items\">\n            <td>{{ item.descripcion }}</td>\n            <td>{{ item.cantidad }}</td>\n            <td>{{ item.precioUnitario | money }}</td>\n            <td>{{ item.subtotal | money }}</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n\n    <div class=\"invoice-totals\">\n      <div class=\"signature-line\">\n        <img src=\"assets/signature.png\" alt=\"Firma del Director\" class=\"signature-image\">\n        <p>Firma del Director</p>\n      </div>\n      <div class=\"totals\">\n        <div class=\"total-row\">\n          <span>Subtotal</span>\n          <span>{{ invoice.subtotal | money }}</span>\n        </div>\n        <div class=\"total-row\" *ngIf=\"invoice.impuestos\">\n          <span>Impuestos</span>\n          <span>{{ invoice.impuestos | money }}</span>\n        </div>\n        <div class=\"total-row\" *ngIf=\"invoice.descuento\">\n          <span>Descuento</span>\n          <span>-{{ invoice.descuento | money }}</span>\n        </div>\n        <div class=\"total-row final\">\n          <span>Total</span>\n          <span><strong>{{ invoice.total | money }}</strong></span>\n        </div>\n        <div class=\"total-row\" *ngIf=\"totalPagado > 0\">\n          <span>Total pagado</span>\n          <span>{{ totalPagado | money }}</span>\n        </div>\n        <div class=\"total-row pending\" *ngIf=\"pendiente > 0\">\n          <span>Pendiente de pago</span>\n          <span><strong>{{ pendiente | money }}</strong></span>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"invoice-footer\">\n      <p class=\"rebu-notice\">EMPRESA ACOGIDA AL R.E.B.U (r\u00E9gimen de bienes usados) seg\u00FAn art\u00EDculo 135 de la ley 37/1992, de 28 de diciembre del impuesto sobre el valor a\u00F1adido</p>\n      <div class=\"payment-info\">\n        <p><strong>Forma de pago:</strong> {{ invoice.metodoPago || 'Efectivo' }}</p>\n        <p *ngIf=\"invoice.metodoPago === 'Transferencia'\"><strong>N\u00FAmero de cuenta:</strong> [Tu n\u00FAmero de cuenta]</p>\n      </div>\n    </div>\n  </div>\n\n  <!-- Screen View (non-printable) -->\n  <div class=\"screen-view no-print\">\n    <div class=\"invoice-info-section\">\n      <mat-card class=\"info-card\">\n        <mat-card-header>\n          <mat-card-title>{{ 'Informaci\u00F3n de la Factura' | t }}</mat-card-title>\n          <span class=\"spacer\"></span>\n          <button mat-icon-button (click)=\"editInfo()\" [disabled]=\"invoice?.estado === 'Cancelada'\">\n            <mat-icon>edit</mat-icon>\n          </button>\n        </mat-card-header>\n        <mat-card-content>\n          <div class=\"info-grid\">\n            <div class=\"info-item\">\n              <label>{{ 'Cliente:' | t }}</label>\n              <span>{{ invoice?.clienteNombre }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'Orden de Reparaci\u00F3n:' | t }}</label>\n              <span>{{ invoice?.numeroOrden || 'N/A' }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'Fecha Emisi\u00F3n:' | t }}</label>\n              <span>{{ invoice?.fechaEmision | date:'dd/MM/yyyy HH:mm' }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'Fecha Vencimiento:' | t }}</label>\n              <span>{{ invoice?.fechaVencimiento | date:'dd/MM/yyyy HH:mm' }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'Fecha Pago:' | t }}</label>\n              <span>{{ invoice?.fechaPago ? (invoice.fechaPago | date:'dd/MM/yyyy HH:mm') : ('No pagada' | t) }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'Estado:' | t }}</label>\n              <span class=\"badge\" [style.--badge]=\"getEstadoColor(invoice?.estado || '')\">{{ invoice?.estado | t }}</span>\n            </div>\n            <div class=\"info-item\">\n              <label>{{ 'M\u00E9todo de Pago:' | t }}</label>\n              <span>{{ (invoice?.metodoPago || 'N/A') | t }}</span>\n            </div>\n          </div>\n        </mat-card-content>\n      </mat-card>\n    </div>\n\n    <div class=\"amounts-section\">\n      <mat-card class=\"amounts-card\">\n        <mat-card-header>\n          <mat-card-title>{{ 'Resumen de Montos' | t }}</mat-card-title>\n        </mat-card-header>\n        <mat-card-content>\n          <div class=\"amounts-grid\">\n            <div class=\"amount-item\">\n              <label>{{ 'Subtotal:' | t }}</label>\n              <span>{{ (invoice?.subtotal || 0) | money }}</span>\n            </div>\n            <div class=\"amount-item\">\n              <label>{{ 'Impuestos:' | t }}</label>\n              <span>{{ (invoice?.impuestos || 0) | money }}</span>\n            </div>\n            <div class=\"amount-item\">\n              <label>{{ 'Descuento:' | t }}</label>\n              <span>-{{ (invoice?.descuento || 0) | money }}</span>\n            </div>\n            <div class=\"amount-item total\">\n              <label>{{ 'Total:' | t }}</label>\n              <span class=\"total-amount\">{{ (invoice?.total || 0) | money }}</span>\n            </div>\n          </div>\n        </mat-card-content>\n      </mat-card>\n    </div>\n\n    <mat-tab-group [(selectedIndex)]=\"selectedTab\" class=\"tabs-section\">\n      <mat-tab [label]=\"'Items' | t\">\n        <div class=\"tab-content\">\n          <div class=\"payment-actions\" *ngIf=\"invoice && invoice.estado !== 'Cancelada'\">\n            <button mat-raised-button color=\"primary\" type=\"button\" (click)=\"addItem()\">\n              <mat-icon>add</mat-icon>\n              {{ 'Agregar Posici\u00F3n' | t }}\n            </button>\n          </div>\n          <mat-card *ngIf=\"invoice?.items && invoice.items.length > 0; else noItems\">\n            <table mat-table [dataSource]=\"invoice.items\" class=\"items-table\">\n              <ng-container matColumnDef=\"descripcion\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Descripci\u00F3n' | t }}</th>\n                <td mat-cell *matCellDef=\"let item\">{{ item.descripcion }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"cantidad\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Cantidad' | t }}</th>\n                <td mat-cell *matCellDef=\"let item\">{{ item.cantidad }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"precioUnitario\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Precio Unitario' | t }}</th>\n                <td mat-cell *matCellDef=\"let item\">{{ (item.precioUnitario || 0) | money }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"subtotal\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Subtotal' | t }}</th>\n                <td mat-cell *matCellDef=\"let item\">{{ (item.subtotal || (item.cantidad * item.precioUnitario) || 0) | money }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"acciones\">\n                <th mat-header-cell *matHeaderCellDef></th>\n                <td mat-cell *matCellDef=\"let item; let i = index\">\n                  <button mat-icon-button color=\"primary\" (click)=\"editItem(i)\" *ngIf=\"invoice?.estado !== 'Cancelada'\">\n                    <mat-icon>edit</mat-icon>\n                  </button>\n                  <button mat-icon-button color=\"warn\" (click)=\"removeItem(i)\" *ngIf=\"invoice?.estado !== 'Cancelada'\">\n                    <mat-icon>delete</mat-icon>\n                  </button>\n                </td>\n              </ng-container>\n\n              <tr mat-header-row *matHeaderRowDef=\"['descripcion', 'cantidad', 'precioUnitario', 'subtotal', 'acciones']\"></tr>\n              <tr mat-row *matRowDef=\"let row; columns: ['descripcion', 'cantidad', 'precioUnitario', 'subtotal', 'acciones']\"></tr>\n            </table>\n          </mat-card>\n          <ng-template #noItems>\n            <div class=\"no-data\">\n              <mat-icon>list</mat-icon>\n              <p>{{ 'No hay items en la factura' | t }}</p>\n            </div>\n          </ng-template>\n        </div>\n      </mat-tab>\n\n      <mat-tab [label]=\"'Pagos' | t\">\n        <div class=\"tab-content\">\n          <div class=\"payment-actions\" *ngIf=\"invoice && invoice.estado !== 'Cancelada'\">\n            <button mat-raised-button color=\"primary\" type=\"button\" (click)=\"addPayment()\">\n              <mat-icon>add</mat-icon>\n              {{ 'Agregar Pago' | t }}\n            </button>\n          </div>\n          <mat-card *ngIf=\"invoice?.pagos && invoice.pagos.length > 0; else noPayments\">\n            <table mat-table [dataSource]=\"invoice.pagos\" class=\"payments-table\">\n              <ng-container matColumnDef=\"monto\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Monto' | t }}</th>\n                <td mat-cell *matCellDef=\"let payment\">{{ (payment.monto || 0) | money }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"metodo\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'M\u00E9todo' | t }}</th>\n                <td mat-cell *matCellDef=\"let payment\">{{ payment.metodo | t }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"fecha\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Fecha' | t }}</th>\n                <td mat-cell *matCellDef=\"let payment\">{{ payment.fecha | date:'dd/MM/yyyy HH:mm' }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"referencia\">\n                <th mat-header-cell *matHeaderCellDef>{{ 'Referencia' | t }}</th>\n                <td mat-cell *matCellDef=\"let payment\">{{ payment.referencia || '-' }}</td>\n              </ng-container>\n\n              <ng-container matColumnDef=\"acciones\">\n                <th mat-header-cell *matHeaderCellDef></th>\n                <td mat-cell *matCellDef=\"let payment; let i = index\">\n                  <button mat-icon-button color=\"primary\" (click)=\"editPayment(i)\" *ngIf=\"invoice?.estado !== 'Cancelada'\">\n                    <mat-icon>edit</mat-icon>\n                  </button>\n                  <button mat-icon-button color=\"warn\" (click)=\"deletePayment(i)\" *ngIf=\"invoice?.estado !== 'Cancelada'\">\n                    <mat-icon>delete</mat-icon>\n                  </button>\n                </td>\n              </ng-container>\n\n              <tr mat-header-row *matHeaderRowDef=\"['monto', 'metodo', 'fecha', 'referencia', 'acciones']\"></tr>\n              <tr mat-row *matRowDef=\"let row; columns: ['monto', 'metodo', 'fecha', 'referencia', 'acciones']\"></tr>\n            </table>\n          </mat-card>\n          <ng-template #noPayments>\n            <div class=\"no-data\">\n              <mat-icon>payments</mat-icon>\n              <p>{{ 'No hay pagos registrados' | t }}</p>\n            </div>\n          </ng-template>\n        </div>\n      </mat-tab>\n    </mat-tab-group>\n  </div>\n</div>\n\n<ng-template #loading>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"50\"></mat-spinner>\n    <p>{{ 'Cargando informaci\u00F3n de la factura...' | t }}</p>\n  </div>\n</ng-template>\n", styles: ["/* Screen layout inherited from global design system (styles.scss).\r\n   This file only contains the printable invoice template and print rules. */\r\n\r\n.no-print {\r\n  display: block;\r\n}\r\n\r\n.screen-view {\r\n  display: block;\r\n}\r\n\r\n/* Printable Invoice Template */\r\n.printable-invoice {\r\n  display: none;\r\n  background: white;\r\n  padding: 40px;\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n  border: 1px solid #ddd;\r\n}\r\n\r\n.invoice-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-start;\r\n  margin-bottom: 40px;\r\n  padding-bottom: 20px;\r\n  border-bottom: 2px solid #333;\r\n}\r\n\r\n.company-info {\r\n  display: flex;\r\n  gap: 20px;\r\n  align-items: center;\r\n}\r\n\r\n.company-logo {\r\n  width: 80px;\r\n  height: 80px;\r\n  object-fit: contain;\r\n}\r\n\r\n.company-details h3 {\r\n  margin: 0 0 5px 0;\r\n  font-size: 18px;\r\n}\r\n\r\n.company-details p {\r\n  margin: 0;\r\n  color: #666;\r\n}\r\n\r\n.invoice-title h1 {\r\n  margin: 0;\r\n  font-size: 32px;\r\n  color: #333;\r\n}\r\n\r\n.invoice-meta {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  margin-bottom: 30px;\r\n}\r\n\r\n.client-info,\r\n.invoice-number {\r\n  flex: 1;\r\n}\r\n\r\n.client-info h3,\r\n.invoice-number p {\r\n  margin: 0 0 10px 0;\r\n  font-size: 14px;\r\n  color: #666;\r\n}\r\n\r\n.client-info p {\r\n  margin: 5px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.invoice-number p {\r\n  margin: 5px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.invoice-number strong {\r\n  color: #333;\r\n}\r\n\r\n.invoice-items {\r\n  margin-bottom: 30px;\r\n}\r\n\r\n.items-table-print {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n}\r\n\r\n.items-table-print thead {\r\n  background: #f5f5f5;\r\n}\r\n\r\n.items-table-print th {\r\n  padding: 12px;\r\n  text-align: left;\r\n  border-bottom: 2px solid #333;\r\n  font-weight: bold;\r\n  font-size: 14px;\r\n}\r\n\r\n.items-table-print td {\r\n  padding: 12px;\r\n  border-bottom: 1px solid #ddd;\r\n}\r\n\r\n.items-table-print tbody tr:last-child td {\r\n  border-bottom: 2px solid #333;\r\n}\r\n\r\n.invoice-totals {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: flex-end;\r\n  margin-bottom: 40px;\r\n  padding-top: 20px;\r\n  border-top: 1px solid #ddd;\r\n}\r\n\r\n.signature-line {\r\n  flex: 1;\r\n  padding-right: 40px;\r\n  text-align: center;\r\n}\r\n\r\n.signature-image {\r\n  max-width: 200px;\r\n  max-height: 80px;\r\n  object-fit: contain;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.signature-line p {\r\n  margin: 0;\r\n  font-size: 14px;\r\n  color: #666;\r\n}\r\n\r\n.signature-line::after {\r\n  content: '';\r\n  display: block;\r\n  width: 200px;\r\n  height: 1px;\r\n  background: #333;\r\n  margin: 20px auto 0;\r\n}\r\n\r\n.totals {\r\n  flex: 1;\r\n  max-width: 300px;\r\n}\r\n\r\n.total-row {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 10px 0;\r\n  font-size: 16px;\r\n}\r\n\r\n.total-row.final {\r\n  font-size: 20px;\r\n  font-weight: bold;\r\n  padding-top: 15px;\r\n  border-top: 2px solid #333;\r\n}\r\n\r\n.total-row.pending {\r\n  color: #ea580c;\r\n  font-weight: bold;\r\n}\r\n\r\n.invoice-footer {\r\n  padding-top: 20px;\r\n  border-top: 1px solid #ddd;\r\n}\r\n\r\n.rebu-notice {\r\n  font-size: 11px;\r\n  color: #666;\r\n  line-height: 1.4;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.payment-info p {\r\n  margin: 5px 0;\r\n  font-size: 14px;\r\n}\r\n\r\n.payment-info strong {\r\n  color: #333;\r\n}\r\n\r\n.payment-actions {\r\n  margin-bottom: 20px;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n}\r\n\r\n.payment-actions button {\r\n  margin-left: 10px;\r\n}\r\n\r\n.info-card mat-card-header {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.info-card .spacer {\r\n  flex: 1;\r\n}\r\n\r\n/* Print styles */\r\n@media print {\r\n  .no-print {\r\n    display: none !important;\r\n  }\r\n\r\n  .screen-view {\r\n    display: none !important;\r\n  }\r\n\r\n  .printable-invoice {\r\n    display: block !important;\r\n  }\r\n\r\n  .invoice-detail-container {\r\n    padding: 0;\r\n    max-width: none;\r\n    margin: 0;\r\n  }\r\n\r\n  .invoice-info-section,\r\n  .amounts-section {\r\n    margin-bottom: 20px;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .info-card,\r\n  .amounts-card {\r\n    box-shadow: none;\r\n    border: 1px solid #ddd;\r\n  }\r\n\r\n  mat-card {\r\n    box-shadow: none !important;\r\n    border: 1px solid #ddd !important;\r\n  }\r\n\r\n  mat-card-header {\r\n    border-bottom: 1px solid #ddd;\r\n  }\r\n\r\n  .tabs-section {\r\n    display: none;\r\n  }\r\n\r\n  .items-table {\r\n    display: table !important;\r\n  }\r\n\r\n  .tab-content {\r\n    display: block !important;\r\n  }\r\n\r\n  body {\r\n    background: white;\r\n  }\r\n\r\n  @page {\r\n    margin: 1cm;\r\n  }\r\n\r\n  /* Multi-page invoice handling */\r\n  .invoice-header {\r\n    page-break-after: avoid;\r\n  }\r\n\r\n  .invoice-meta {\r\n    page-break-after: avoid;\r\n  }\r\n\r\n  .invoice-items {\r\n    page-break-inside: auto;\r\n  }\r\n\r\n  .items-table-print {\r\n    page-break-inside: auto;\r\n  }\r\n\r\n  .items-table-print thead {\r\n    page-break-after: avoid;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .items-table-print tbody tr {\r\n    page-break-inside: avoid;\r\n    page-break-after: auto;\r\n  }\r\n\r\n  .invoice-totals {\r\n    page-break-before: auto;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  .invoice-footer {\r\n    page-break-before: auto;\r\n    page-break-inside: avoid;\r\n  }\r\n\r\n  /* Compact layout so a typical invoice fits on a single page */\r\n  .printable-invoice {\r\n    padding: 0;\r\n    border: none;\r\n    max-width: none;\r\n  }\r\n\r\n  .invoice-header {\r\n    margin-bottom: 15px;\r\n    padding-bottom: 10px;\r\n  }\r\n\r\n  .company-logo {\r\n    width: 56px;\r\n    height: 56px;\r\n  }\r\n\r\n  .company-details h3 {\r\n    font-size: 15px;\r\n  }\r\n\r\n  .invoice-title h1 {\r\n    font-size: 24px;\r\n  }\r\n\r\n  .invoice-meta {\r\n    margin-bottom: 15px;\r\n  }\r\n\r\n  .client-info h3 {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .client-info p,\r\n  .invoice-number p {\r\n    font-size: 13px;\r\n  }\r\n\r\n  .invoice-items {\r\n    margin-bottom: 15px;\r\n  }\r\n\r\n  .items-table-print th,\r\n  .items-table-print td {\r\n    padding: 7px 10px;\r\n    font-size: 12px;\r\n  }\r\n\r\n  .invoice-totals {\r\n    margin-bottom: 15px;\r\n    padding-top: 10px;\r\n  }\r\n\r\n  .signature-image {\r\n    max-width: 160px;\r\n    max-height: 56px;\r\n    margin-bottom: 6px;\r\n  }\r\n\r\n  .signature-line p {\r\n    font-size: 12px;\r\n  }\r\n\r\n  .signature-line::after {\r\n    width: 160px;\r\n    margin-top: 10px;\r\n  }\r\n\r\n  .total-row {\r\n    font-size: 13px;\r\n    padding: 5px 0;\r\n  }\r\n\r\n  .total-row.final {\r\n    font-size: 16px;\r\n    padding-top: 8px;\r\n  }\r\n\r\n  .invoice-footer {\r\n    padding-top: 10px;\r\n  }\r\n\r\n  .rebu-notice {\r\n    font-size: 9px;\r\n    margin-bottom: 10px;\r\n  }\r\n\r\n  .payment-info p {\r\n    font-size: 12px;\r\n    margin: 3px 0;\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.BillingService }, { type: i3.ExcelParserService }, { type: i4.SettingsService }, { type: i5.MatDialog }, { type: i6.MatSnackBar }, { type: i7.Location }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoiceDetailComponent, { className: "InvoiceDetailComponent", filePath: "app/features/facturacion/components/invoice-detail/invoice-detail.component.ts", lineNumber: 40 }); })();
//# sourceMappingURL=invoice-detail.component.js.map