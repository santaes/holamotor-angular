import { Component } from '@angular/core';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "../../services/appointment.service";
import * as i2 from "../../../../core/services/google-calendar.service";
import * as i3 from "@angular/router";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/common";
import * as i6 from "@angular/material/card";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/input";
import * as i9 from "@angular/material/datepicker";
import * as i10 from "@angular/material/progress-spinner";
import * as i11 from "@angular/material/table";
import * as i12 from "@angular/material/tooltip";
import * as i13 from "@angular/material/button";
function AppointmentListComponent_div_19_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha"));
} }
function AppointmentListComponent_div_19_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, appointment_r1.fecha, "dd/MM/yyyy"));
} }
function AppointmentListComponent_div_19_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Horario"));
} }
function AppointmentListComponent_div_19_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r2 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2(" ", appointment_r2.horaInicio, " - ", appointment_r2.horaFin, " ");
} }
function AppointmentListComponent_div_19_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cliente"));
} }
function AppointmentListComponent_div_19_td_11_mat_icon_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-icon", 28);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵtext(2, "cloud");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 1, "Google Calendar"));
} }
function AppointmentListComponent_div_19_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtemplate(1, AppointmentListComponent_div_19_td_11_mat_icon_1_Template, 3, 3, "mat-icon", 27);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", appointment_r3.origen === "google");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", appointment_r3.clienteNombre, " ");
} }
function AppointmentListComponent_div_19_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Veh\u00EDculo"));
} }
function AppointmentListComponent_div_19_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(appointment_r4.vehiculoInfo);
} }
function AppointmentListComponent_div_19_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Tipo"));
} }
function AppointmentListComponent_div_19_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, appointment_r5.tipo));
} }
function AppointmentListComponent_div_19_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function AppointmentListComponent_div_19_td_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "span", 29);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const appointment_r6 = ctx.$implicit;
    const ctx_r6 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r6.getEstadoColor(appointment_r6.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, appointment_r6.estado));
} }
function AppointmentListComponent_div_19_th_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function AppointmentListComponent_div_19_td_23_ng_container_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "a", 31);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "open_in_new");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const appointment_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", appointment_r8.htmlLink, i0.ɵɵsanitizeUrl)("matTooltip", i0.ɵɵpipeBind1(2, 2, "Abrir en Google Calendar"));
} }
function AppointmentListComponent_div_19_td_23_ng_template_2_button_8_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 35);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵlistener("click", function AppointmentListComponent_div_19_td_23_ng_template_2_button_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r10); const appointment_r8 = i0.ɵɵnextContext(2).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.confirmAppointment(appointment_r8.id)); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "check_circle");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 1, "Confirmar"));
} }
function AppointmentListComponent_div_19_td_23_ng_template_2_button_9_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 36);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵlistener("click", function AppointmentListComponent_div_19_td_23_ng_template_2_button_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r11); const appointment_r8 = i0.ɵɵnextContext(2).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.cancelAppointment(appointment_r8.id)); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "cancel");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 1, "Cancelar"));
} }
function AppointmentListComponent_div_19_td_23_ng_template_2_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 32);
    i0.ɵɵpipe(1, "t");
    i0.ɵɵlistener("click", function AppointmentListComponent_div_19_td_23_ng_template_2_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r9); const appointment_r8 = i0.ɵɵnextContext().$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.viewAppointment(appointment_r8.id)); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "button", 32);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵlistener("click", function AppointmentListComponent_div_19_td_23_ng_template_2_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r9); const appointment_r8 = i0.ɵɵnextContext().$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.editAppointment(appointment_r8.id)); });
    i0.ɵɵelementStart(6, "mat-icon");
    i0.ɵɵtext(7, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(8, AppointmentListComponent_div_19_td_23_ng_template_2_button_8_Template, 4, 3, "button", 33)(9, AppointmentListComponent_div_19_td_23_ng_template_2_button_9_Template, 4, 3, "button", 34);
} if (rf & 2) {
    const appointment_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(1, 4, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(5, 6, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngIf", appointment_r8.estado === "Programada");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", appointment_r8.estado !== "Cancelada" && appointment_r8.estado !== "Completada");
} }
function AppointmentListComponent_div_19_td_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtemplate(1, AppointmentListComponent_div_19_td_23_ng_container_1_Template, 5, 4, "ng-container", 30)(2, AppointmentListComponent_div_19_td_23_ng_template_2_Template, 10, 8, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const appointment_r8 = ctx.$implicit;
    const localActions_r12 = i0.ɵɵreference(3);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", appointment_r8.origen === "google")("ngIfElse", localActions_r12);
} }
function AppointmentListComponent_div_19_tr_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 37);
} }
function AppointmentListComponent_div_19_tr_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 38);
} }
function AppointmentListComponent_div_19_div_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 39)(1, "mat-icon");
    i0.ɵɵtext(2, "event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay citas para esta fecha"));
} }
function AppointmentListComponent_div_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11)(1, "mat-card")(2, "table", 12);
    i0.ɵɵelementContainerStart(3, 13);
    i0.ɵɵtemplate(4, AppointmentListComponent_div_19_th_4_Template, 3, 3, "th", 14)(5, AppointmentListComponent_div_19_td_5_Template, 3, 4, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 16);
    i0.ɵɵtemplate(7, AppointmentListComponent_div_19_th_7_Template, 3, 3, "th", 14)(8, AppointmentListComponent_div_19_td_8_Template, 2, 2, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 17);
    i0.ɵɵtemplate(10, AppointmentListComponent_div_19_th_10_Template, 3, 3, "th", 14)(11, AppointmentListComponent_div_19_td_11_Template, 3, 2, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 18);
    i0.ɵɵtemplate(13, AppointmentListComponent_div_19_th_13_Template, 3, 3, "th", 14)(14, AppointmentListComponent_div_19_td_14_Template, 2, 1, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 19);
    i0.ɵɵtemplate(16, AppointmentListComponent_div_19_th_16_Template, 3, 3, "th", 14)(17, AppointmentListComponent_div_19_td_17_Template, 3, 3, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 20);
    i0.ɵɵtemplate(19, AppointmentListComponent_div_19_th_19_Template, 3, 3, "th", 14)(20, AppointmentListComponent_div_19_td_20_Template, 4, 5, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(21, 21);
    i0.ɵɵtemplate(22, AppointmentListComponent_div_19_th_22_Template, 3, 3, "th", 14)(23, AppointmentListComponent_div_19_td_23_Template, 4, 2, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(24, AppointmentListComponent_div_19_tr_24_Template, 1, 0, "tr", 22)(25, AppointmentListComponent_div_19_tr_25_Template, 1, 0, "tr", 23);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(26, AppointmentListComponent_div_19_div_26_Template, 6, 3, "div", 24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r6 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r6.appointments);
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r6.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r6.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r6.appointments.length === 0);
} }
function AppointmentListComponent_ng_template_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 40);
    i0.ɵɵelement(1, "mat-spinner", 41);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando citas..."));
} }
export class AppointmentListComponent {
    appointmentService;
    googleCalendarService;
    router;
    snackBar;
    cdr;
    appointments = [];
    displayedColumns = ['fecha', 'hora', 'clienteNombre', 'vehiculoInfo', 'tipo', 'estado', 'acciones'];
    isLoading = true;
    selectedDate = new Date();
    constructor(appointmentService, googleCalendarService, router, snackBar, cdr) {
        this.appointmentService = appointmentService;
        this.googleCalendarService = googleCalendarService;
        this.router = router;
        this.snackBar = snackBar;
        this.cdr = cdr;
    }
    ngOnInit() {
        this.loadAppointments();
    }
    loadAppointments() {
        this.isLoading = true;
        const dayStart = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), this.selectedDate.getDate());
        const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
        this.appointmentService.getAppointmentsByDate(this.selectedDate).subscribe({
            next: (local) => {
                this.googleCalendarService.getEventsForRange(dayStart.toISOString(), dayEnd.toISOString()).pipe(catchError(() => of([]))).subscribe((events) => {
                    const googleRows = events
                        .filter(e => this.isOnSelectedDay(e))
                        .map(e => this.mapGoogleEvent(e));
                    this.appointments = [...local, ...googleRows]
                        .sort((a, b) => this.toMinutes(a.horaInicio) - this.toMinutes(b.horaInicio));
                    this.isLoading = false;
                    this.cdr.detectChanges();
                });
            },
            error: (error) => {
                console.error('Error loading appointments:', error);
                this.snackBar.open(t('Error al cargar citas'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
                this.cdr.detectChanges();
            }
        });
    }
    isOnSelectedDay(event) {
        const day = this.selectedDate;
        const raw = event.start?.dateTime || event.start?.date;
        if (!raw)
            return false;
        const d = new Date(event.start.dateTime ? raw : raw + 'T00:00:00');
        return d.getFullYear() === day.getFullYear()
            && d.getMonth() === day.getMonth()
            && d.getDate() === day.getDate();
    }
    mapGoogleEvent(event) {
        const allDay = !!event.start?.date && !event.start?.dateTime;
        const start = event.start?.dateTime ? new Date(event.start.dateTime) : null;
        const end = event.end?.dateTime ? new Date(event.end.dateTime) : null;
        const fmt = (d) => d
            ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
            : '';
        return {
            clienteId: 0,
            clienteNombre: event.summary || '(Google Calendar)',
            vehiculoId: 0,
            vehiculoInfo: event.description || '',
            fecha: this.selectedDate,
            horaInicio: allDay ? 'Todo el día' : fmt(start),
            horaFin: allDay ? '' : fmt(end),
            duracionMinutos: start && end ? Math.round((end.getTime() - start.getTime()) / 60000) : 0,
            tipo: 'Otro',
            descripcion: event.description || '',
            estado: 'Confirmada',
            prioridad: 'Media',
            recordatorioEnviado: false,
            fechaCreacion: new Date(),
            origen: 'google',
            googleEventId: event.id,
            htmlLink: event.htmlLink
        };
    }
    toMinutes(hhmm) {
        const [h, m] = String(hhmm || '').split(':').map(Number);
        return isNaN(h) ? -1 : h * 60 + (m || 0);
    }
    onDateChange(date) {
        this.selectedDate = date;
        this.loadAppointments();
    }
    createAppointment() {
        this.router.navigate(['/citas/new']);
    }
    viewAppointment(id) {
        this.router.navigate(['/citas', id]);
    }
    editAppointment(id) {
        this.router.navigate(['/citas', id, 'edit']);
    }
    confirmAppointment(id) {
        this.appointmentService.confirmAppointment(id).subscribe({
            next: () => {
                this.snackBar.open(t('Cita confirmada'), t('Cerrar'), { duration: 3000 });
                this.loadAppointments();
            },
            error: (error) => {
                console.error('Error confirming appointment:', error);
                this.snackBar.open(t('Error al confirmar cita'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    cancelAppointment(id) {
        if (confirm(t('¿Está seguro de cancelar esta cita?'))) {
            this.appointmentService.cancelAppointment(id).subscribe({
                next: () => {
                    this.snackBar.open(t('Cita cancelada'), t('Cerrar'), { duration: 3000 });
                    this.loadAppointments();
                },
                error: (error) => {
                    console.error('Error canceling appointment:', error);
                    this.snackBar.open(t('Error al cancelar cita'), t('Cerrar'), { duration: 3000 });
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
    static ɵfac = function AppointmentListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppointmentListComponent)(i0.ɵɵdirectiveInject(i1.AppointmentService), i0.ɵɵdirectiveInject(i2.GoogleCalendarService), i0.ɵɵdirectiveInject(i3.Router), i0.ɵɵdirectiveInject(i4.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppointmentListComponent, selectors: [["app-appointment-list"]], decls: 22, vars: 14, consts: [["datePicker", ""], ["loading", ""], ["localActions", ""], [1, "appointment-list-container"], [1, "header-section"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "date-section"], ["appearance", "outline"], ["matInput", "", 3, "dateChange", "matDatepicker", "value"], ["matSuffix", "", 3, "for"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "appointment-table", 3, "dataSource"], ["matColumnDef", "fecha"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "hora"], ["matColumnDef", "clienteNombre"], ["matColumnDef", "vehiculoInfo"], ["matColumnDef", "tipo"], ["matColumnDef", "estado"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], ["class", "google-icon", 3, "matTooltip", 4, "ngIf"], [1, "google-icon", 3, "matTooltip"], [1, "badge"], [4, "ngIf", "ngIfElse"], ["mat-icon-button", "", "target", "_blank", "rel", "noopener", 3, "href", "matTooltip"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "primary", 3, "matTooltip", "click", 4, "ngIf"], ["mat-icon-button", "", "color", "warn", 3, "matTooltip", "click", 4, "ngIf"], ["mat-icon-button", "", "color", "primary", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function AppointmentListComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 3)(1, "div", 4)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 5);
            i0.ɵɵlistener("click", function AppointmentListComponent_Template_button_click_5_listener() { return ctx.createAppointment(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 6)(11, "mat-form-field", 7)(12, "mat-label");
            i0.ɵɵtext(13);
            i0.ɵɵpipe(14, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "input", 8);
            i0.ɵɵlistener("dateChange", function AppointmentListComponent_Template_input_dateChange_15_listener($event) { return ctx.onDateChange($event.value); });
            i0.ɵɵelementEnd();
            i0.ɵɵelement(16, "mat-datepicker-toggle", 9)(17, "mat-datepicker", null, 0);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(19, AppointmentListComponent_div_19_Template, 27, 4, "div", 10)(20, AppointmentListComponent_ng_template_20_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const datePicker_r13 = i0.ɵɵreference(18);
            const loading_r14 = i0.ɵɵreference(21);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 8, "Citas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 10, "Nueva Cita"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 12, "Seleccionar Fecha"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", datePicker_r13)("value", ctx.selectedDate);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", datePicker_r13);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r14);
        } }, dependencies: [CommonModule, i5.NgIf, MatCardModule, i6.MatCard, MatIconModule, i7.MatIcon, MatFormFieldModule, i8.MatFormField, i8.MatLabel, i8.MatSuffix, MatInputModule, i8.MatInput, MatDatepickerModule, i9.MatDatepicker, i9.MatDatepickerInput, i9.MatDatepickerToggle, MatNativeDateModule,
            MatProgressSpinnerModule, i10.MatProgressSpinner, MatTableModule, i11.MatTable, i11.MatHeaderCellDef, i11.MatHeaderRowDef, i11.MatColumnDef, i11.MatCellDef, i11.MatRowDef, i11.MatHeaderCell, i11.MatCell, i11.MatHeaderRow, i11.MatRow, MatTooltipModule, i12.MatTooltip, MatButtonModule, i13.MatButton, i13.MatIconButton, i5.DatePipe, TranslatePipe], styles: [".google-icon[_ngcontent-%COMP%] {\r\n  color: var(--hm-primary);\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n  vertical-align: middle;\r\n  margin-right: 4px;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppointmentListComponent, [{
        type: Component,
        args: [{ selector: 'app-appointment-list', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatProgressSpinnerModule,
                    MatTableModule,
                    MatTooltipModule,
                    MatButtonModule,
                    TranslatePipe], template: "<div class=\"appointment-list-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Citas' | t }}</h1>\n    <button mat-raised-button color=\"primary\" (click)=\"createAppointment()\">\n      <mat-icon>add</mat-icon>\n      {{ 'Nueva Cita' | t }}\n    </button>\n  </div>\n\n  <div class=\"date-section\">\n    <mat-form-field appearance=\"outline\">\n      <mat-label>{{ 'Seleccionar Fecha' | t }}</mat-label>\n      <input matInput [matDatepicker]=\"datePicker\" [value]=\"selectedDate\" (dateChange)=\"onDateChange($event.value)\">\n      <mat-datepicker-toggle matSuffix [for]=\"datePicker\"></mat-datepicker-toggle>\n      <mat-datepicker #datePicker></mat-datepicker>\n    </mat-form-field>\n  </div>\n\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\n    <mat-card>\n      <table mat-table [dataSource]=\"appointments\" class=\"appointment-table\">\n        <ng-container matColumnDef=\"fecha\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Fecha' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">{{ appointment.fecha | date:'dd/MM/yyyy' }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"hora\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Horario' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">\n            {{ appointment.horaInicio }} - {{ appointment.horaFin }}\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"clienteNombre\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Cliente' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">\n            <mat-icon *ngIf=\"appointment.origen === 'google'\" class=\"google-icon\" [matTooltip]=\"'Google Calendar' | t\">cloud</mat-icon>\n            {{ appointment.clienteNombre }}\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"vehiculoInfo\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Veh\u00EDculo' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">{{ appointment.vehiculoInfo }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"tipo\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Tipo' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">{{ appointment.tipo | t }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"estado\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(appointment.estado)\">{{ appointment.estado | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"acciones\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\n          <td mat-cell *matCellDef=\"let appointment\">\n            <ng-container *ngIf=\"appointment.origen === 'google'; else localActions\">\n              <a mat-icon-button [href]=\"appointment.htmlLink\" target=\"_blank\" rel=\"noopener\" [matTooltip]=\"'Abrir en Google Calendar' | t\">\n                <mat-icon>open_in_new</mat-icon>\n              </a>\n            </ng-container>\n            <ng-template #localActions>\n              <button mat-icon-button (click)=\"viewAppointment(appointment.id)\" [matTooltip]=\"'Ver detalles' | t\">\n                <mat-icon>visibility</mat-icon>\n              </button>\n              <button mat-icon-button (click)=\"editAppointment(appointment.id)\" [matTooltip]=\"'Editar' | t\">\n                <mat-icon>edit</mat-icon>\n              </button>\n              <button mat-icon-button color=\"primary\" (click)=\"confirmAppointment(appointment.id)\" [matTooltip]=\"'Confirmar' | t\" *ngIf=\"appointment.estado === 'Programada'\">\n                <mat-icon>check_circle</mat-icon>\n              </button>\n              <button mat-icon-button color=\"warn\" (click)=\"cancelAppointment(appointment.id)\" [matTooltip]=\"'Cancelar' | t\" *ngIf=\"appointment.estado !== 'Cancelada' && appointment.estado !== 'Completada'\">\n                <mat-icon>cancel</mat-icon>\n              </button>\n            </ng-template>\n          </td>\n        </ng-container>\n\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\n      </table>\n\n      <div class=\"no-data\" *ngIf=\"appointments.length === 0\">\n        <mat-icon>event</mat-icon>\n        <p>{{ 'No hay citas para esta fecha' | t }}</p>\n      </div>\n    </mat-card>\n  </div>\n\n  <ng-template #loading>\n    <div class=\"loading-container\">\n      <mat-spinner diameter=\"50\"></mat-spinner>\n      <p>{{ 'Cargando citas...' | t }}</p>\n    </div>\n  </ng-template>\n</div>\n", styles: [".google-icon {\r\n  color: var(--hm-primary);\r\n  font-size: 18px;\r\n  width: 18px;\r\n  height: 18px;\r\n  vertical-align: middle;\r\n  margin-right: 4px;\r\n}\r\n"] }]
    }], () => [{ type: i1.AppointmentService }, { type: i2.GoogleCalendarService }, { type: i3.Router }, { type: i4.MatSnackBar }, { type: i0.ChangeDetectorRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppointmentListComponent, { className: "AppointmentListComponent", filePath: "app/features/citas/components/appointment-list/appointment-list.component.ts", lineNumber: 41 }); })();
//# sourceMappingURL=appointment-list.component.js.map