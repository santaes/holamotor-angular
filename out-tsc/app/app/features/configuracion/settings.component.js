import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { Validators } from '@angular/forms';
import { CURRENCIES } from '../../core/services/settings.service';
import { LANGUAGES, currentLang, setLang, t } from '../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../core/services/settings.service";
import * as i3 from "../../core/services/storage.service";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/common";
import * as i6 from "@angular/material/card";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/input";
import * as i9 from "@angular/material/select";
import * as i10 from "@angular/material/slide-toggle";
import * as i11 from "@angular/material/button";
function SettingsComponent_small_17_ng_container_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" \u00B7 ", i0.ɵɵpipeBind1(2, 2, "Tiempo activo"), ": ", ctx_r1.uptimeLabel);
} }
function SettingsComponent_small_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵtemplate(3, SettingsComponent_small_17_ng_container_3_Template, 3, 4, "ng-container", 5);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(2, 2, "Los cambios se guardan en el servidor y se aplican en todos los dispositivos."), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.serverUptime !== null);
} }
function SettingsComponent_mat_option_67_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const l_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", l_r3.code);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(l_r3.label);
} }
function SettingsComponent_mat_option_76_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 37);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r4);
} }
export class SettingsComponent {
    fb;
    settings;
    storage;
    snackBar;
    cdr;
    form;
    currencies = CURRENCIES;
    languages = LANGUAGES;
    language = currentLang;
    serverMode = false;
    serverUptime = null;
    constructor(fb, settings, storage, snackBar, cdr) {
        this.fb = fb;
        this.settings = settings;
        this.storage = storage;
        this.snackBar = snackBar;
        this.cdr = cdr;
        const s = settings.value;
        this.form = this.fb.group({
            workshopName: [s.workshopName],
            address: [s.address],
            phone: [s.phone],
            email: [s.email, Validators.email],
            taxId: [s.taxId],
            currency: [s.currency, Validators.required],
            taxRate: [s.taxRate, [Validators.required, Validators.min(0), Validators.max(100)]],
            appointmentDuration: [s.appointmentDuration, [Validators.required, Validators.min(15)]],
            notifyStock: [s.notifyStock],
            notifyAppointments: [s.notifyAppointments],
            notifyInvoices: [s.notifyInvoices],
            notifyOrders: [s.notifyOrders],
            notifySync: [s.notifySync],
            verifactuApiKey: [s.verifactuApiKey],
            verifactuSandbox: [s.verifactuSandbox]
        });
    }
    ngOnInit() {
        this.serverMode = this.storage.isServerMode;
        if (this.serverMode) {
            fetch('api/health', { cache: 'no-store' })
                .then(res => res.json())
                .then(body => {
                this.serverUptime = body.uptime;
                this.cdr.detectChanges();
            })
                .catch(() => {
                this.serverUptime = null;
                this.cdr.detectChanges();
            });
        }
    }
    get uptimeLabel() {
        const s = this.serverUptime ?? 0;
        const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
        return d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.settings.save(this.form.value);
        this.form.markAsPristine();
        this.snackBar.open(t('Configuración guardada'), t('Cerrar'), { duration: 3000 });
    }
    changeLanguage(lang) {
        if (this.form.dirty && this.form.valid) {
            this.settings.save(this.form.value);
        }
        setLang(lang);
    }
    exportBackup() {
        const backup = { app: 'holamotor', version: 1, exportedAt: new Date().toISOString(), data: this.storage.exportAll() };
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `holamotor-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
    }
    async importBackup(event) {
        const input = event.target;
        const file = input.files?.[0];
        input.value = '';
        if (!file) {
            return;
        }
        try {
            const parsed = JSON.parse(await file.text());
            const data = parsed?.app === 'holamotor' ? parsed.data : parsed;
            if (!data || typeof data !== 'object' || Array.isArray(data) || !Object.keys(data).length) {
                throw new Error('invalid');
            }
            if (!confirm(t('¿Importar esta copia? Se reemplazarán los datos actuales.'))) {
                return;
            }
            this.storage.importAll(data);
            this.snackBar.open(t('Copia importada correctamente'), t('Cerrar'), { duration: 3000 });
        }
        catch {
            this.snackBar.open(t('Archivo de copia no válido'), t('Cerrar'), { duration: 4000 });
        }
    }
    resetDemo() {
        if (confirm(t('¿Restablecer los datos de ejemplo? Se borrarán clientes, órdenes, inventario, facturas y citas.'))) {
            this.storage.resetDemo();
            this.snackBar.open(t('Datos de ejemplo restablecidos'), t('Cerrar'), { duration: 3000 });
        }
    }
    openVerifactuDocs() {
        window.open('/assets/VERIFACTU.md', '_blank');
    }
    static ɵfac = function SettingsComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SettingsComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.SettingsService), i0.ɵɵdirectiveInject(i3.StorageService), i0.ɵɵdirectiveInject(i4.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SettingsComponent, selectors: [["app-settings"]], decls: 156, vars: 93, consts: [["fileInput", ""], [1, "settings-detail-container"], [1, "header-section"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "status-banner"], [4, "ngIf"], [1, "settings-grid", 3, "ngSubmit", "formGroup"], [1, "form-card"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "workshopName", 3, "placeholder"], ["matInput", "", "formControlName", "address"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "phone", "type", "tel"], ["matInput", "", "formControlName", "email", "type", "email"], ["matInput", "", "formControlName", "taxId"], [3, "selectionChange", "value"], [3, "value", 4, "ngFor", "ngForOf"], ["matPrefix", ""], ["formControlName", "currency"], ["matInput", "", "type", "number", "formControlName", "taxRate", "min", "0", "max", "100"], ["matInput", "", "type", "number", "formControlName", "appointmentDuration", "min", "15", "step", "15"], [1, "toggles"], ["formControlName", "notifyStock", "color", "primary"], ["formControlName", "notifyAppointments", "color", "primary"], ["formControlName", "notifyInvoices", "color", "primary"], ["formControlName", "notifyOrders", "color", "primary"], ["formControlName", "notifySync", "color", "primary"], ["matInput", "", "formControlName", "verifactuApiKey", "type", "password"], ["formControlName", "verifactuSandbox", "color", "primary"], [1, "full-width"], ["href", "#", 3, "click"], [1, "data-actions"], ["mat-stroked-button", "", 3, "click"], ["type", "file", "accept", "application/json,.json", "hidden", "", 3, "change"], [1, "spacer"], ["mat-stroked-button", "", "color", "warn", 3, "click"], [3, "value"]], template: function SettingsComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 3);
            i0.ɵɵlistener("click", function SettingsComponent_Template_button_click_5_listener() { return ctx.save(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 4)(11, "mat-icon");
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div")(14, "strong");
            i0.ɵɵtext(15);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(17, SettingsComponent_small_17_Template, 4, 4, "small", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(18, "form", 6);
            i0.ɵɵlistener("ngSubmit", function SettingsComponent_Template_form_ngSubmit_18_listener() { return ctx.save(); });
            i0.ɵɵelementStart(19, "mat-card", 7)(20, "mat-card-content")(21, "h2")(22, "mat-icon");
            i0.ɵɵtext(23, "store");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "mat-form-field", 8)(27, "mat-label");
            i0.ɵɵtext(28);
            i0.ɵɵpipe(29, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(30, "input", 9);
            i0.ɵɵpipe(31, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "mat-form-field", 8)(33, "mat-label");
            i0.ɵɵtext(34);
            i0.ɵɵpipe(35, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(36, "input", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 11)(38, "mat-form-field", 12)(39, "mat-label");
            i0.ɵɵtext(40);
            i0.ɵɵpipe(41, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(42, "input", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "mat-form-field", 12)(44, "mat-label");
            i0.ɵɵtext(45);
            i0.ɵɵpipe(46, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(47, "input", 14);
            i0.ɵɵelementStart(48, "mat-error");
            i0.ɵɵtext(49);
            i0.ɵɵpipe(50, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "mat-form-field", 8)(52, "mat-label");
            i0.ɵɵtext(53, "NIF / CIF");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(54, "input", 15);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(55, "mat-card", 7)(56, "mat-card-content")(57, "h2")(58, "mat-icon");
            i0.ɵɵtext(59, "tune");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(60);
            i0.ɵɵpipe(61, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(62, "mat-form-field", 8)(63, "mat-label");
            i0.ɵɵtext(64);
            i0.ɵɵpipe(65, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "mat-select", 16);
            i0.ɵɵlistener("selectionChange", function SettingsComponent_Template_mat_select_selectionChange_66_listener($event) { return ctx.changeLanguage($event.value); });
            i0.ɵɵtemplate(67, SettingsComponent_mat_option_67_Template, 2, 2, "mat-option", 17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(68, "mat-icon", 18);
            i0.ɵɵtext(69, "translate");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "div", 11)(71, "mat-form-field", 12)(72, "mat-label");
            i0.ɵɵtext(73);
            i0.ɵɵpipe(74, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "mat-select", 19);
            i0.ɵɵtemplate(76, SettingsComponent_mat_option_76_Template, 2, 2, "mat-option", 17);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(77, "mat-form-field", 12)(78, "mat-label");
            i0.ɵɵtext(79);
            i0.ɵɵpipe(80, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(81, "input", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(82, "mat-form-field", 8)(83, "mat-label");
            i0.ɵɵtext(84);
            i0.ɵɵpipe(85, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(86, "input", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(87, "h2")(88, "mat-icon");
            i0.ɵɵtext(89, "notifications");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(90);
            i0.ɵɵpipe(91, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "div", 22)(93, "mat-slide-toggle", 23);
            i0.ɵɵtext(94);
            i0.ɵɵpipe(95, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(96, "mat-slide-toggle", 24);
            i0.ɵɵtext(97);
            i0.ɵɵpipe(98, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(99, "mat-slide-toggle", 25);
            i0.ɵɵtext(100);
            i0.ɵɵpipe(101, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(102, "mat-slide-toggle", 26);
            i0.ɵɵtext(103);
            i0.ɵɵpipe(104, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(105, "mat-slide-toggle", 27);
            i0.ɵɵtext(106);
            i0.ɵɵpipe(107, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(108, "h2")(109, "mat-icon");
            i0.ɵɵtext(110, "receipt_long");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(111, " VeriFactu (AEAT)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(112, "mat-form-field", 8)(113, "mat-label");
            i0.ɵɵtext(114, "API Key");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(115, "input", 28);
            i0.ɵɵelementStart(116, "mat-icon", 18);
            i0.ɵɵtext(117, "vpn_key");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(118, "mat-hint");
            i0.ɵɵtext(119);
            i0.ɵɵpipe(120, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(121, "div", 22)(122, "mat-slide-toggle", 29);
            i0.ɵɵtext(123);
            i0.ɵɵpipe(124, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(125, "mat-hint", 30);
            i0.ɵɵtext(126);
            i0.ɵɵpipe(127, "t");
            i0.ɵɵelementStart(128, "a", 31);
            i0.ɵɵlistener("click", function SettingsComponent_Template_a_click_128_listener() { return ctx.openVerifactuDocs(); });
            i0.ɵɵtext(129, "docs/VERIFACTU.md");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵelementStart(130, "mat-card", 7)(131, "mat-card-content")(132, "h2")(133, "mat-icon");
            i0.ɵɵtext(134, "backup");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(135);
            i0.ɵɵpipe(136, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(137, "div", 32)(138, "button", 33);
            i0.ɵɵlistener("click", function SettingsComponent_Template_button_click_138_listener() { return ctx.exportBackup(); });
            i0.ɵɵelementStart(139, "mat-icon");
            i0.ɵɵtext(140, "download");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(141);
            i0.ɵɵpipe(142, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(143, "button", 33);
            i0.ɵɵlistener("click", function SettingsComponent_Template_button_click_143_listener() { i0.ɵɵrestoreView(_r1); const fileInput_r5 = i0.ɵɵreference(149); return i0.ɵɵresetView(fileInput_r5.click()); });
            i0.ɵɵelementStart(144, "mat-icon");
            i0.ɵɵtext(145, "upload");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(146);
            i0.ɵɵpipe(147, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(148, "input", 34, 0);
            i0.ɵɵlistener("change", function SettingsComponent_Template_input_change_148_listener($event) { return ctx.importBackup($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(150, "span", 35);
            i0.ɵɵelementStart(151, "button", 36);
            i0.ɵɵlistener("click", function SettingsComponent_Template_button_click_151_listener() { return ctx.resetDemo(); });
            i0.ɵɵelementStart(152, "mat-icon");
            i0.ɵɵtext(153, "restart_alt");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(154);
            i0.ɵɵpipe(155, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 37, "Configuraci\u00F3n"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.form.pristine);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 39, "Guardar"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("offline", !ctx.serverMode);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.serverMode ? "cloud_done" : "cloud_off");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(16, 41, ctx.serverMode ? "Conectado al servidor" : "Modo local: los datos solo se guardan en este navegador"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.serverMode);
            i0.ɵɵadvance();
            i0.ɵɵproperty("formGroup", ctx.form);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(25, 43, "Datos del taller"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(29, 45, "Nombre del taller"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(31, 47, "Taller HolaMotor"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(35, 49, "Direcci\u00F3n"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(41, 51, "Tel\u00E9fono"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(46, 53, "Email"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 55, "Email inv\u00E1lido"));
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(61, 57, "Preferencias"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(65, 59, "Idioma"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("value", ctx.language);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.languages);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(74, 61, "Moneda"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.currencies);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(80, 63, "IVA por defecto (%)"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(85, 65, "Duraci\u00F3n de cita por defecto (minutos)"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(91, 67, "Notificaciones"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(95, 69, "Avisar de stock bajo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(98, 71, "Avisar de citas de hoy"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(101, 73, "Avisar de facturas vencidas"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(104, 75, "Avisar de \u00F3rdenes listas"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(107, 77, "Avisar de cambios en otros dispositivos"));
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(120, 79, "API key para el servicio VeriFactu de la AEAT"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(124, 81, "Modo Sandbox (pruebas)"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(127, 83, "Documentaci\u00F3n disponible en"), " ");
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(136, 85, "Datos y copias de seguridad"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(142, 87, "Exportar copia"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(147, 89, "Importar copia"));
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(155, 91, "Restablecer datos de ejemplo"));
        } }, dependencies: [CommonModule, i5.NgForOf, i5.NgIf, MatCardModule, i6.MatCard, i6.MatCardContent, MatIconModule, i7.MatIcon, MatFormFieldModule, i8.MatFormField, i8.MatLabel, i8.MatHint, i8.MatError, i8.MatPrefix, MatInputModule, i8.MatInput, MatSelectModule, i9.MatSelect, i9.MatOption, MatSlideToggleModule, i10.MatSlideToggle, MatButtonModule, i11.MatButton, ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.MinValidator, i1.MaxValidator, i1.FormGroupDirective, i1.FormControlName, TranslatePipe], styles: ["\n.settings-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n  align-items: start;\n}\n\n\n.settings-detail-container[_ngcontent-%COMP%]   .form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--hm-text);\n  margin: 20px 0 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid var(--hm-border);\n  text-transform: none;\n  letter-spacing: normal;\n}\n\n.settings-detail-container[_ngcontent-%COMP%]   .form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--hm-primary);\n}\n\n\n.status-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 20px;\n  border-radius: var(--hm-radius);\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  color: #166534;\n  margin-bottom: 24px;\n}\n\n.status-banner.offline[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  border-color: #fde68a;\n  color: #92400e;\n}\n\n.status-banner[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n\n.status-banner[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n\n.status-banner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.95rem;\n}\n\n.status-banner[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  opacity: 0.85;\n  font-size: 0.85rem;\n  margin-top: 2px;\n}\n\n\n.toggles[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 8px 0 16px;\n}\n\n\n.data-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n  padding: 8px 0 16px;\n}\n\n.data-actions[_ngcontent-%COMP%]   .mat-icon[_ngcontent-%COMP%] {\n  margin-right: 8px;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n\n.spacer[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n@media (max-width: 900px) {\n  .settings-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SettingsComponent, [{
        type: Component,
        args: [{ selector: 'app-settings', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatSlideToggleModule,
                    MatButtonModule,
                    TranslatePipe,
                    ReactiveFormsModule], template: "<div class=\"settings-detail-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Configuraci\u00F3n' | t }}</h1>\n    <button mat-flat-button color=\"primary\" (click)=\"save()\" [disabled]=\"form.pristine\">\n      <mat-icon>save</mat-icon> {{ 'Guardar' | t }}\n    </button>\n  </div>\n\n  <div class=\"status-banner\" [class.offline]=\"!serverMode\">\n    <mat-icon>{{ serverMode ? 'cloud_done' : 'cloud_off' }}</mat-icon>\n    <div>\n      <strong>{{ (serverMode ? 'Conectado al servidor' : 'Modo local: los datos solo se guardan en este navegador') | t }}</strong>\n      <small *ngIf=\"serverMode\">{{ 'Los cambios se guardan en el servidor y se aplican en todos los dispositivos.' | t }}\n        <ng-container *ngIf=\"serverUptime !== null\"> \u00B7 {{ 'Tiempo activo' | t }}: {{ uptimeLabel }}</ng-container></small>\n    </div>\n  </div>\n\n  <form [formGroup]=\"form\" class=\"settings-grid\" (ngSubmit)=\"save()\">\n    <mat-card class=\"form-card\">\n      <mat-card-content>\n        <h2><mat-icon>store</mat-icon> {{ 'Datos del taller' | t }}</h2>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Nombre del taller' | t }}</mat-label>\n          <input matInput formControlName=\"workshopName\" [placeholder]=\"'Taller HolaMotor' | t\">\n        </mat-form-field>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Direcci\u00F3n' | t }}</mat-label>\n          <input matInput formControlName=\"address\">\n        </mat-form-field>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Tel\u00E9fono' | t }}</mat-label>\n            <input matInput formControlName=\"phone\" type=\"tel\">\n          </mat-form-field>\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Email' | t }}</mat-label>\n            <input matInput formControlName=\"email\" type=\"email\">\n            <mat-error>{{ 'Email inv\u00E1lido' | t }}</mat-error>\n          </mat-form-field>\n        </div>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>NIF / CIF</mat-label>\n          <input matInput formControlName=\"taxId\">\n        </mat-form-field>\n      </mat-card-content>\n    </mat-card>\n\n    <mat-card class=\"form-card\">\n      <mat-card-content>\n        <h2><mat-icon>tune</mat-icon> {{ 'Preferencias' | t }}</h2>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Idioma' | t }}</mat-label>\n          <mat-select [value]=\"language\" (selectionChange)=\"changeLanguage($event.value)\">\n            <mat-option *ngFor=\"let l of languages\" [value]=\"l.code\">{{ l.label }}</mat-option>\n          </mat-select>\n          <mat-icon matPrefix>translate</mat-icon>\n        </mat-form-field>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Moneda' | t }}</mat-label>\n            <mat-select formControlName=\"currency\">\n              <mat-option *ngFor=\"let c of currencies\" [value]=\"c\">{{ c }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'IVA por defecto (%)' | t }}</mat-label>\n            <input matInput type=\"number\" formControlName=\"taxRate\" min=\"0\" max=\"100\">\n          </mat-form-field>\n        </div>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Duraci\u00F3n de cita por defecto (minutos)' | t }}</mat-label>\n          <input matInput type=\"number\" formControlName=\"appointmentDuration\" min=\"15\" step=\"15\">\n        </mat-form-field>\n\n        <h2><mat-icon>notifications</mat-icon> {{ 'Notificaciones' | t }}</h2>\n        <div class=\"toggles\">\n          <mat-slide-toggle formControlName=\"notifyStock\" color=\"primary\">{{ 'Avisar de stock bajo' | t }}</mat-slide-toggle>\n          <mat-slide-toggle formControlName=\"notifyAppointments\" color=\"primary\">{{ 'Avisar de citas de hoy' | t }}</mat-slide-toggle>\n          <mat-slide-toggle formControlName=\"notifyInvoices\" color=\"primary\">{{ 'Avisar de facturas vencidas' | t }}</mat-slide-toggle>\n          <mat-slide-toggle formControlName=\"notifyOrders\" color=\"primary\">{{ 'Avisar de \u00F3rdenes listas' | t }}</mat-slide-toggle>\n          <mat-slide-toggle formControlName=\"notifySync\" color=\"primary\">{{ 'Avisar de cambios en otros dispositivos' | t }}</mat-slide-toggle>\n        </div>\n\n        <h2><mat-icon>receipt_long</mat-icon> VeriFactu (AEAT)</h2>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>API Key</mat-label>\n          <input matInput formControlName=\"verifactuApiKey\" type=\"password\">\n          <mat-icon matPrefix>vpn_key</mat-icon>\n          <mat-hint>{{ 'API key para el servicio VeriFactu de la AEAT' | t }}</mat-hint>\n        </mat-form-field>\n        <div class=\"toggles\">\n          <mat-slide-toggle formControlName=\"verifactuSandbox\" color=\"primary\">\n            {{ 'Modo Sandbox (pruebas)' | t }}\n          </mat-slide-toggle>\n        </div>\n        <mat-hint class=\"full-width\">\n          {{ 'Documentaci\u00F3n disponible en' | t }} <a href=\"#\" (click)=\"openVerifactuDocs()\">docs/VERIFACTU.md</a>\n        </mat-hint>\n      </mat-card-content>\n    </mat-card>\n  </form>\n\n  <mat-card class=\"form-card\">\n    <mat-card-content>\n      <h2><mat-icon>backup</mat-icon> {{ 'Datos y copias de seguridad' | t }}</h2>\n      <div class=\"data-actions\">\n        <button mat-stroked-button (click)=\"exportBackup()\"><mat-icon>download</mat-icon> {{ 'Exportar copia' | t }}</button>\n        <button mat-stroked-button (click)=\"fileInput.click()\"><mat-icon>upload</mat-icon> {{ 'Importar copia' | t }}</button>\n        <input #fileInput type=\"file\" accept=\"application/json,.json\" hidden (change)=\"importBackup($event)\">\n        <span class=\"spacer\"></span>\n        <button mat-stroked-button color=\"warn\" (click)=\"resetDemo()\"><mat-icon>restart_alt</mat-icon> {{ 'Restablecer datos de ejemplo' | t }}</button>\n      </div>\n    </mat-card-content>\n  </mat-card>\n</div>\n", styles: ["/* Settings-specific layout */\n.settings-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 20px;\n  align-items: start;\n}\n\n/* Override global form-card h2 for settings page (icon-based headings) */\n.settings-detail-container .form-card h2 {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 1rem;\n  font-weight: 700;\n  color: var(--hm-text);\n  margin: 20px 0 16px;\n  padding-bottom: 12px;\n  border-bottom: 2px solid var(--hm-border);\n  text-transform: none;\n  letter-spacing: normal;\n}\n\n.settings-detail-container .form-card h2 .mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  color: var(--hm-primary);\n}\n\n/* Status banner */\n.status-banner {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px 20px;\n  border-radius: var(--hm-radius);\n  background: #f0fdf4;\n  border: 1px solid #bbf7d0;\n  color: #166534;\n  margin-bottom: 24px;\n}\n\n.status-banner.offline {\n  background: #fffbeb;\n  border-color: #fde68a;\n  color: #92400e;\n}\n\n.status-banner .mat-icon {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n\n.status-banner div {\n  display: flex;\n  flex-direction: column;\n}\n\n.status-banner strong {\n  font-weight: 600;\n  font-size: 0.95rem;\n}\n\n.status-banner small {\n  opacity: 0.85;\n  font-size: 0.85rem;\n  margin-top: 2px;\n}\n\n/* Toggles section */\n.toggles {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 8px 0 16px;\n}\n\n/* Data actions section */\n.data-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  align-items: center;\n  padding: 8px 0 16px;\n}\n\n.data-actions .mat-icon {\n  margin-right: 8px;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n\n.spacer {\n  flex: 1;\n}\n\n@media (max-width: 900px) {\n  .settings-grid {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.SettingsService }, { type: i3.StorageService }, { type: i4.MatSnackBar }, { type: i0.ChangeDetectorRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "app/features/configuracion/settings.component.ts", lineNumber: 34 }); })();
//# sourceMappingURL=settings.component.js.map