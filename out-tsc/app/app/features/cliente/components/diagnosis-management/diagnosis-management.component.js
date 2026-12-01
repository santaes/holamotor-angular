import { Component, HostListener } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';
import { Validators } from '@angular/forms';
import { t } from '../../../../core/i18n/i18n';
// @ts-ignore
import Tesseract from 'tesseract.js';
// @ts-ignore
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../services/diagnosis.service";
import * as i3 from "../../services/customer.service";
import * as i4 from "../../../../core/services/storage.service";
import * as i5 from "../../../../core/services/pdf.service";
import * as i6 from "@angular/material/dialog";
import * as i7 from "@angular/material/snack-bar";
import * as i8 from "@angular/common";
import * as i9 from "@angular/material/card";
import * as i10 from "@angular/material/icon";
import * as i11 from "@angular/material/input";
import * as i12 from "@angular/material/select";
import * as i13 from "@angular/material/button";
import * as i14 from "@angular/material/progress-spinner";
import * as i15 from "@angular/material/progress-bar";
import * as i16 from "@angular/material/tooltip";
function DiagnosisManagementComponent_mat_error_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-error");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Este campo es requerido"));
} }
function DiagnosisManagementComponent_mat_option_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 29);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r1.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", c_r1.nombre, " ", c_r1.apellido);
} }
function DiagnosisManagementComponent_mat_form_field_29_mat_option_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 29);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", v_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", v_r2.marca, " ", v_r2.modelo, " (", v_r2.anio, ")");
} }
function DiagnosisManagementComponent_mat_form_field_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 9)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-select", 30)(5, "mat-option", 11);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, DiagnosisManagementComponent_mat_form_field_29_mat_option_8_Template, 2, 4, "mat-option", 12);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "Veh\u00EDculo"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 5, "Seleccionar"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.selectedVehicles);
} }
function DiagnosisManagementComponent_span_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 31);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r2.selectedFile.name);
} }
function DiagnosisManagementComponent_div_38_mat_progress_bar_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "mat-progress-bar", 35);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("value", ctx_r2.progress);
} }
function DiagnosisManagementComponent_div_38_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 32)(1, "button", 33);
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_38_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.extractText()); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "text_snippet");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(6, DiagnosisManagementComponent_div_38_mat_progress_bar_6_Template, 1, 1, "mat-progress-bar", 34);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.isProcessing);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(5, 3, "Extraer Texto"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r2.isProcessing);
} }
function DiagnosisManagementComponent_div_39_button_19_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 43);
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_39_button_19_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.printTranslation()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "print");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Imprimir"), " ");
} }
function DiagnosisManagementComponent_div_39_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 36)(1, "mat-form-field", 5)(2, "mat-label");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "mat-select", 37)(6, "mat-option", 38);
    i0.ɵɵtext(7, "English");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "mat-option", 39);
    i0.ɵɵtext(9, "Espa\u00F1ol");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "mat-option", 40);
    i0.ɵɵtext(11, "\u0420\u0443\u0441\u0441\u043A\u0438\u0439");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "mat-option", 41);
    i0.ɵɵtext(13, "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "button", 33);
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_39_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.translateText()); });
    i0.ɵɵelementStart(15, "mat-icon");
    i0.ɵɵtext(16, "translate");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(19, DiagnosisManagementComponent_div_39_button_19_Template, 5, 3, "button", 42);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 4, "Idioma de Traducci\u00F3n"));
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("disabled", ctx_r2.isTranslating);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(18, 6, "Traducir"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r2.translatedText);
} }
function DiagnosisManagementComponent_div_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 44);
    i0.ɵɵelement(1, "mat-spinner", 45);
    i0.ɵɵelementEnd();
} }
function DiagnosisManagementComponent_div_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "mat-icon");
    i0.ɵɵtext(2, "description");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay diagn\u00F3sticos guardados"));
} }
function DiagnosisManagementComponent_div_63_mat_card_1_p_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const diagnosis_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Cliente:"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", diagnosis_r8.clienteNombre);
} }
function DiagnosisManagementComponent_div_63_mat_card_1_p_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const diagnosis_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Veh\u00EDculo:"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", diagnosis_r8.vehiculoInfo);
} }
function DiagnosisManagementComponent_div_63_mat_card_1_p_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const diagnosis_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Traducido a:"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", diagnosis_r8.idiomaTraduccion);
} }
function DiagnosisManagementComponent_div_63_mat_card_1_div_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 57)(1, "p")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "p", 58);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "slice");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const diagnosis_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 2, "Texto Original:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind3(7, 4, diagnosis_r8.textoOriginal, 0, 200), "...");
} }
function DiagnosisManagementComponent_div_63_mat_card_1_div_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 57)(1, "p")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "p", 58);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "slice");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const diagnosis_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 2, "Texto Traducido:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind3(7, 4, diagnosis_r8.textoTraducido, 0, 200), "...");
} }
function DiagnosisManagementComponent_div_63_mat_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mat-card", 49)(1, "div", 50)(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 51)(5, "button", 52);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_63_mat_card_1_Template_button_click_5_listener() { const diagnosis_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.printDiagnosis(diagnosis_r8)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "print");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 53);
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_63_mat_card_1_Template_button_click_9_listener() { const diagnosis_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.viewDiagnosis(diagnosis_r8)); });
    i0.ɵɵelementStart(10, "mat-icon");
    i0.ɵɵtext(11, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 54);
    i0.ɵɵlistener("click", function DiagnosisManagementComponent_div_63_mat_card_1_Template_button_click_12_listener() { const diagnosis_r8 = i0.ɵɵrestoreView(_r7).$implicit; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.deleteDiagnosis(diagnosis_r8.id)); });
    i0.ɵɵelementStart(13, "mat-icon");
    i0.ɵɵtext(14, "delete");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(15, "div", 55)(16, "p")(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(20);
    i0.ɵɵpipe(21, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(22, DiagnosisManagementComponent_div_63_mat_card_1_p_22_Template, 5, 4, "p", 7)(23, DiagnosisManagementComponent_div_63_mat_card_1_p_23_Template, 5, 4, "p", 7)(24, DiagnosisManagementComponent_div_63_mat_card_1_p_24_Template, 5, 4, "p", 7);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(25, DiagnosisManagementComponent_div_63_mat_card_1_div_25_Template, 8, 8, "div", 56)(26, DiagnosisManagementComponent_div_63_mat_card_1_div_26_Template, 8, 8, "div", 56);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const diagnosis_r8 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(diagnosis_r8.titulo);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 9, "Imprimir"));
    i0.ɵɵadvance(13);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 11, "Fecha:"));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(21, 13, diagnosis_r8.fecha, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", diagnosis_r8.clienteNombre);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", diagnosis_r8.vehiculoInfo);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", diagnosis_r8.idiomaTraduccion);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", diagnosis_r8.textoOriginal);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", diagnosis_r8.textoTraducido);
} }
function DiagnosisManagementComponent_div_63_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47);
    i0.ɵɵtemplate(1, DiagnosisManagementComponent_div_63_mat_card_1_Template, 27, 16, "mat-card", 48);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.diagnoses);
} }
function DiagnosisManagementComponent_div_64_span_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00A0\u00B7\u00A0 ", ctx_r2.diagnosisToPrint.clienteNombre);
} }
function DiagnosisManagementComponent_div_64_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" \u00A0\u00B7\u00A0 ", ctx_r2.diagnosisToPrint.vehiculoInfo);
} }
function DiagnosisManagementComponent_div_64_section_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 64)(1, "h2", 65);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 66);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Texto Original"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r2.diagnosisToPrint.textoOriginal);
} }
function DiagnosisManagementComponent_div_64_section_12_span_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 68);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "uppercase");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("(", i0.ɵɵpipeBind1(2, 1, ctx_r2.diagnosisToPrint.idiomaTraduccion), ")");
} }
function DiagnosisManagementComponent_div_64_section_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 64)(1, "h2", 65);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵtemplate(4, DiagnosisManagementComponent_div_64_section_12_span_4_Template, 3, 3, "span", 67);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 66);
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(3, 3, "Texto Traducido"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.idiomaTraduccion);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.diagnosisToPrint.textoTraducido);
} }
function DiagnosisManagementComponent_div_64_section_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "section", 64)(1, "h2", 65);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 66);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Notas"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r2.diagnosisToPrint.notas);
} }
function DiagnosisManagementComponent_div_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 59)(1, "div", 60)(2, "h1", 61);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 62)(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵpipe(8, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(9, DiagnosisManagementComponent_div_64_span_9_Template, 2, 1, "span", 7)(10, DiagnosisManagementComponent_div_64_span_10_Template, 2, 1, "span", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(11, DiagnosisManagementComponent_div_64_section_11_Template, 6, 4, "section", 63)(12, DiagnosisManagementComponent_div_64_section_12_Template, 7, 5, "section", 63)(13, DiagnosisManagementComponent_div_64_section_13_Template, 6, 4, "section", 63);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r2.diagnosisToPrint.titulo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(7, 8, "Fecha"), ": ", i0.ɵɵpipeBind2(8, 10, ctx_r2.diagnosisToPrint.fecha, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.clienteNombre);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.vehiculoInfo);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.textoOriginal);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.textoTraducido);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r2.diagnosisToPrint.notas);
} }
export class DiagnosisManagementComponent {
    fb;
    diagnosisService;
    customerService;
    storageService;
    pdfService;
    dialog;
    snackBar;
    diagnoses = [];
    customers = [];
    selectedVehicles = [];
    isLoading = true;
    diagnosisForm;
    selectedFile = null;
    isUploading = false;
    isProcessing = false;
    isTranslating = false;
    progress = 0;
    extractedText = '';
    translatedText = '';
    selectedTargetLang = 'en';
    diagnosisToPrint = null;
    constructor(fb, diagnosisService, customerService, storageService, pdfService, dialog, snackBar) {
        this.fb = fb;
        this.diagnosisService = diagnosisService;
        this.customerService = customerService;
        this.storageService = storageService;
        this.pdfService = pdfService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.diagnosisForm = this.createForm();
    }
    ngOnInit() {
        this.loadDiagnoses();
        this.loadCustomers();
        this.setupCustomerPicker();
    }
    createForm() {
        return this.fb.group({
            titulo: ['', [Validators.required, Validators.minLength(2)]],
            clienteId: [''],
            vehiculoId: [''],
            notas: [''],
            idiomaTraduccion: ['en']
        });
    }
    loadDiagnoses() {
        this.diagnosisService.getDiagnoses().subscribe({
            next: (diagnoses) => {
                this.diagnoses = diagnoses;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading diagnoses:', error);
                this.snackBar.open(t('Error al cargar diagnósticos'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    loadCustomers() {
        this.customers = this.storageService.getItem('customers') || [];
    }
    setupCustomerPicker() {
        this.diagnosisForm.get('clienteId')?.valueChanges.subscribe(clientId => {
            const customer = this.customers.find(c => c.id === +clientId);
            this.selectedVehicles = customer?.vehiculos || [];
            this.diagnosisForm.patchValue({ vehiculoId: '' }, { emitEvent: false });
        });
    }
    onFileSelected(event) {
        const input = event.target;
        if (input.files && input.files[0]) {
            const file = input.files[0];
            if (file.type !== 'application/pdf') {
                this.snackBar.open(t('Por favor seleccione un archivo PDF'), t('Cerrar'), { duration: 3000 });
                return;
            }
            this.selectedFile = file;
        }
    }
    triggerFileInput() {
        const input = document.getElementById('pdfInput');
        if (input) {
            input.click();
        }
    }
    async extractText() {
        if (!this.selectedFile)
            return;
        this.isProcessing = true;
        this.progress = 0;
        try {
            // Set up pdf.js worker for v6 legacy build
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/6.5.438/pdf.worker.min.mjs';
            // Load PDF
            const arrayBuffer = await this.selectedFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';
            const totalPages = pdf.numPages;
            for (let i = 1; i <= totalPages; i++) {
                const page = await pdf.getPage(i);
                const scale = 2.0;
                const viewport = page.getViewport({ scale });
                // Create canvas
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');
                if (!context) {
                    throw new Error('Could not get canvas context');
                }
                canvas.height = viewport.height;
                canvas.width = viewport.width;
                // Render page to canvas (pdf.js v6 API)
                const renderContext = {
                    canvas: canvas,
                    viewport: viewport
                };
                await page.render(renderContext).promise;
                // Convert canvas to image blob
                const blob = await new Promise((resolve) => {
                    canvas.toBlob((blob) => resolve(blob), 'image/png');
                });
                // Extract text from image using Tesseract
                const result = await Tesseract.recognize(blob, 'eng+spa', {
                    logger: (m) => {
                        if (m.status === 'recognizing text') {
                            const overallProgress = ((i - 1) / totalPages) * 100 + (m.progress * 100 / totalPages);
                            this.progress = Math.round(overallProgress);
                        }
                    }
                });
                fullText += result.data.text + '\n\n';
            }
            this.extractedText = fullText.trim();
            this.isProcessing = false;
            this.snackBar.open(t('Texto extraído exitosamente'), t('Cerrar'), { duration: 3000 });
        }
        catch (error) {
            this.isProcessing = false;
            console.error('OCR error:', error);
            this.snackBar.open(t('Error al extraer texto'), t('Cerrar'), { duration: 3000 });
        }
    }
    translateText() {
        if (!this.extractedText)
            return;
        const targetLang = this.diagnosisForm.get('idiomaTraduccion')?.value || 'en';
        this.isTranslating = true;
        this.pdfService.translateText(this.extractedText, 'auto', targetLang).subscribe({
            next: (result) => {
                this.translatedText = result.translatedText;
                this.isTranslating = false;
                this.snackBar.open(t('Texto traducido exitosamente'), t('Cerrar'), { duration: 3000 });
            },
            error: (error) => {
                this.isTranslating = false;
                console.error('Translation error:', error);
                this.snackBar.open(t('Error al traducir texto'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    async saveDiagnosis() {
        if (!this.selectedFile || !this.diagnosisForm.valid) {
            this.snackBar.open(t('Por favor complete todos los campos requeridos'), t('Cerrar'), { duration: 3000 });
            return;
        }
        this.isUploading = true;
        try {
            // Upload PDF first
            const uploadResult = await this.pdfService.uploadPdf(this.selectedFile).toPromise();
            if (!uploadResult) {
                this.isUploading = false;
                this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
                return;
            }
            const formValue = this.diagnosisForm.value;
            const customer = this.customers.find(c => c.id === +formValue.clienteId);
            // Vehicles only exist within a customer — ignore a stale vehiculoId
            // when no customer is selected, otherwise it collides with other cars.
            const vehicle = formValue.clienteId
                ? this.selectedVehicles.find(v => v.id === +formValue.vehiculoId)
                : undefined;
            const diagnosis = {
                fecha: new Date(),
                titulo: formValue.titulo,
                pdfFilename: uploadResult.filename,
                pdfUrl: uploadResult.url,
                textoOriginal: this.extractedText,
                textoTraducido: this.translatedText || undefined,
                idiomaOriginal: 'auto',
                idiomaTraduccion: this.translatedText ? formValue.idiomaTraduccion : undefined,
                notas: formValue.notas,
                clienteId: formValue.clienteId ? +formValue.clienteId : undefined,
                clienteNombre: customer ? `${customer.nombre} ${customer.apellido}` : undefined,
                vehiculoId: vehicle ? vehicle.id : undefined,
                vehiculoInfo: vehicle ? `${vehicle.marca} ${vehicle.modelo} (${vehicle.anio})` : undefined,
                vehiculoPlaca: vehicle?.placa
            };
            this.diagnosisService.createDiagnosis(diagnosis).subscribe({
                next: () => {
                    this.isUploading = false;
                    this.snackBar.open(t('Diagnóstico guardado exitosamente'), t('Cerrar'), { duration: 3000 });
                    this.resetForm();
                    this.loadDiagnoses();
                },
                error: (error) => {
                    this.isUploading = false;
                    console.error('Error saving diagnosis:', error);
                    this.snackBar.open(t('Error al guardar diagnóstico'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
        catch (error) {
            this.isUploading = false;
            console.error('Upload error:', error);
            this.snackBar.open(t('Error al subir PDF'), t('Cerrar'), { duration: 3000 });
        }
    }
    resetForm() {
        this.diagnosisForm.reset();
        this.selectedFile = null;
        this.extractedText = '';
        this.translatedText = '';
        this.progress = 0;
        this.selectedVehicles = [];
    }
    deleteDiagnosis(id) {
        this.diagnosisService.deleteDiagnosis(id).subscribe({
            next: () => {
                this.snackBar.open(t('Diagnóstico eliminado'), t('Cerrar'), { duration: 3000 });
                this.loadDiagnoses();
            },
            error: (error) => {
                console.error('Error deleting diagnosis:', error);
                this.snackBar.open(t('Error al eliminar diagnóstico'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    printDiagnosis(diagnosis) {
        this.diagnosisToPrint = diagnosis;
        // Let Angular render the printable block before opening the print dialog
        setTimeout(() => window.print(), 50);
    }
    printTranslation() {
        if (!this.translatedText)
            return;
        const formValue = this.diagnosisForm.value;
        const customer = this.customers.find(c => c.id === +formValue.clienteId);
        const vehicle = formValue.clienteId
            ? this.selectedVehicles.find(v => v.id === +formValue.vehiculoId)
            : undefined;
        this.diagnosisToPrint = {
            fecha: new Date(),
            titulo: formValue.titulo || 'Diagnóstico',
            pdfFilename: '',
            pdfUrl: '',
            textoOriginal: this.extractedText,
            textoTraducido: this.translatedText,
            idiomaOriginal: 'auto',
            idiomaTraduccion: formValue.idiomaTraduccion,
            notas: formValue.notas,
            clienteNombre: customer ? `${customer.nombre} ${customer.apellido || ''}`.trim() : undefined,
            vehiculoInfo: vehicle ? `${vehicle.marca} ${vehicle.modelo} (${vehicle.anio})` : undefined
        };
        setTimeout(() => window.print(), 50);
    }
    onAfterPrint() {
        this.diagnosisToPrint = null;
    }
    viewDiagnosis(diagnosis) {
        // Could open a dialog to view the diagnosis details
        window.open(diagnosis.pdfUrl, '_blank');
    }
    static ɵfac = function DiagnosisManagementComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DiagnosisManagementComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.DiagnosisService), i0.ɵɵdirectiveInject(i3.CustomerService), i0.ɵɵdirectiveInject(i4.StorageService), i0.ɵɵdirectiveInject(i5.PdfService), i0.ɵɵdirectiveInject(i6.MatDialog), i0.ɵɵdirectiveInject(i7.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DiagnosisManagementComponent, selectors: [["app-diagnosis-management"]], hostBindings: function DiagnosisManagementComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("afterprint", function DiagnosisManagementComponent_afterprint_HostBindingHandler() { return ctx.onAfterPrint(); }, i0.ɵɵresolveWindow);
        } }, decls: 65, vars: 44, consts: [[1, "diagnosis-management-container"], [1, "header-section"], [1, "content-grid"], [1, "upload-card"], [3, "formGroup"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "titulo", "required", ""], [4, "ngIf"], [1, "form-row"], ["appearance", "outline"], ["formControlName", "clienteId"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["appearance", "outline", 4, "ngIf"], [1, "upload-section"], ["type", "file", "id", "pdfInput", "accept", ".pdf", 2, "display", "none", 3, "change"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["class", "file-name", 4, "ngIf"], ["class", "action-buttons", 4, "ngIf"], ["class", "translation-section", 4, "ngIf"], ["matInput", "", "formControlName", "notas", "rows", "3"], [1, "form-actions"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"], [1, "list-card"], ["class", "loading-container", 4, "ngIf"], ["class", "no-data", 4, "ngIf"], ["class", "diagnoses-list", 4, "ngIf"], ["class", "printable-diagnosis", 4, "ngIf"], [3, "value"], ["formControlName", "vehiculoId"], [1, "file-name"], [1, "action-buttons"], ["mat-stroked-button", "", 3, "click", "disabled"], ["mode", "determinate", 3, "value", 4, "ngIf"], ["mode", "determinate", 3, "value"], [1, "translation-section"], ["formControlName", "idiomaTraduccion"], ["value", "en"], ["value", "es"], ["value", "ru"], ["value", "uk"], ["mat-stroked-button", "", 3, "click", 4, "ngIf"], ["mat-stroked-button", "", 3, "click"], [1, "loading-container"], ["diameter", "40"], [1, "no-data"], [1, "diagnoses-list"], ["class", "diagnosis-card", 4, "ngFor", "ngForOf"], [1, "diagnosis-card"], [1, "diagnosis-header"], [1, "diagnosis-actions"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", 3, "click"], ["mat-icon-button", "", "color", "warn", 3, "click"], [1, "diagnosis-info"], ["class", "diagnosis-preview", 4, "ngIf"], [1, "diagnosis-preview"], [1, "text-preview"], [1, "printable-diagnosis"], [1, "print-header"], [1, "print-title"], [1, "print-meta"], ["class", "print-section", 4, "ngIf"], [1, "print-section"], [1, "print-section-title"], [1, "print-text"], ["class", "print-lang", 4, "ngIf"], [1, "print-lang"]], template: function DiagnosisManagementComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(5, "div", 2)(6, "mat-card", 3)(7, "mat-card-header")(8, "mat-card-title");
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "mat-card-content")(12, "form", 4)(13, "mat-form-field", 5)(14, "mat-label");
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(17, "input", 6);
            i0.ɵɵtemplate(18, DiagnosisManagementComponent_mat_error_18_Template, 3, 3, "mat-error", 7);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "div", 8)(20, "mat-form-field", 9)(21, "mat-label");
            i0.ɵɵtext(22);
            i0.ɵɵpipe(23, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "mat-select", 10)(25, "mat-option", 11);
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(28, DiagnosisManagementComponent_mat_option_28_Template, 2, 3, "mat-option", 12);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(29, DiagnosisManagementComponent_mat_form_field_29_Template, 9, 7, "mat-form-field", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "div", 14)(31, "input", 15);
            i0.ɵɵlistener("change", function DiagnosisManagementComponent_Template_input_change_31_listener($event) { return ctx.onFileSelected($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "button", 16);
            i0.ɵɵlistener("click", function DiagnosisManagementComponent_Template_button_click_32_listener() { return ctx.triggerFileInput(); });
            i0.ɵɵelementStart(33, "mat-icon");
            i0.ɵɵtext(34, "upload_file");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(37, DiagnosisManagementComponent_span_37_Template, 2, 1, "span", 17);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(38, DiagnosisManagementComponent_div_38_Template, 7, 5, "div", 18)(39, DiagnosisManagementComponent_div_39_Template, 20, 8, "div", 19);
            i0.ɵɵelementStart(40, "mat-form-field", 5)(41, "mat-label");
            i0.ɵɵtext(42);
            i0.ɵɵpipe(43, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(44, "textarea", 20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(45, "div", 21)(46, "button", 22);
            i0.ɵɵlistener("click", function DiagnosisManagementComponent_Template_button_click_46_listener() { return ctx.resetForm(); });
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "button", 23);
            i0.ɵɵlistener("click", function DiagnosisManagementComponent_Template_button_click_49_listener() { return ctx.saveDiagnosis(); });
            i0.ɵɵelementStart(50, "mat-icon");
            i0.ɵɵtext(51, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(52);
            i0.ɵɵpipe(53, "t");
            i0.ɵɵpipe(54, "t");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(55, "mat-card", 24)(56, "mat-card-header")(57, "mat-card-title");
            i0.ɵɵtext(58);
            i0.ɵɵpipe(59, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(60, "mat-card-content");
            i0.ɵɵtemplate(61, DiagnosisManagementComponent_div_61_Template, 2, 0, "div", 25)(62, DiagnosisManagementComponent_div_62_Template, 6, 3, "div", 26)(63, DiagnosisManagementComponent_div_63_Template, 2, 1, "div", 27);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(64, DiagnosisManagementComponent_div_64_Template, 14, 13, "div", 28);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            let tmp_4_0;
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 22, "Gesti\u00F3n de Diagn\u00F3sticos"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 24, "Nuevo Diagn\u00F3stico"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.diagnosisForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 26, "T\u00EDtulo"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", (tmp_4_0 = ctx.diagnosisForm.get("titulo")) == null ? null : tmp_4_0.hasError("required"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 28, "Cliente"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 30, "Seleccionar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.customers);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.selectedVehicles.length > 0);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(36, 32, "Seleccionar PDF"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.selectedFile);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.selectedFile);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.extractedText);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 34, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 36, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.selectedFile || ctx.diagnosisForm.invalid || ctx.isUploading);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isUploading ? i0.ɵɵpipeBind1(53, 38, "Guardando...") : i0.ɵɵpipeBind1(54, 40, "Guardar"), " ");
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(59, 42, "Diagn\u00F3sticos Guardados"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading && ctx.diagnoses.length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading && ctx.diagnoses.length > 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.diagnosisToPrint);
        } }, dependencies: [CommonModule, i8.NgForOf, i8.NgIf, MatCardModule, i9.MatCard, i9.MatCardContent, i9.MatCardHeader, i9.MatCardTitle, MatIconModule, i10.MatIcon, MatFormFieldModule, i11.MatFormField, i11.MatLabel, i11.MatError, MatInputModule, i11.MatInput, MatSelectModule, i12.MatSelect, i12.MatOption, MatButtonModule, i13.MatButton, i13.MatIconButton, MatProgressSpinnerModule, i14.MatProgressSpinner, MatProgressBarModule, i15.MatProgressBar, MatTooltipModule, i16.MatTooltip, ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.FormGroupDirective, i1.FormControlName, i8.UpperCasePipe, i8.SlicePipe, i8.DatePipe, TranslatePipe], styles: ["\n.diagnosis-management-container[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n\n.content-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n\n@media (max-width: 1200px) {\n  .content-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n\n\n.upload-section[_ngcontent-%COMP%] {\n  margin: 20px 0;\n  display: flex;\n  align-items: center;\n  gap: 15px;\n}\n\n.file-name[_ngcontent-%COMP%] {\n  font-size: 0.9em;\n  color: var(--hm-text-2);\n}\n\n\n.translation-section[_ngcontent-%COMP%] {\n  margin: 15px 0;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n\n.diagnoses-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n}\n\n.diagnosis-card[_ngcontent-%COMP%] {\n  padding: 15px;\n}\n\n.diagnosis-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n\n.diagnosis-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1em;\n  font-weight: 600;\n  color: var(--hm-text);\n}\n\n.diagnosis-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 5px;\n}\n\n.diagnosis-info[_ngcontent-%COMP%] {\n  margin-bottom: 10px;\n  font-size: 0.9em;\n  color: var(--hm-text-2);\n}\n\n.diagnosis-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 5px 0;\n}\n\n.diagnosis-preview[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  padding: 16px;\n  background: #f8fafc;\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius-sm);\n}\n\n.diagnosis-preview[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 5px 0;\n}\n\n.text-preview[_ngcontent-%COMP%] {\n  font-size: 0.85em;\n  color: var(--hm-text-2);\n  line-height: 1.6;\n  white-space: pre-wrap;\n}\n\n\n.printable-diagnosis[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.print-header[_ngcontent-%COMP%] {\n  margin-bottom: 24px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #333;\n}\n\n.print-title[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  margin: 0 0 6px;\n  color: #111;\n}\n\n.print-meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #444;\n}\n\n.print-section[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n\n.print-section-title[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #333;\n  margin: 0 0 10px;\n  padding-bottom: 4px;\n  border-bottom: 1px solid #ccc;\n}\n\n.print-lang[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: #666;\n}\n\n.print-text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  line-height: 1.7;\n  color: #222;\n  white-space: pre-wrap;\n  word-wrap: break-word;\n}\n\n@media print {\n  .diagnosis-management-container[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n\n  .header-section[_ngcontent-%COMP%], \n   .content-grid[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n\n  .printable-diagnosis[_ngcontent-%COMP%] {\n    display: block !important;\n  }\n\n  .print-section[_ngcontent-%COMP%] {\n    page-break-inside: auto;\n  }\n\n  .print-section-title[_ngcontent-%COMP%] {\n    page-break-after: avoid;\n  }\n\n  .print-text[_ngcontent-%COMP%] {\n    page-break-inside: auto;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DiagnosisManagementComponent, [{
        type: Component,
        args: [{ selector: 'app-diagnosis-management', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatButtonModule,
                    MatProgressSpinnerModule,
                    MatProgressBarModule,
                    MatTooltipModule, TranslatePipe, ReactiveFormsModule], template: "<div class=\"diagnosis-management-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Gesti\u00F3n de Diagn\u00F3sticos' | t }}</h1>\n  </div>\n\n  <div class=\"content-grid\">\n    <!-- Upload Form -->\n    <mat-card class=\"upload-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Nuevo Diagn\u00F3stico' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <form [formGroup]=\"diagnosisForm\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'T\u00EDtulo' | t }}</mat-label>\n            <input matInput formControlName=\"titulo\" required>\n            <mat-error *ngIf=\"diagnosisForm.get('titulo')?.hasError('required')\">{{ 'Este campo es requerido' | t }}</mat-error>\n          </mat-form-field>\n\n          <div class=\"form-row\">\n            <mat-form-field appearance=\"outline\">\n              <mat-label>{{ 'Cliente' | t }}</mat-label>\n              <mat-select formControlName=\"clienteId\">\n                <mat-option value=\"\">{{ 'Seleccionar' | t }}</mat-option>\n                <mat-option *ngFor=\"let c of customers\" [value]=\"c.id\">{{ c.nombre }} {{ c.apellido }}</mat-option>\n              </mat-select>\n            </mat-form-field>\n\n            <mat-form-field appearance=\"outline\" *ngIf=\"selectedVehicles.length > 0\">\n              <mat-label>{{ 'Veh\u00EDculo' | t }}</mat-label>\n              <mat-select formControlName=\"vehiculoId\">\n                <mat-option value=\"\">{{ 'Seleccionar' | t }}</mat-option>\n                <mat-option *ngFor=\"let v of selectedVehicles\" [value]=\"v.id\">{{ v.marca }} {{ v.modelo }} ({{ v.anio }})</mat-option>\n              </mat-select>\n            </mat-form-field>\n          </div>\n\n          <div class=\"upload-section\">\n            <input type=\"file\" id=\"pdfInput\" (change)=\"onFileSelected($event)\" accept=\".pdf\" style=\"display: none;\">\n            <button mat-raised-button color=\"primary\" (click)=\"triggerFileInput()\">\n              <mat-icon>upload_file</mat-icon>\n              {{ 'Seleccionar PDF' | t }}\n            </button>\n            <span *ngIf=\"selectedFile\" class=\"file-name\">{{ selectedFile.name }}</span>\n          </div>\n\n          <div class=\"action-buttons\" *ngIf=\"selectedFile\">\n            <button mat-stroked-button (click)=\"extractText()\" [disabled]=\"isProcessing\">\n              <mat-icon>text_snippet</mat-icon>\n              {{ 'Extraer Texto' | t }}\n            </button>\n            <mat-progress-bar *ngIf=\"isProcessing\" mode=\"determinate\" [value]=\"progress\"></mat-progress-bar>\n          </div>\n\n          <div class=\"translation-section\" *ngIf=\"extractedText\">\n            <mat-form-field appearance=\"outline\" class=\"full-width\">\n              <mat-label>{{ 'Idioma de Traducci\u00F3n' | t }}</mat-label>\n              <mat-select formControlName=\"idiomaTraduccion\">\n                <mat-option value=\"en\">English</mat-option>\n                <mat-option value=\"es\">Espa\u00F1ol</mat-option>\n                <mat-option value=\"ru\">\u0420\u0443\u0441\u0441\u043A\u0438\u0439</mat-option>\n                <mat-option value=\"uk\">\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430</mat-option>\n              </mat-select>\n            </mat-form-field>\n\n            <button mat-stroked-button (click)=\"translateText()\" [disabled]=\"isTranslating\">\n              <mat-icon>translate</mat-icon>\n              {{ 'Traducir' | t }}\n            </button>\n            <button mat-stroked-button *ngIf=\"translatedText\" (click)=\"printTranslation()\">\n              <mat-icon>print</mat-icon>\n              {{ 'Imprimir' | t }}\n            </button>\n          </div>\n\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Notas' | t }}</mat-label>\n            <textarea matInput formControlName=\"notas\" rows=\"3\"></textarea>\n          </mat-form-field>\n\n          <div class=\"form-actions\">\n            <button mat-button (click)=\"resetForm()\">{{ 'Cancelar' | t }}</button>\n            <button mat-raised-button color=\"primary\" (click)=\"saveDiagnosis()\" [disabled]=\"!selectedFile || diagnosisForm.invalid || isUploading\">\n              <mat-icon>save</mat-icon>\n              {{ isUploading ? ('Guardando...' | t) : ('Guardar' | t) }}\n            </button>\n          </div>\n        </form>\n      </mat-card-content>\n    </mat-card>\n\n    <!-- Diagnoses List -->\n    <mat-card class=\"list-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Diagn\u00F3sticos Guardados' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div *ngIf=\"isLoading\" class=\"loading-container\">\n          <mat-spinner diameter=\"40\"></mat-spinner>\n        </div>\n        <div *ngIf=\"!isLoading && diagnoses.length === 0\" class=\"no-data\">\n          <mat-icon>description</mat-icon>\n          <p>{{ 'No hay diagn\u00F3sticos guardados' | t }}</p>\n        </div>\n        <div class=\"diagnoses-list\" *ngIf=\"!isLoading && diagnoses.length > 0\">\n          <mat-card class=\"diagnosis-card\" *ngFor=\"let diagnosis of diagnoses\">\n            <div class=\"diagnosis-header\">\n              <h3>{{ diagnosis.titulo }}</h3>\n              <div class=\"diagnosis-actions\">\n                <button mat-icon-button (click)=\"printDiagnosis(diagnosis)\" [matTooltip]=\"'Imprimir' | t\">\n                  <mat-icon>print</mat-icon>\n                </button>\n                <button mat-icon-button (click)=\"viewDiagnosis(diagnosis)\">\n                  <mat-icon>visibility</mat-icon>\n                </button>\n                <button mat-icon-button color=\"warn\" (click)=\"deleteDiagnosis(diagnosis.id!)\">\n                  <mat-icon>delete</mat-icon>\n                </button>\n              </div>\n            </div>\n            <div class=\"diagnosis-info\">\n              <p><strong>{{ 'Fecha:' | t }}</strong> {{ diagnosis.fecha | date:'dd/MM/yyyy HH:mm' }}</p>\n              <p *ngIf=\"diagnosis.clienteNombre\"><strong>{{ 'Cliente:' | t }}</strong> {{ diagnosis.clienteNombre }}</p>\n              <p *ngIf=\"diagnosis.vehiculoInfo\"><strong>{{ 'Veh\u00EDculo:' | t }}</strong> {{ diagnosis.vehiculoInfo }}</p>\n              <p *ngIf=\"diagnosis.idiomaTraduccion\"><strong>{{ 'Traducido a:' | t }}</strong> {{ diagnosis.idiomaTraduccion }}</p>\n            </div>\n            <div class=\"diagnosis-preview\" *ngIf=\"diagnosis.textoOriginal\">\n              <p><strong>{{ 'Texto Original:' | t }}</strong></p>\n              <p class=\"text-preview\">{{ diagnosis.textoOriginal | slice:0:200 }}...</p>\n            </div>\n            <div class=\"diagnosis-preview\" *ngIf=\"diagnosis.textoTraducido\">\n              <p><strong>{{ 'Texto Traducido:' | t }}</strong></p>\n              <p class=\"text-preview\">{{ diagnosis.textoTraducido | slice:0:200 }}...</p>\n            </div>\n          </mat-card>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <!-- Printable diagnosis document (visible only when printing) -->\n  <div class=\"printable-diagnosis\" *ngIf=\"diagnosisToPrint\">\n    <div class=\"print-header\">\n      <h1 class=\"print-title\">{{ diagnosisToPrint.titulo }}</h1>\n      <div class=\"print-meta\">\n        <span>{{ 'Fecha' | t }}: {{ diagnosisToPrint.fecha | date:'dd/MM/yyyy HH:mm' }}</span>\n        <span *ngIf=\"diagnosisToPrint.clienteNombre\"> &nbsp;\u00B7&nbsp; {{ diagnosisToPrint.clienteNombre }}</span>\n        <span *ngIf=\"diagnosisToPrint.vehiculoInfo\"> &nbsp;\u00B7&nbsp; {{ diagnosisToPrint.vehiculoInfo }}</span>\n      </div>\n    </div>\n\n    <section class=\"print-section\" *ngIf=\"diagnosisToPrint.textoOriginal\">\n      <h2 class=\"print-section-title\">{{ 'Texto Original' | t }}</h2>\n      <div class=\"print-text\">{{ diagnosisToPrint.textoOriginal }}</div>\n    </section>\n\n    <section class=\"print-section\" *ngIf=\"diagnosisToPrint.textoTraducido\">\n      <h2 class=\"print-section-title\">\n        {{ 'Texto Traducido' | t }}\n        <span class=\"print-lang\" *ngIf=\"diagnosisToPrint.idiomaTraduccion\">({{ diagnosisToPrint.idiomaTraduccion | uppercase }})</span>\n      </h2>\n      <div class=\"print-text\">{{ diagnosisToPrint.textoTraducido }}</div>\n    </section>\n\n    <section class=\"print-section\" *ngIf=\"diagnosisToPrint.notas\">\n      <h2 class=\"print-section-title\">{{ 'Notas' | t }}</h2>\n      <div class=\"print-text\">{{ diagnosisToPrint.notas }}</div>\n    </section>\n  </div>\n</div>\n", styles: ["/* Diagnosis-specific layout */\n.diagnosis-management-container {\n  padding: 20px;\n}\n\n.content-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n}\n\n@media (max-width: 1200px) {\n  .content-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n/* Upload section */\n.upload-section {\n  margin: 20px 0;\n  display: flex;\n  align-items: center;\n  gap: 15px;\n}\n\n.file-name {\n  font-size: 0.9em;\n  color: var(--hm-text-2);\n}\n\n/* Translation section */\n.translation-section {\n  margin: 15px 0;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n/* Diagnoses list */\n.diagnoses-list {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n}\n\n.diagnosis-card {\n  padding: 15px;\n}\n\n.diagnosis-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 10px;\n}\n\n.diagnosis-header h3 {\n  margin: 0;\n  font-size: 1.1em;\n  font-weight: 600;\n  color: var(--hm-text);\n}\n\n.diagnosis-actions {\n  display: flex;\n  gap: 5px;\n}\n\n.diagnosis-info {\n  margin-bottom: 10px;\n  font-size: 0.9em;\n  color: var(--hm-text-2);\n}\n\n.diagnosis-info p {\n  margin: 5px 0;\n}\n\n.diagnosis-preview {\n  margin-top: 10px;\n  padding: 16px;\n  background: #f8fafc;\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius-sm);\n}\n\n.diagnosis-preview p {\n  margin: 5px 0;\n}\n\n.text-preview {\n  font-size: 0.85em;\n  color: var(--hm-text-2);\n  line-height: 1.6;\n  white-space: pre-wrap;\n}\n\n/* ---------- Printable diagnosis ---------- */\n.printable-diagnosis {\n  display: none;\n}\n\n.print-header {\n  margin-bottom: 24px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid #333;\n}\n\n.print-title {\n  font-size: 22px;\n  font-weight: 700;\n  margin: 0 0 6px;\n  color: #111;\n}\n\n.print-meta {\n  font-size: 12px;\n  color: #444;\n}\n\n.print-section {\n  margin-bottom: 28px;\n}\n\n.print-section-title {\n  font-size: 14px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  color: #333;\n  margin: 0 0 10px;\n  padding-bottom: 4px;\n  border-bottom: 1px solid #ccc;\n}\n\n.print-lang {\n  font-weight: 400;\n  color: #666;\n}\n\n.print-text {\n  font-size: 12px;\n  line-height: 1.7;\n  color: #222;\n  white-space: pre-wrap;\n  word-wrap: break-word;\n}\n\n@media print {\n  .diagnosis-management-container {\n    padding: 0;\n  }\n\n  .header-section,\n  .content-grid {\n    display: none !important;\n  }\n\n  .printable-diagnosis {\n    display: block !important;\n  }\n\n  .print-section {\n    page-break-inside: auto;\n  }\n\n  .print-section-title {\n    page-break-after: avoid;\n  }\n\n  .print-text {\n    page-break-inside: auto;\n  }\n}\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.DiagnosisService }, { type: i3.CustomerService }, { type: i4.StorageService }, { type: i5.PdfService }, { type: i6.MatDialog }, { type: i7.MatSnackBar }], { onAfterPrint: [{
            type: HostListener,
            args: ['window:afterprint']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DiagnosisManagementComponent, { className: "DiagnosisManagementComponent", filePath: "app/features/cliente/components/diagnosis-management/diagnosis-management.component.ts", lineNumber: 44 }); })();
//# sourceMappingURL=diagnosis-management.component.js.map