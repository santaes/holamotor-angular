import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { RouterModule } from '@angular/router';
import { VehicleDialogComponent } from '../vehicle-dialog/vehicle-dialog.component';
import { CommunicationDialogComponent } from '../communication-dialog/communication-dialog.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { PdfUploadComponent } from '../../../../core/components/pdf-upload/pdf-upload.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/customer.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/material/dialog";
import * as i5 from "@angular/common";
import * as i6 from "@angular/material/button";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/card";
import * as i9 from "@angular/material/tabs";
import * as i10 from "@angular/material/table";
import * as i11 from "@angular/material/tooltip";
import * as i12 from "@angular/material/progress-spinner";
const _c0 = () => ["marca", "modelo", "anio", "placa", "vin", "color", "kilometraje"];
function CustomerDetailComponent_div_0_div_85_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 25)(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Notas:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer.notas);
} }
function CustomerDetailComponent_div_0_div_94_mat_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mat-card", 28)(1, "div", 29)(2, "div", 30)(3, "mat-icon");
    i0.ɵɵtext(4, "description");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "div", 31)(6, "h3");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 32)(12, "button", 33);
    i0.ɵɵpipe(13, "t");
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_div_94_mat_card_1_Template_button_click_12_listener() { const doc_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.viewDocument(doc_r4)); });
    i0.ɵɵelementStart(14, "mat-icon");
    i0.ɵɵtext(15, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "button", 33);
    i0.ɵɵpipe(17, "t");
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_div_94_mat_card_1_Template_button_click_16_listener() { const doc_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.downloadDocument(doc_r4)); });
    i0.ɵɵelementStart(18, "mat-icon");
    i0.ɵɵtext(19, "download");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "button", 34);
    i0.ɵɵpipe(21, "t");
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_div_94_mat_card_1_Template_button_click_20_listener() { const doc_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.deleteDocument(doc_r4.id)); });
    i0.ɵɵelementStart(22, "mat-icon");
    i0.ɵɵtext(23, "delete");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const doc_r4 = ctx.$implicit;
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(doc_r4.originalName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 5, doc_r4.uploadDate, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(13, 8, "Ver"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(17, 10, "Descargar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(21, 12, "Eliminar"));
} }
function CustomerDetailComponent_div_0_div_94_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 26);
    i0.ɵɵtemplate(1, CustomerDetailComponent_div_0_div_94_mat_card_1_Template, 24, 14, "mat-card", 27);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.documents);
} }
function CustomerDetailComponent_div_0_ng_template_95_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 35)(1, "mat-icon");
    i0.ɵɵtext(2, "folder_open");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay documentos subidos"));
} }
function CustomerDetailComponent_div_0_mat_card_114_th_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Marca"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r5.marca);
} }
function CustomerDetailComponent_div_0_mat_card_114_th_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Modelo"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r6 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r6.modelo);
} }
function CustomerDetailComponent_div_0_mat_card_114_th_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "A\u00F1o"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r7.anio);
} }
function CustomerDetailComponent_div_0_mat_card_114_th_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Placa"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r8.placa);
} }
function CustomerDetailComponent_div_0_mat_card_114_th_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "VIN"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r9 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r9.vin || "-");
} }
function CustomerDetailComponent_div_0_mat_card_114_th_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Color"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r10 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(vehicle_r10.color || "-");
} }
function CustomerDetailComponent_div_0_mat_card_114_th_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 48);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Kilometraje"));
} }
function CustomerDetailComponent_div_0_mat_card_114_td_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 49);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "number");
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const vehicle_r11 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(2, 2, vehicle_r11.kilometraje || 0), " ", i0.ɵɵpipeBind1(3, 4, "km"));
} }
function CustomerDetailComponent_div_0_mat_card_114_tr_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 50);
} }
function CustomerDetailComponent_div_0_mat_card_114_tr_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 51);
} }
function CustomerDetailComponent_div_0_mat_card_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card")(1, "table", 36);
    i0.ɵɵelementContainerStart(2, 37);
    i0.ɵɵtemplate(3, CustomerDetailComponent_div_0_mat_card_114_th_3_Template, 3, 3, "th", 38)(4, CustomerDetailComponent_div_0_mat_card_114_td_4_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(5, 40);
    i0.ɵɵtemplate(6, CustomerDetailComponent_div_0_mat_card_114_th_6_Template, 3, 3, "th", 38)(7, CustomerDetailComponent_div_0_mat_card_114_td_7_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(8, 41);
    i0.ɵɵtemplate(9, CustomerDetailComponent_div_0_mat_card_114_th_9_Template, 3, 3, "th", 38)(10, CustomerDetailComponent_div_0_mat_card_114_td_10_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(11, 42);
    i0.ɵɵtemplate(12, CustomerDetailComponent_div_0_mat_card_114_th_12_Template, 3, 3, "th", 38)(13, CustomerDetailComponent_div_0_mat_card_114_td_13_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(14, 43);
    i0.ɵɵtemplate(15, CustomerDetailComponent_div_0_mat_card_114_th_15_Template, 3, 3, "th", 38)(16, CustomerDetailComponent_div_0_mat_card_114_td_16_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(17, 44);
    i0.ɵɵtemplate(18, CustomerDetailComponent_div_0_mat_card_114_th_18_Template, 3, 3, "th", 38)(19, CustomerDetailComponent_div_0_mat_card_114_td_19_Template, 2, 1, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(20, 45);
    i0.ɵɵtemplate(21, CustomerDetailComponent_div_0_mat_card_114_th_21_Template, 3, 3, "th", 38)(22, CustomerDetailComponent_div_0_mat_card_114_td_22_Template, 4, 6, "td", 39);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(23, CustomerDetailComponent_div_0_mat_card_114_tr_23_Template, 1, 0, "tr", 46)(24, CustomerDetailComponent_div_0_mat_card_114_tr_24_Template, 1, 0, "tr", 47);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("dataSource", ctx_r1.vehicles);
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("matHeaderRowDef", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", i0.ɵɵpureFunction0(4, _c0));
} }
function CustomerDetailComponent_div_0_ng_template_115_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 35)(1, "mat-icon");
    i0.ɵɵtext(2, "directions_car");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay veh\u00EDculos registrados"));
} }
function CustomerDetailComponent_div_0_div_129_mat_card_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card", 54)(1, "div", 55)(2, "div", 56)(3, "mat-icon");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span", 57);
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 58)(12, "h3");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const comm_r12 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.getCommIcon(comm_r12.tipo));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 5, comm_r12.tipo));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 7, comm_r12.fecha, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(comm_r12.asunto);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(comm_r12.mensaje);
} }
function CustomerDetailComponent_div_0_div_129_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 52);
    i0.ɵɵtemplate(1, CustomerDetailComponent_div_0_div_129_mat_card_1_Template, 16, 10, "mat-card", 53);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.communications);
} }
function CustomerDetailComponent_div_0_ng_template_130_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 35)(1, "mat-icon");
    i0.ɵɵtext(2, "chat");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay comunicaciones registradas"));
} }
function CustomerDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 5)(1, "div", 6)(2, "div", 7)(3, "button", 8);
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.router.navigate(["/clientes"])); });
    i0.ɵɵelementStart(4, "mat-icon");
    i0.ɵɵtext(5, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h1");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 9);
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editCustomer()); });
    i0.ɵɵelementStart(10, "mat-icon");
    i0.ɵɵtext(11, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 10)(15, "mat-card", 11)(16, "mat-card-header")(17, "mat-card-title");
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "mat-card-content")(21, "div", 12)(22, "div", 13)(23, "label");
    i0.ɵɵtext(24);
    i0.ɵɵpipe(25, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "span");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 13)(29, "label");
    i0.ɵɵtext(30);
    i0.ɵɵpipe(31, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "span");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "div", 13)(35, "label");
    i0.ɵɵtext(36);
    i0.ɵɵpipe(37, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "span");
    i0.ɵɵtext(39);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(40, "div", 13)(41, "label");
    i0.ɵɵtext(42);
    i0.ɵɵpipe(43, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "span");
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(46, "div", 13)(47, "label");
    i0.ɵɵtext(48);
    i0.ɵɵpipe(49, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "span");
    i0.ɵɵtext(51);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(52, "div", 13)(53, "label");
    i0.ɵɵtext(54);
    i0.ɵɵpipe(55, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(56, "span");
    i0.ɵɵtext(57);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(58, "div", 13)(59, "label");
    i0.ɵɵtext(60);
    i0.ɵɵpipe(61, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "span");
    i0.ɵɵtext(63);
    i0.ɵɵpipe(64, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(65, "div", 13)(66, "label");
    i0.ɵɵtext(67);
    i0.ɵɵpipe(68, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "span", 14);
    i0.ɵɵtext(70);
    i0.ɵɵpipe(71, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(72, "div", 13)(73, "label");
    i0.ɵɵtext(74);
    i0.ɵɵpipe(75, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "span");
    i0.ɵɵtext(77);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(78, "div", 13)(79, "label");
    i0.ɵɵtext(80);
    i0.ɵɵpipe(81, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(82, "span", 14);
    i0.ɵɵtext(83);
    i0.ɵɵpipe(84, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(85, CustomerDetailComponent_div_0_div_85_Template, 6, 4, "div", 15);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(86, "mat-tab-group", 16);
    i0.ɵɵtwoWayListener("selectedIndexChange", function CustomerDetailComponent_div_0_Template_mat_tab_group_selectedIndexChange_86_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.selectedTab, $event) || (ctx_r1.selectedTab = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(87, "mat-tab", 17);
    i0.ɵɵpipe(88, "t");
    i0.ɵɵelementStart(89, "div", 18)(90, "div", 19)(91, "h2");
    i0.ɵɵtext(92);
    i0.ɵɵpipe(93, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(94, CustomerDetailComponent_div_0_div_94_Template, 2, 1, "div", 20)(95, CustomerDetailComponent_div_0_ng_template_95_Template, 6, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementStart(97, "div", 21)(98, "h3");
    i0.ɵɵtext(99);
    i0.ɵɵpipe(100, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(101, "app-pdf-upload", 22);
    i0.ɵɵlistener("pdfUploaded", function CustomerDetailComponent_div_0_Template_app_pdf_upload_pdfUploaded_101_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onPdfUploaded($event)); })("textExtracted", function CustomerDetailComponent_div_0_Template_app_pdf_upload_textExtracted_101_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onTextExtracted($event)); });
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(102, "mat-tab", 17);
    i0.ɵɵpipe(103, "t");
    i0.ɵɵelementStart(104, "div", 18)(105, "div", 19)(106, "h2");
    i0.ɵɵtext(107);
    i0.ɵɵpipe(108, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(109, "button", 9);
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_Template_button_click_109_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.addVehicle()); });
    i0.ɵɵelementStart(110, "mat-icon");
    i0.ɵɵtext(111, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(112);
    i0.ɵɵpipe(113, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(114, CustomerDetailComponent_div_0_mat_card_114_Template, 25, 5, "mat-card", 23)(115, CustomerDetailComponent_div_0_ng_template_115_Template, 6, 3, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(117, "mat-tab", 17);
    i0.ɵɵpipe(118, "t");
    i0.ɵɵelementStart(119, "div", 18)(120, "div", 19)(121, "h2");
    i0.ɵɵtext(122);
    i0.ɵɵpipe(123, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(124, "button", 9);
    i0.ɵɵlistener("click", function CustomerDetailComponent_div_0_Template_button_click_124_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.addCommunication()); });
    i0.ɵɵelementStart(125, "mat-icon");
    i0.ɵɵtext(126, "add");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(127);
    i0.ɵɵpipe(128, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(129, CustomerDetailComponent_div_0_div_129_Template, 2, 1, "div", 24)(130, CustomerDetailComponent_div_0_ng_template_130_Template, 6, 3, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const noDocuments_r13 = i0.ɵɵreference(96);
    const noVehicles_r14 = i0.ɵɵreference(116);
    const noCommunications_r15 = i0.ɵɵreference(131);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 45, "Detalle del Cliente"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(13, 47, "Editar"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 49, "Informaci\u00F3n Personal"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(25, 51, "Nombre:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", ctx_r1.customer == null ? null : ctx_r1.customer.nombre, " ", ctx_r1.customer == null ? null : ctx_r1.customer.apellido);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(31, 53, "Email:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.email);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(37, 55, "Tel\u00E9fono:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.telefono);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 57, "Direcci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.direccion);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(49, 59, "Ciudad:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.ciudad);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(55, 61, "C\u00F3digo Postal:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.codigoPostal);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(61, 63, "Fecha de Registro:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(64, 65, ctx_r1.customer == null ? null : ctx_r1.customer.fechaRegistro, "dd/MM/yyyy"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 68, "Nivel de Lealtad:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getLoyaltyColor((ctx_r1.customer == null ? null : ctx_r1.customer.nivelLealtad) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(71, 70, ctx_r1.customer == null ? null : ctx_r1.customer.nivelLealtad));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(75, 72, "Puntos de Lealtad:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.customer == null ? null : ctx_r1.customer.lealtadPuntos);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(81, 74, "Estado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getEstadoColor((ctx_r1.customer == null ? null : ctx_r1.customer.estado) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(84, 76, ctx_r1.customer == null ? null : ctx_r1.customer.estado));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.customer == null ? null : ctx_r1.customer.notas);
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("selectedIndex", ctx_r1.selectedTab);
    i0.ɵɵadvance();
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(88, 78, "Documentos"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(93, 80, "Documentos del Cliente"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.documents.length > 0)("ngIfElse", noDocuments_r13);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(100, 82, "Subir Nuevo Documento"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(103, 84, "Veh\u00EDculos"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(108, 86, "Veh\u00EDculos del Cliente"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(113, 88, "Agregar Veh\u00EDculo"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.vehicles.length > 0)("ngIfElse", noVehicles_r14);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("label", i0.ɵɵpipeBind1(118, 90, "Historial de Comunicaciones"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(123, 92, "Historial de Comunicaciones"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(128, 94, "Agregar Comunicaci\u00F3n"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.communications.length > 0)("ngIfElse", noCommunications_r15);
} }
function CustomerDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 59);
    i0.ɵɵelement(1, "mat-spinner", 60);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando informaci\u00F3n del cliente..."));
} }
export class CustomerDetailComponent {
    route;
    router;
    customerService;
    snackBar;
    dialog;
    customer = null;
    vehicles = [];
    communications = [];
    documents = [];
    isLoading = true;
    selectedTab = 0;
    constructor(route, router, customerService, snackBar, dialog) {
        this.route = route;
        this.router = router;
        this.customerService = customerService;
        this.snackBar = snackBar;
        this.dialog = dialog;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadCustomer(+id);
        }
    }
    loadCustomer(id) {
        this.isLoading = true;
        this.customerService.getCustomerById(id).subscribe({
            next: (customer) => {
                this.customer = customer;
                this.loadCustomerData(id);
            },
            error: (error) => {
                console.error('Error loading customer:', error);
                this.snackBar.open(t('Error al cargar cliente'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    loadCustomerData(id) {
        this.customerService.getCustomerVehicles(id).subscribe({
            next: (vehicles) => {
                this.vehicles = vehicles;
            },
            error: (error) => {
                console.error('Error loading vehicles:', error);
            }
        });
        this.customerService.getCommunications(id).subscribe({
            next: (communications) => {
                this.communications = communications;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading communications:', error);
                this.isLoading = false;
            }
        });
        this.customerService.getDocuments(id).subscribe({
            next: (documents) => {
                this.documents = documents;
            },
            error: (error) => {
                console.error('Error loading documents:', error);
            }
        });
    }
    editCustomer() {
        if (this.customer?.id) {
            this.router.navigate(['/clientes', this.customer.id, 'edit']);
        }
    }
    addVehicle() {
        const dialogRef = this.dialog.open(VehicleDialogComponent, {
            width: '560px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((vehicle) => {
            if (vehicle && this.customer?.id) {
                vehicle.clienteId = this.customer.id;
                this.customerService.addVehicle(this.customer.id, vehicle).subscribe({
                    next: () => {
                        // getCustomerVehicles returns the live array — the service push already
                        // updated it, so re-fetch instead of pushing a second copy.
                        this.loadCustomerData(this.customer.id);
                        this.snackBar.open(t('Vehículo agregado exitosamente'), t('Cerrar'), { duration: 3000 });
                    },
                    error: (error) => {
                        console.error('Error adding vehicle:', error);
                        this.snackBar.open(t('Error al agregar vehículo'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        });
    }
    addCommunication() {
        const dialogRef = this.dialog.open(CommunicationDialogComponent, {
            width: '560px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((communication) => {
            if (communication && this.customer?.id) {
                communication.clienteId = this.customer.id;
                this.customerService.addCommunication(this.customer.id, communication).subscribe({
                    next: () => {
                        this.loadCustomerData(this.customer.id);
                        this.snackBar.open(t('Comunicación agregada exitosamente'), t('Cerrar'), { duration: 3000 });
                    },
                    error: (error) => {
                        console.error('Error adding communication:', error);
                        this.snackBar.open(t('Error al agregar comunicación'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        });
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
    getCommIcon(tipo) {
        switch (tipo) {
            case 'Llamada': return 'phone';
            case 'Email': return 'email';
            case 'SMS': return 'sms';
            case 'WhatsApp': return 'chat';
            default: return 'message';
        }
    }
    onPdfUploaded(pdfInfo) {
        console.log('PDF uploaded:', pdfInfo);
        // Save document to customer
        if (this.customer?.id) {
            const document = {
                filename: pdfInfo.filename,
                originalName: pdfInfo.originalName,
                url: pdfInfo.url,
                uploadDate: new Date(),
                tipo: 'PDF'
            };
            this.customerService.addDocument(this.customer.id, document).subscribe({
                next: () => {
                    this.loadCustomerData(this.customer.id);
                    this.snackBar.open(t('Documento agregado exitosamente'), t('Cerrar'), { duration: 3000 });
                },
                error: (error) => {
                    console.error('Error adding document:', error);
                    this.snackBar.open(t('Error al agregar documento'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    onTextExtracted(text) {
        console.log('Text extracted:', text);
        // Store extracted text in customer data
        if (this.customer) {
            if (!this.customer.notas)
                this.customer.notas = '';
            this.customer.notas += `\n[OCR Text: ${text.substring(0, 200)}...]`;
        }
    }
    viewDocument(doc) {
        window.open(doc.url, '_blank');
    }
    downloadDocument(doc) {
        const link = document.createElement('a');
        link.href = doc.url;
        link.download = doc.originalName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    deleteDocument(docId) {
        if (this.customer?.id) {
            this.customerService.deleteDocument(this.customer.id, docId).subscribe({
                next: () => {
                    this.documents = this.documents.filter(d => d.id !== docId);
                    this.snackBar.open(t('Documento eliminado exitosamente'), t('Cerrar'), { duration: 3000 });
                },
                error: (error) => {
                    console.error('Error deleting document:', error);
                    this.snackBar.open(t('Error al eliminar documento'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    static ɵfac = function CustomerDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CustomerDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.CustomerService), i0.ɵɵdirectiveInject(i3.MatSnackBar), i0.ɵɵdirectiveInject(i4.MatDialog)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CustomerDetailComponent, selectors: [["app-customer-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["noDocuments", ""], ["noVehicles", ""], ["noCommunications", ""], ["class", "customer-detail-container", 4, "ngIf", "ngIfElse"], [1, "customer-detail-container"], [1, "header-section"], [1, "header-content"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "customer-info-section"], [1, "info-card"], [1, "info-grid"], [1, "info-item"], [1, "badge"], ["class", "notes-section", 4, "ngIf"], [1, "tabs-section", 3, "selectedIndexChange", "selectedIndex"], [3, "label"], [1, "tab-content"], [1, "tab-header"], ["class", "documents-list", 4, "ngIf", "ngIfElse"], [1, "upload-section"], [3, "pdfUploaded", "textExtracted"], [4, "ngIf", "ngIfElse"], ["class", "communications-list", 4, "ngIf", "ngIfElse"], [1, "notes-section"], [1, "documents-list"], ["class", "document-card", 4, "ngFor", "ngForOf"], [1, "document-card"], [1, "document-header"], [1, "doc-icon"], [1, "doc-info"], [1, "doc-actions"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], [1, "no-data"], ["mat-table", "", 1, "vehicles-table", 3, "dataSource"], ["matColumnDef", "marca"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "modelo"], ["matColumnDef", "anio"], ["matColumnDef", "placa"], ["matColumnDef", "vin"], ["matColumnDef", "color"], ["matColumnDef", "kilometraje"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-row", ""], ["mat-row", ""], [1, "communications-list"], ["class", "communication-card", 4, "ngFor", "ngForOf"], [1, "communication-card"], [1, "communication-header"], [1, "comm-type"], [1, "comm-date"], [1, "communication-body"], [1, "loading-container"], ["diameter", "50"]], template: function CustomerDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, CustomerDetailComponent_div_0_Template, 132, 96, "div", 4)(1, CustomerDetailComponent_ng_template_1_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r16 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r16);
        } }, dependencies: [CommonModule, i5.NgForOf, i5.NgIf, RouterModule,
            MatButtonModule, i6.MatButton, i6.MatIconButton, MatIconModule, i7.MatIcon, MatCardModule, i8.MatCard, i8.MatCardContent, i8.MatCardHeader, i8.MatCardTitle, MatTabsModule, i9.MatTab, i9.MatTabGroup, MatChipsModule,
            MatTableModule, i10.MatTable, i10.MatHeaderCellDef, i10.MatHeaderRowDef, i10.MatColumnDef, i10.MatCellDef, i10.MatRowDef, i10.MatHeaderCell, i10.MatCell, i10.MatHeaderRow, i10.MatRow, MatTooltipModule, i11.MatTooltip, MatProgressSpinnerModule, i12.MatProgressSpinner, PdfUploadComponent, i5.DecimalPipe, i5.DatePipe, TranslatePipe], styles: ["\r\n.documents-list[_ngcontent-%COMP%] {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.document-card[_ngcontent-%COMP%] {\r\n  margin-bottom: 16px;\r\n  border-radius: var(--hm-radius-sm);\r\n  box-shadow: var(--hm-shadow);\r\n  transition: box-shadow var(--hm-transition);\r\n}\r\n\r\n.document-card[_ngcontent-%COMP%]:hover {\r\n  box-shadow: var(--hm-shadow-lg);\r\n}\r\n\r\n.document-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n}\r\n\r\n.doc-icon[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 48px;\r\n  height: 48px;\r\n  background: var(--hm-primary-soft);\r\n  border-radius: var(--hm-radius-sm);\r\n  color: var(--hm-primary);\r\n}\r\n\r\n.doc-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 24px;\r\n  width: 24px;\r\n  height: 24px;\r\n}\r\n\r\n.doc-info[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n\r\n.doc-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 4px 0;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: var(--hm-text);\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.doc-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 13px;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.doc-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n\r\n.doc-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.doc-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\r\n  color: var(--hm-primary);\r\n}\r\n\r\n.doc-actions[_ngcontent-%COMP%]   button[color=\"warn\"][_ngcontent-%COMP%]:hover {\r\n  color: var(--hm-danger);\r\n}\r\n\r\n\r\n.upload-section[_ngcontent-%COMP%] {\r\n  margin-top: 32px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid var(--hm-border);\r\n}\r\n\r\n.upload-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 16px 0;\r\n  font-size: 18px;\r\n  font-weight: 600;\r\n  color: var(--hm-text);\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CustomerDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-customer-detail', standalone: true, imports: [CommonModule,
                    RouterModule,
                    MatButtonModule,
                    MatIconModule,
                    MatCardModule,
                    MatTabsModule,
                    MatChipsModule,
                    MatTableModule,
                    MatTooltipModule,
                    TranslatePipe,
                    MatProgressSpinnerModule,
                    PdfUploadComponent], template: "<div class=\"customer-detail-container\" *ngIf=\"!isLoading; else loading\">\r\n  <div class=\"header-section\">\r\n    <div class=\"header-content\">\r\n      <button mat-button (click)=\"router.navigate(['/clientes'])\">\r\n        <mat-icon>arrow_back</mat-icon>\r\n      </button>\r\n      <h1>{{ 'Detalle del Cliente' | t }}</h1>\r\n    </div>\r\n    <button mat-raised-button color=\"primary\" (click)=\"editCustomer()\">\r\n      <mat-icon>edit</mat-icon>\r\n      {{ 'Editar' | t }}\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"customer-info-section\">\r\n    <mat-card class=\"info-card\">\r\n      <mat-card-header>\r\n        <mat-card-title>{{ 'Informaci\u00F3n Personal' | t }}</mat-card-title>\r\n      </mat-card-header>\r\n      <mat-card-content>\r\n        <div class=\"info-grid\">\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Nombre:' | t }}</label>\r\n            <span>{{ customer?.nombre }} {{ customer?.apellido }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Email:' | t }}</label>\r\n            <span>{{ customer?.email }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Tel\u00E9fono:' | t }}</label>\r\n            <span>{{ customer?.telefono }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Direcci\u00F3n:' | t }}</label>\r\n            <span>{{ customer?.direccion }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Ciudad:' | t }}</label>\r\n            <span>{{ customer?.ciudad }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'C\u00F3digo Postal:' | t }}</label>\r\n            <span>{{ customer?.codigoPostal }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Fecha de Registro:' | t }}</label>\r\n            <span>{{ customer?.fechaRegistro | date:'dd/MM/yyyy' }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Nivel de Lealtad:' | t }}</label>\r\n            <span class=\"badge\" [style.--badge]=\"getLoyaltyColor(customer?.nivelLealtad || '')\">{{ customer?.nivelLealtad | t }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Puntos de Lealtad:' | t }}</label>\r\n            <span>{{ customer?.lealtadPuntos }}</span>\r\n          </div>\r\n          <div class=\"info-item\">\r\n            <label>{{ 'Estado:' | t }}</label>\r\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(customer?.estado || '')\">{{ customer?.estado | t }}</span>\r\n          </div>\r\n        </div>\r\n        <div class=\"notes-section\" *ngIf=\"customer?.notas\">\r\n          <label>{{ 'Notas:' | t }}</label>\r\n          <p>{{ customer.notas }}</p>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n  </div>\r\n\r\n  <mat-tab-group [(selectedIndex)]=\"selectedTab\" class=\"tabs-section\">\r\n    <mat-tab [label]=\"'Documentos' | t\">\r\n      <div class=\"tab-content\">\r\n        <div class=\"tab-header\">\r\n          <h2>{{ 'Documentos del Cliente' | t }}</h2>\r\n        </div>\r\n        \r\n        <!-- Documents List -->\r\n        <div class=\"documents-list\" *ngIf=\"documents.length > 0; else noDocuments\">\r\n          <mat-card class=\"document-card\" *ngFor=\"let doc of documents\">\r\n            <div class=\"document-header\">\r\n              <div class=\"doc-icon\">\r\n                <mat-icon>description</mat-icon>\r\n              </div>\r\n              <div class=\"doc-info\">\r\n                <h3>{{ doc.originalName }}</h3>\r\n                <p>{{ doc.uploadDate | date:'dd/MM/yyyy HH:mm' }}</p>\r\n              </div>\r\n              <div class=\"doc-actions\">\r\n                <button mat-icon-button (click)=\"viewDocument(doc)\" [matTooltip]=\"'Ver' | t\">\r\n                  <mat-icon>visibility</mat-icon>\r\n                </button>\r\n                <button mat-icon-button (click)=\"downloadDocument(doc)\" [matTooltip]=\"'Descargar' | t\">\r\n                  <mat-icon>download</mat-icon>\r\n                </button>\r\n                <button mat-icon-button color=\"warn\" (click)=\"deleteDocument(doc.id!)\" [matTooltip]=\"'Eliminar' | t\">\r\n                  <mat-icon>delete</mat-icon>\r\n                </button>\r\n              </div>\r\n            </div>\r\n          </mat-card>\r\n        </div>\r\n        <ng-template #noDocuments>\r\n          <div class=\"no-data\">\r\n            <mat-icon>folder_open</mat-icon>\r\n            <p>{{ 'No hay documentos subidos' | t }}</p>\r\n          </div>\r\n        </ng-template>\r\n\r\n        <!-- PDF Upload Component -->\r\n        <div class=\"upload-section\">\r\n          <h3>{{ 'Subir Nuevo Documento' | t }}</h3>\r\n          <app-pdf-upload\r\n            (pdfUploaded)=\"onPdfUploaded($event)\"\r\n            (textExtracted)=\"onTextExtracted($event)\"\r\n          ></app-pdf-upload>\r\n        </div>\r\n      </div>\r\n    </mat-tab>\r\n\r\n    <mat-tab [label]=\"'Veh\u00EDculos' | t\">\r\n      <div class=\"tab-content\">\r\n        <div class=\"tab-header\">\r\n          <h2>{{ 'Veh\u00EDculos del Cliente' | t }}</h2>\r\n          <button mat-raised-button color=\"primary\" (click)=\"addVehicle()\">\r\n            <mat-icon>add</mat-icon>\r\n            {{ 'Agregar Veh\u00EDculo' | t }}\r\n          </button>\r\n        </div>\r\n        <mat-card *ngIf=\"vehicles.length > 0; else noVehicles\">\r\n          <table mat-table [dataSource]=\"vehicles\" class=\"vehicles-table\">\r\n            <ng-container matColumnDef=\"marca\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'Marca' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.marca }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"modelo\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'Modelo' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.modelo }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"anio\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'A\u00F1o' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.anio }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"placa\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'Placa' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.placa }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"vin\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'VIN' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.vin || '-' }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"color\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'Color' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ vehicle.color || '-' }}</td>\r\n            </ng-container>\r\n\r\n            <ng-container matColumnDef=\"kilometraje\">\r\n              <th mat-header-cell *matHeaderCellDef>{{ 'Kilometraje' | t }}</th>\r\n              <td mat-cell *matCellDef=\"let vehicle\">{{ (vehicle.kilometraje || 0) | number }} {{ 'km' | t }}</td>\r\n            </ng-container>\r\n\r\n            <tr mat-header-row *matHeaderRowDef=\"['marca', 'modelo', 'anio', 'placa', 'vin', 'color', 'kilometraje']\"></tr>\r\n            <tr mat-row *matRowDef=\"let row; columns: ['marca', 'modelo', 'anio', 'placa', 'vin', 'color', 'kilometraje']\"></tr>\r\n          </table>\r\n        </mat-card>\r\n        <ng-template #noVehicles>\r\n          <div class=\"no-data\">\r\n            <mat-icon>directions_car</mat-icon>\r\n            <p>{{ 'No hay veh\u00EDculos registrados' | t }}</p>\r\n          </div>\r\n        </ng-template>\r\n      </div>\r\n    </mat-tab>\r\n\r\n    <mat-tab [label]=\"'Historial de Comunicaciones' | t\">\r\n      <div class=\"tab-content\">\r\n        <div class=\"tab-header\">\r\n          <h2>{{ 'Historial de Comunicaciones' | t }}</h2>\r\n          <button mat-raised-button color=\"primary\" (click)=\"addCommunication()\">\r\n            <mat-icon>add</mat-icon>\r\n            {{ 'Agregar Comunicaci\u00F3n' | t }}\r\n          </button>\r\n        </div>\r\n        <div class=\"communications-list\" *ngIf=\"communications.length > 0; else noCommunications\">\r\n          <mat-card class=\"communication-card\" *ngFor=\"let comm of communications\">\r\n            <div class=\"communication-header\">\r\n              <div class=\"comm-type\">\r\n                <mat-icon>{{ getCommIcon(comm.tipo) }}</mat-icon>\r\n                <span>{{ comm.tipo | t }}</span>\r\n              </div>\r\n              <span class=\"comm-date\">{{ comm.fecha | date:'dd/MM/yyyy HH:mm' }}</span>\r\n            </div>\r\n            <div class=\"communication-body\">\r\n              <h3>{{ comm.asunto }}</h3>\r\n              <p>{{ comm.mensaje }}</p>\r\n            </div>\r\n          </mat-card>\r\n        </div>\r\n        <ng-template #noCommunications>\r\n          <div class=\"no-data\">\r\n            <mat-icon>chat</mat-icon>\r\n            <p>{{ 'No hay comunicaciones registradas' | t }}</p>\r\n          </div>\r\n        </ng-template>\r\n      </div>\r\n    </mat-tab>\r\n  </mat-tab-group>\r\n</div>\r\n\r\n<ng-template #loading>\r\n  <div class=\"loading-container\">\r\n    <mat-spinner diameter=\"50\"></mat-spinner>\r\n    <p>{{ 'Cargando informaci\u00F3n del cliente...' | t }}</p>\r\n  </div>\r\n</ng-template>\r\n", styles: ["/* Document Cards */\r\n.documents-list {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.document-card {\r\n  margin-bottom: 16px;\r\n  border-radius: var(--hm-radius-sm);\r\n  box-shadow: var(--hm-shadow);\r\n  transition: box-shadow var(--hm-transition);\r\n}\r\n\r\n.document-card:hover {\r\n  box-shadow: var(--hm-shadow-lg);\r\n}\r\n\r\n.document-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n}\r\n\r\n.doc-icon {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 48px;\r\n  height: 48px;\r\n  background: var(--hm-primary-soft);\r\n  border-radius: var(--hm-radius-sm);\r\n  color: var(--hm-primary);\r\n}\r\n\r\n.doc-icon mat-icon {\r\n  font-size: 24px;\r\n  width: 24px;\r\n  height: 24px;\r\n}\r\n\r\n.doc-info {\r\n  flex: 1;\r\n  min-width: 0;\r\n}\r\n\r\n.doc-info h3 {\r\n  margin: 0 0 4px 0;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: var(--hm-text);\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.doc-info p {\r\n  margin: 0;\r\n  font-size: 13px;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.doc-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n\r\n.doc-actions button {\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.doc-actions button:hover {\r\n  color: var(--hm-primary);\r\n}\r\n\r\n.doc-actions button[color=\"warn\"]:hover {\r\n  color: var(--hm-danger);\r\n}\r\n\r\n/* Upload Section */\r\n.upload-section {\r\n  margin-top: 32px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid var(--hm-border);\r\n}\r\n\r\n.upload-section h3 {\r\n  margin: 0 0 16px 0;\r\n  font-size: 18px;\r\n  font-weight: 600;\r\n  color: var(--hm-text);\r\n}\r\n"] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.CustomerService }, { type: i3.MatSnackBar }, { type: i4.MatDialog }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CustomerDetailComponent, { className: "CustomerDetailComponent", filePath: "app/features/cliente/components/customer-detail/customer-detail.component.ts", lineNumber: 40 }); })();
//# sourceMappingURL=customer-detail.component.js.map