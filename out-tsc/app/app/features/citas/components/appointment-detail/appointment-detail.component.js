import { Component } from '@angular/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/appointment.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/card";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/progress-spinner";
import * as i8 from "@angular/material/button";
function AppointmentDetailComponent_div_0_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 21);
    i0.ɵɵlistener("click", function AppointmentDetailComponent_div_0_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.sendReminder()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "notifications");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Enviar Recordatorio"), " ");
} }
function AppointmentDetailComponent_div_0_div_91_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 22)(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Descripci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.appointment.descripcion);
} }
function AppointmentDetailComponent_div_0_div_92_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23)(1, "label");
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
    i0.ɵɵtextInterpolate(ctx_r1.appointment.notas);
} }
function AppointmentDetailComponent_div_0_button_101_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 8);
    i0.ɵɵlistener("click", function AppointmentDetailComponent_div_0_button_101_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.confirmAppointment()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "check_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Confirmar Cita"), " ");
} }
function AppointmentDetailComponent_div_0_button_102_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 24);
    i0.ɵɵlistener("click", function AppointmentDetailComponent_div_0_button_102_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelAppointment()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "cancel");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Cancelar Cita"), " ");
} }
function AppointmentDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "button", 5);
    i0.ɵɵlistener("click", function AppointmentDetailComponent_div_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.router.navigate(["/citas"])); });
    i0.ɵɵelementStart(4, "mat-icon");
    i0.ɵɵtext(5, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h1");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 6);
    i0.ɵɵtemplate(10, AppointmentDetailComponent_div_0_button_10_Template, 5, 3, "button", 7);
    i0.ɵɵelementStart(11, "button", 8);
    i0.ɵɵlistener("click", function AppointmentDetailComponent_div_0_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editAppointment()); });
    i0.ɵɵelementStart(12, "mat-icon");
    i0.ɵɵtext(13, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 9)(17, "mat-card", 10)(18, "mat-card-header")(19, "mat-card-title");
    i0.ɵɵtext(20);
    i0.ɵɵpipe(21, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "mat-card-content")(23, "div", 11)(24, "div", 12)(25, "label");
    i0.ɵɵtext(26);
    i0.ɵɵpipe(27, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "span");
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "div", 12)(31, "label");
    i0.ɵɵtext(32);
    i0.ɵɵpipe(33, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "span");
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "div", 12)(37, "label");
    i0.ɵɵtext(38);
    i0.ɵɵpipe(39, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "span");
    i0.ɵɵtext(41);
    i0.ɵɵpipe(42, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "div", 12)(44, "label");
    i0.ɵɵtext(45);
    i0.ɵɵpipe(46, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "span");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(49, "div", 12)(50, "label");
    i0.ɵɵtext(51);
    i0.ɵɵpipe(52, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "span");
    i0.ɵɵtext(54);
    i0.ɵɵpipe(55, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(56, "div", 12)(57, "label");
    i0.ɵɵtext(58);
    i0.ɵɵpipe(59, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "span");
    i0.ɵɵtext(61);
    i0.ɵɵpipe(62, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(63, "div", 12)(64, "label");
    i0.ɵɵtext(65);
    i0.ɵɵpipe(66, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(67, "span", 13);
    i0.ɵɵtext(68);
    i0.ɵɵpipe(69, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(70, "div", 12)(71, "label");
    i0.ɵɵtext(72);
    i0.ɵɵpipe(73, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "span", 13);
    i0.ɵɵtext(75);
    i0.ɵɵpipe(76, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(77, "div", 12)(78, "label");
    i0.ɵɵtext(79);
    i0.ɵɵpipe(80, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(81, "span");
    i0.ɵɵtext(82);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(83, "div", 12)(84, "label");
    i0.ɵɵtext(85);
    i0.ɵɵpipe(86, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(87, "span", 13);
    i0.ɵɵtext(88);
    i0.ɵɵpipe(89, "t");
    i0.ɵɵpipe(90, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(91, AppointmentDetailComponent_div_0_div_91_Template, 6, 4, "div", 14)(92, AppointmentDetailComponent_div_0_div_92_Template, 6, 4, "div", 15);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(93, "div", 16)(94, "mat-card", 17)(95, "mat-card-header")(96, "mat-card-title");
    i0.ɵɵtext(97);
    i0.ɵɵpipe(98, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(99, "mat-card-content")(100, "div", 18);
    i0.ɵɵtemplate(101, AppointmentDetailComponent_div_0_button_101_Template, 5, 3, "button", 19)(102, AppointmentDetailComponent_div_0_button_102_Template, 5, 3, "button", 20);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 37, "Detalle de Cita"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", !(ctx_r1.appointment == null ? null : ctx_r1.appointment.recordatorioEnviado));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 39, "Editar"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 41, "Informaci\u00F3n de la Cita"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 43, "Cliente:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.appointment == null ? null : ctx_r1.appointment.clienteNombre);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(33, 45, "Veh\u00EDculo:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.appointment == null ? null : ctx_r1.appointment.vehiculoInfo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(39, 47, "Fecha:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(42, 49, ctx_r1.appointment == null ? null : ctx_r1.appointment.fecha, "fullDate"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(46, 52, "Horario:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", ctx_r1.appointment == null ? null : ctx_r1.appointment.horaInicio, " - ", ctx_r1.appointment == null ? null : ctx_r1.appointment.horaFin);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(52, 54, "Duraci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", ctx_r1.appointment == null ? null : ctx_r1.appointment.duracionMinutos, " ", i0.ɵɵpipeBind1(55, 56, "minutos"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(59, 58, "Tipo:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(62, 60, ctx_r1.appointment == null ? null : ctx_r1.appointment.tipo));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(66, 62, "Estado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getEstadoColor((ctx_r1.appointment == null ? null : ctx_r1.appointment.estado) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(69, 64, ctx_r1.appointment == null ? null : ctx_r1.appointment.estado));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(73, 66, "Prioridad:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getPrioridadColor((ctx_r1.appointment == null ? null : ctx_r1.appointment.prioridad) || ""));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 68, ctx_r1.appointment == null ? null : ctx_r1.appointment.prioridad));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(80, 70, "Mec\u00E1nico Asignado:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate((ctx_r1.appointment == null ? null : ctx_r1.appointment.mecanicoNombre) || "No asignado");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(86, 72, "Recordatorio Enviado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", (ctx_r1.appointment == null ? null : ctx_r1.appointment.recordatorioEnviado) ? "#16a34a" : "#64748b");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate((ctx_r1.appointment == null ? null : ctx_r1.appointment.recordatorioEnviado) ? i0.ɵɵpipeBind1(89, 74, "S\u00ED") : i0.ɵɵpipeBind1(90, 76, "No"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.appointment == null ? null : ctx_r1.appointment.descripcion);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.appointment == null ? null : ctx_r1.appointment.notas);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(98, 78, "Acciones"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", (ctx_r1.appointment == null ? null : ctx_r1.appointment.estado) === "Programada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.appointment == null ? null : ctx_r1.appointment.estado) !== "Cancelada" && (ctx_r1.appointment == null ? null : ctx_r1.appointment.estado) !== "Completada");
} }
function AppointmentDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 25);
    i0.ɵɵelement(1, "mat-spinner", 26);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando informaci\u00F3n de la cita..."));
} }
export class AppointmentDetailComponent {
    route;
    router;
    appointmentService;
    snackBar;
    appointment = null;
    isLoading = true;
    constructor(route, router, appointmentService, snackBar) {
        this.route = route;
        this.router = router;
        this.appointmentService = appointmentService;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadAppointment(+id);
        }
    }
    loadAppointment(id) {
        this.isLoading = true;
        this.appointmentService.getAppointmentById(id).subscribe({
            next: (appointment) => {
                this.appointment = appointment;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading appointment:', error);
                this.snackBar.open(t('Error al cargar cita'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    editAppointment() {
        if (this.appointment?.id) {
            this.router.navigate(['/citas', this.appointment.id, 'edit']);
        }
    }
    confirmAppointment() {
        if (this.appointment?.id) {
            const appointmentId = this.appointment.id;
            this.appointmentService.confirmAppointment(appointmentId).subscribe({
                next: () => {
                    this.snackBar.open(t('Cita confirmada'), t('Cerrar'), { duration: 3000 });
                    this.loadAppointment(appointmentId);
                },
                error: (error) => {
                    console.error('Error confirming appointment:', error);
                    this.snackBar.open(t('Error al confirmar cita'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    cancelAppointment() {
        if (this.appointment?.id && confirm(t('¿Está seguro de cancelar esta cita?'))) {
            const appointmentId = this.appointment.id;
            this.appointmentService.cancelAppointment(appointmentId).subscribe({
                next: () => {
                    this.snackBar.open(t('Cita cancelada'), t('Cerrar'), { duration: 3000 });
                    this.loadAppointment(appointmentId);
                },
                error: (error) => {
                    console.error('Error canceling appointment:', error);
                    this.snackBar.open(t('Error al cancelar cita'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    sendReminder() {
        if (this.appointment?.id) {
            const appointmentId = this.appointment.id;
            this.appointmentService.sendReminder(appointmentId).subscribe({
                next: () => {
                    this.snackBar.open(t('Recordatorio enviado'), t('Cerrar'), { duration: 3000 });
                    this.loadAppointment(appointmentId);
                },
                error: (error) => {
                    console.error('Error sending reminder:', error);
                    this.snackBar.open(t('Error al enviar recordatorio'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    getEstadoColor(estado) {
        switch (estado) {
            case 'Programada': return '#2196f3';
            case 'Confirmada': return '#4caf50';
            case 'En Progreso': return '#ff9800';
            case 'Completada': return '#009688';
            case 'Cancelada': return '#f44336';
            case 'No Asistió': return '#9e9e9e';
            default: return '#999';
        }
    }
    getPrioridadColor(prioridad) {
        switch (prioridad) {
            case 'Baja': return '#4caf50';
            case 'Media': return '#ff9800';
            case 'Alta': return '#f44336';
            default: return '#999';
        }
    }
    static ɵfac = function AppointmentDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppointmentDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.AppointmentService), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppointmentDetailComponent, selectors: [["app-appointment-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["class", "appointment-detail-container", 4, "ngIf", "ngIfElse"], [1, "appointment-detail-container"], [1, "header-section"], [1, "header-content"], ["mat-button", "", 3, "click"], [1, "header-actions"], ["mat-raised-button", "", "color", "accent", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "appointment-info-section"], [1, "info-card"], [1, "info-grid"], [1, "info-item"], [1, "badge"], ["class", "description-section", 4, "ngIf"], ["class", "notes-section", 4, "ngIf"], [1, "actions-section"], [1, "actions-card"], [1, "action-buttons"], ["mat-raised-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "warn", 3, "click", 4, "ngIf"], ["mat-raised-button", "", "color", "accent", 3, "click"], [1, "description-section"], [1, "notes-section"], ["mat-raised-button", "", "color", "warn", 3, "click"], [1, "loading-container"], ["diameter", "50"]], template: function AppointmentDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, AppointmentDetailComponent_div_0_Template, 103, 80, "div", 1)(1, AppointmentDetailComponent_ng_template_1_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r6 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r6);
        } }, dependencies: [CommonModule, i4.NgIf, MatCardModule, i5.MatCard, i5.MatCardContent, i5.MatCardHeader, i5.MatCardTitle, MatIconModule, i6.MatIcon, MatProgressSpinnerModule, i7.MatProgressSpinner, MatButtonModule, i8.MatButton, i4.DatePipe, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppointmentDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-appointment-detail', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatProgressSpinnerModule,
                    MatButtonModule,
                    TranslatePipe], template: "<div class=\"appointment-detail-container\" *ngIf=\"!isLoading; else loading\">\n  <div class=\"header-section\">\n    <div class=\"header-content\">\n      <button mat-button (click)=\"router.navigate(['/citas'])\">\n        <mat-icon>arrow_back</mat-icon>\n      </button>\n      <h1>{{ 'Detalle de Cita' | t }}</h1>\n    </div>\n    <div class=\"header-actions\">\n      <button mat-raised-button color=\"accent\" (click)=\"sendReminder()\" *ngIf=\"!appointment?.recordatorioEnviado\">\n        <mat-icon>notifications</mat-icon>\n        {{ 'Enviar Recordatorio' | t }}\n      </button>\n      <button mat-raised-button color=\"primary\" (click)=\"editAppointment()\">\n        <mat-icon>edit</mat-icon>\n        {{ 'Editar' | t }}\n      </button>\n    </div>\n  </div>\n\n  <div class=\"appointment-info-section\">\n    <mat-card class=\"info-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Informaci\u00F3n de la Cita' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"info-grid\">\n          <div class=\"info-item\">\n            <label>{{ 'Cliente:' | t }}</label>\n            <span>{{ appointment?.clienteNombre }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Veh\u00EDculo:' | t }}</label>\n            <span>{{ appointment?.vehiculoInfo }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Fecha:' | t }}</label>\n            <span>{{ appointment?.fecha | date:'fullDate' }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Horario:' | t }}</label>\n            <span>{{ appointment?.horaInicio }} - {{ appointment?.horaFin }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Duraci\u00F3n:' | t }}</label>\n            <span>{{ appointment?.duracionMinutos }} {{ 'minutos' | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Tipo:' | t }}</label>\n            <span>{{ appointment?.tipo | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Estado:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(appointment?.estado || '')\">{{ appointment?.estado | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Prioridad:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"getPrioridadColor(appointment?.prioridad || '')\">{{ appointment?.prioridad | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Mec\u00E1nico Asignado:' | t }}</label>\n            <span>{{ appointment?.mecanicoNombre || 'No asignado' }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Recordatorio Enviado:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"appointment?.recordatorioEnviado ? '#16a34a' : '#64748b'\">{{ appointment?.recordatorioEnviado ? ('S\u00ED' | t) : ('No' | t) }}</span>\n          </div>\n        </div>\n        <div class=\"description-section\" *ngIf=\"appointment?.descripcion\">\n          <label>{{ 'Descripci\u00F3n:' | t }}</label>\n          <p>{{ appointment.descripcion }}</p>\n        </div>\n        <div class=\"notes-section\" *ngIf=\"appointment?.notas\">\n          <label>{{ 'Notas:' | t }}</label>\n          <p>{{ appointment.notas }}</p>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <div class=\"actions-section\">\n    <mat-card class=\"actions-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Acciones' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"action-buttons\">\n          <button mat-raised-button color=\"primary\" (click)=\"confirmAppointment()\" *ngIf=\"appointment?.estado === 'Programada'\">\n            <mat-icon>check_circle</mat-icon>\n            {{ 'Confirmar Cita' | t }}\n          </button>\n          <button mat-raised-button color=\"warn\" (click)=\"cancelAppointment()\" *ngIf=\"appointment?.estado !== 'Cancelada' && appointment?.estado !== 'Completada'\">\n            <mat-icon>cancel</mat-icon>\n            {{ 'Cancelar Cita' | t }}\n          </button>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n</div>\n\n<ng-template #loading>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"50\"></mat-spinner>\n    <p>{{ 'Cargando informaci\u00F3n de la cita...' | t }}</p>\n  </div>\n</ng-template>\n" }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.AppointmentService }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppointmentDetailComponent, { className: "AppointmentDetailComponent", filePath: "app/features/citas/components/appointment-detail/appointment-detail.component.ts", lineNumber: 26 }); })();
//# sourceMappingURL=appointment-detail.component.js.map