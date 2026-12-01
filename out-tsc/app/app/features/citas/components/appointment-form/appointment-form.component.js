import { Component } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { of, combineLatest, BehaviorSubject } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { QuickCustomerDialogComponent } from '../../../../core/components/quick-customer-dialog/quick-customer-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../../../core/services/storage.service";
import * as i3 from "@angular/material/dialog";
import * as i4 from "../../../../core/services/settings.service";
import * as i5 from "@angular/router";
import * as i6 from "../../services/appointment.service";
import * as i7 from "@angular/material/snack-bar";
import * as i8 from "../../../../core/services/google-calendar.service";
import * as i9 from "@angular/common";
import * as i10 from "@angular/material/card";
import * as i11 from "@angular/material/icon";
import * as i12 from "@angular/material/input";
import * as i13 from "@angular/material/select";
import * as i14 from "@angular/material/autocomplete";
import * as i15 from "@angular/material/datepicker";
import * as i16 from "@angular/material/checkbox";
import * as i17 from "@angular/material/button";
const _c0 = () => ({ standalone: true });
function AppointmentFormComponent_mat_option_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 54);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3(" ", c_r1.nombre, " ", c_r1.apellido, " \u00B7 ", c_r1.telefono, " ");
} }
function AppointmentFormComponent_mat_option_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 54);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const v_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", v_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate4(" ", v_r2.marca, " ", v_r2.modelo, " ", v_r2.anio, " \u00B7 ", v_r2.placa, " ");
} }
function AppointmentFormComponent_div_183_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 55)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 9)(5, "mat-form-field", 10)(6, "mat-label");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "mat-select", 56);
    i0.ɵɵtwoWayListener("ngModelChange", function AppointmentFormComponent_div_183_Template_mat_select_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r3 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r3.recurringPattern, $event) || (ctx_r3.recurringPattern = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(10, "mat-option", 57);
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "mat-option", 58);
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "mat-option", 59);
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "mat-form-field", 10)(20, "mat-label");
    i0.ɵɵtext(21);
    i0.ɵɵpipe(22, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "input", 60);
    i0.ɵɵtwoWayListener("ngModelChange", function AppointmentFormComponent_div_183_Template_input_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r3 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r3.recurringInterval, $event) || (ctx_r3.recurringInterval = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(24, "mat-form-field", 17)(25, "mat-label");
    i0.ɵɵtext(26);
    i0.ɵɵpipe(27, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "input", 61);
    i0.ɵɵtwoWayListener("ngModelChange", function AppointmentFormComponent_div_183_Template_input_ngModelChange_28_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r3 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r3.recurringEndDate, $event) || (ctx_r3.recurringEndDate = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelement(29, "mat-datepicker-toggle", 12)(30, "mat-datepicker", null, 3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const endDatePicker_r5 = i0.ɵɵreference(31);
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 15, "Configuraci\u00F3n de Recurrencia"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 17, "Patr\u00F3n"));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.recurringPattern);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(29, _c0));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 19, "Diario"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 21, "Semanal"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 23, "Mensual"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 25, "Intervalo"));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.recurringInterval);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(30, _c0));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 27, "Fecha Fin"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("matDatepicker", endDatePicker_r5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.recurringEndDate);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(31, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("for", endDatePicker_r5);
} }
function AppointmentFormComponent_div_184_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 62)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-form-field", 17)(5, "mat-label");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "mat-select", 63);
    i0.ɵɵtwoWayListener("ngModelChange", function AppointmentFormComponent_div_184_Template_mat_select_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r3 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r3.reminderMinutes, $event) || (ctx_r3.reminderMinutes = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(9, "mat-option", 54);
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "mat-option", 54);
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "mat-option", 54);
    i0.ɵɵtext(16);
    i0.ɵɵpipe(17, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "mat-option", 54);
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "t");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 12, "Recordatorios"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 14, "Recordar antes (minutos)"));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.reminderMinutes);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(24, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("value", 1440);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 16, "1 d\u00EDa antes"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", 60);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 18, "1 hora antes"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", 30);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(17, 20, "30 minutos antes"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("value", 15);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 22, "15 minutos antes"));
} }
export class AppointmentFormComponent {
    fb;
    storage;
    dialog;
    settingsService;
    router;
    route;
    appointmentService;
    snackBar;
    googleCalendarService;
    appointmentForm;
    isEditMode = false;
    appointmentId = null;
    pageTitle = 'Nueva Cita';
    // Autocomplete observables
    filteredCustomers$;
    filteredVehicles$;
    // Recurring appointment options
    isRecurring = false;
    recurringPattern = 'Semanal';
    recurringInterval = 1;
    recurringEndDate = null;
    // Google Calendar sync
    syncToGoogleCalendar = false;
    // Reminder settings
    reminderEnabled = false;
    reminderMinutes = [24 * 60, 60, 30]; // Default: 1 day, 1 hour, 30 minutes before
    constructor(fb, storage, dialog, settingsService, router, route, appointmentService, snackBar, googleCalendarService) {
        this.fb = fb;
        this.storage = storage;
        this.dialog = dialog;
        this.settingsService = settingsService;
        this.router = router;
        this.route = route;
        this.appointmentService = appointmentService;
        this.snackBar = snackBar;
        this.googleCalendarService = googleCalendarService;
        this.appointmentForm = this.createForm();
        this.setupCustomerPicker();
        this.setupAutocomplete();
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.appointmentId = +id;
            this.isEditMode = true;
            this.pageTitle = 'Editar Cita';
            this.loadAppointment(this.appointmentId);
        }
    }
    customers = [];
    vehicles = [];
    vehicles$ = new BehaviorSubject([]);
    setVehicles(list) {
        this.vehicles = list;
        this.vehicles$.next(list);
    }
    setupCustomerPicker() {
        this.customers = this.storage.getItem('customers') || [];
        this.storage.changes$.pipe(takeUntilDestroyed()).subscribe(key => {
            if (key === 'customers') {
                this.customers = this.storage.getItem('customers') || [];
                const selected = this.customers.find(c => c.id === +this.appointmentForm.get('clienteId')?.value);
                this.setVehicles(selected?.vehiculos || []);
            }
        });
        this.appointmentForm.get('clienteId')?.valueChanges.subscribe(id => {
            const customer = this.customers.find(c => c.id === +id);
            this.setVehicles(customer?.vehiculos || []);
            this.appointmentForm.patchValue({ vehiculoId: '', vehiculoInfo: '' }, { emitEvent: false });
            if (customer) {
                this.appointmentForm.patchValue({ clienteNombre: `${customer.nombre} ${customer.apellido}` }, { emitEvent: false });
            }
        });
        this.appointmentForm.get('vehiculoId')?.valueChanges.subscribe(id => {
            const vehicle = this.vehicles.find(v => v.id === +id);
            if (vehicle) {
                this.appointmentForm.patchValue({ vehiculoInfo: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} · ${vehicle.placa}` }, { emitEvent: false });
            }
        });
    }
    setupAutocomplete() {
        // Customer autocomplete
        this.filteredCustomers$ = this.appointmentForm.get('clienteNombre')?.valueChanges.pipe(startWith(''), map(value => this.filterCustomers(value))) || of([]);
        // Vehicle autocomplete
        this.filteredVehicles$ = combineLatest([
            this.vehicles$,
            this.appointmentForm.get('vehiculoInfo')?.valueChanges.pipe(startWith('')) || of('')
        ]).pipe(map(([vehicles, value]) => this.filterVehicles(vehicles, value)));
    }
    filterCustomers(value) {
        const filterValue = typeof value === 'string' ? value.toLowerCase() : '';
        return this.customers.filter(c => `${c.nombre} ${c.apellido} ${c.telefono}`.toLowerCase().includes(filterValue));
    }
    filterVehicles(vehicles, value) {
        const filterValue = typeof value === 'string' ? value.toLowerCase() : '';
        return vehicles.filter(v => `${v.marca} ${v.modelo} ${v.anio} ${v.placa}`.toLowerCase().includes(filterValue));
    }
    onCustomerSelected(event) {
        const customer = event.option.value;
        this.appointmentForm.patchValue({
            clienteId: customer.id,
            clienteNombre: `${customer.nombre} ${customer.apellido}`
        });
        this.setVehicles(customer.vehiculos || []);
    }
    displayCustomer(customer) {
        if (!customer)
            return '';
        if (typeof customer === 'string')
            return customer;
        return `${customer.nombre} ${customer.apellido}`;
    }
    onVehicleSelected(event) {
        const vehicle = event.option.value;
        this.appointmentForm.patchValue({
            vehiculoId: vehicle.id,
            vehiculoInfo: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} · ${vehicle.placa}`
        });
    }
    displayVehicle(vehicle) {
        if (!vehicle)
            return '';
        if (typeof vehicle === 'string')
            return vehicle;
        return `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} · ${vehicle.placa}`;
    }
    addCustomer() {
        this.dialog
            .open(QuickCustomerDialogComponent, { width: '560px', maxWidth: '95vw' })
            .afterClosed()
            .subscribe(customer => {
            if (!customer) {
                return;
            }
            this.customers = this.storage.getItem('customers') || [];
            this.appointmentForm.patchValue({ clienteId: customer.id });
            if (customer.vehiculos?.length) {
                this.appointmentForm.patchValue({ vehiculoId: customer.vehiculos[0].id });
            }
            this.snackBar.open(t('Cliente creado y seleccionado'), t('Cerrar'), { duration: 3000 });
        });
    }
    createForm() {
        return this.fb.group({
            clienteId: ['', [Validators.required]],
            clienteNombre: ['', [Validators.required]],
            vehiculoId: ['', [Validators.required]],
            vehiculoInfo: ['', [Validators.required]],
            fecha: [new Date(), [Validators.required]],
            horaInicio: ['', [Validators.required]],
            horaFin: ['', [Validators.required]],
            duracionMinutos: [this.settingsService.value.appointmentDuration, [Validators.required, Validators.min(15)]],
            tipo: ['Mantenimiento', [Validators.required]],
            descripcion: ['', [Validators.required]],
            mecanicoId: [''],
            mecanicoNombre: [''],
            estado: ['Programada', [Validators.required]],
            prioridad: ['Media', [Validators.required]],
            recordatorioEnviado: [false],
            notas: [''],
            ordenReparacionId: [''],
            isRecurring: [false],
            syncToGoogleCalendar: [false],
            reminderEnabled: [false],
            reminderMinutes: [[]]
        });
    }
    loadAppointment(id) {
        this.appointmentService.getAppointmentById(id).subscribe({
            next: (appointment) => {
                this.appointmentForm.patchValue(appointment);
            },
            error: (error) => {
                console.error('Error loading appointment:', error);
                this.snackBar.open(t('Error al cargar cita'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    checkTimeConflict() {
        const fecha = this.appointmentForm.get('fecha')?.value;
        const horaInicio = this.appointmentForm.get('horaInicio')?.value;
        const horaFin = this.appointmentForm.get('horaFin')?.value;
        if (fecha && horaInicio && horaFin) {
            const appointment = {
                fecha: new Date(fecha),
                horaInicio,
                horaFin
            };
            // This would need to be implemented in the service
            // For now, just show a placeholder
            console.log('Checking time conflict for:', appointment);
        }
    }
    onSubmit() {
        if (this.appointmentForm.valid) {
            const formValue = this.appointmentForm.value;
            const appointment = {
                ...formValue,
                fecha: new Date(formValue.fecha),
                fechaCreacion: this.isEditMode ? new Date() : new Date()
            };
            // Handle recurring appointment
            if (formValue.isRecurring) {
                this.createRecurringAppointments(appointment);
                return;
            }
            if (this.isEditMode && this.appointmentId) {
                this.appointmentService.updateAppointment(this.appointmentId, appointment).subscribe({
                    next: () => {
                        if (formValue.syncToGoogleCalendar) {
                            this.googleCalendarService.checkConnection().subscribe(connected => {
                                if (connected) {
                                    this.syncToGoogleCalendarEvent(appointment);
                                }
                                else {
                                    this.snackBar.open(t('Conecta Google Calendar en Configuración para sincronizar'), t('Cerrar'), { duration: 4000 });
                                }
                            });
                        }
                        this.snackBar.open(t('Cita actualizada exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/citas']);
                    },
                    error: (error) => {
                        console.error('Error updating appointment:', error);
                        this.snackBar.open(t('Error al actualizar cita'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
            else {
                this.appointmentService.createAppointment(appointment).subscribe({
                    next: () => {
                        if (formValue.syncToGoogleCalendar) {
                            this.googleCalendarService.checkConnection().subscribe(connected => {
                                if (connected) {
                                    this.syncToGoogleCalendarEvent(appointment);
                                }
                                else {
                                    this.snackBar.open(t('Conecta Google Calendar en Configuración para sincronizar'), t('Cerrar'), { duration: 4000 });
                                }
                            });
                        }
                        this.snackBar.open(t('Cita creada exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/citas']);
                    },
                    error: (error) => {
                        console.error('Error creating appointment:', error);
                        this.snackBar.open(t('Error al crear cita'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        }
    }
    createRecurringAppointments(appointment) {
        // This would create multiple appointments based on the recurring pattern
        // For now, just create the first one
        this.appointmentService.createAppointment(appointment).subscribe({
            next: () => {
                if (this.appointmentForm.value.syncToGoogleCalendar) {
                    this.googleCalendarService.checkConnection().subscribe(connected => {
                        if (connected) {
                            this.syncToGoogleCalendarEvent(appointment);
                        }
                        else {
                            this.snackBar.open(t('Conecta Google Calendar en Configuración para sincronizar'), t('Cerrar'), { duration: 4000 });
                        }
                    });
                }
                this.snackBar.open(t('Cita recurrente creada exitosamente'), t('Cerrar'), { duration: 3000 });
                this.router.navigate(['/citas']);
            },
            error: (error) => {
                console.error('Error creating recurring appointment:', error);
                this.snackBar.open(t('Error al crear cita recurrente'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    syncToGoogleCalendarEvent(appointment) {
        const d = appointment.fecha instanceof Date ? appointment.fecha : new Date(appointment.fecha);
        const dateStr = d.toISOString().split('T')[0];
        const title = appointment.descripcion?.trim() || appointment.tipo;
        const event = {
            summary: `${title} - ${appointment.clienteNombre}`,
            description: [
                `Tipo: ${appointment.tipo}`,
                appointment.vehiculoInfo ? `Vehículo: ${appointment.vehiculoInfo}` : '',
                appointment.mecanicoNombre ? `Mecánico: ${appointment.mecanicoNombre}` : '',
                appointment.descripcion ? `\n${appointment.descripcion}` : ''
            ].filter(s => s).join('\n'),
            start: {
                dateTime: `${dateStr}T${appointment.horaInicio}:00`,
                timeZone: 'Europe/Madrid'
            },
            end: {
                dateTime: `${dateStr}T${appointment.horaFin}:00`,
                timeZone: 'Europe/Madrid'
            }
        };
        this.googleCalendarService.createEvent(event).subscribe({
            next: () => {
                this.snackBar.open(t('Cita sincronizada con Google Calendar'), t('Cerrar'), { duration: 3000 });
            },
            error: (error) => {
                console.error('Error syncing to Google Calendar:', error);
                this.snackBar.open(t('Error al sincronizar con Google Calendar'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    cancel() {
        this.router.navigate(['/citas']);
    }
    getErrorMessage(field) {
        const control = this.appointmentForm.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('min')) {
            return t('Valor mínimo es 15 minutos');
        }
        return '';
    }
    static ɵfac = function AppointmentFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppointmentFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.StorageService), i0.ɵɵdirectiveInject(i3.MatDialog), i0.ɵɵdirectiveInject(i4.SettingsService), i0.ɵɵdirectiveInject(i5.Router), i0.ɵɵdirectiveInject(i5.ActivatedRoute), i0.ɵɵdirectiveInject(i6.AppointmentService), i0.ɵɵdirectiveInject(i7.MatSnackBar), i0.ɵɵdirectiveInject(i8.GoogleCalendarService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppointmentFormComponent, selectors: [["app-appointment-form"]], decls: 200, vars: 145, consts: [["fechaPicker", ""], ["customerAuto", "matAutocomplete"], ["vehicleAuto", "matAutocomplete"], ["endDatePicker", ""], [1, "appointment-form-container"], [1, "header-section"], ["mat-button", "", 3, "click"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "fecha", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "duracionMinutos", "type", "number", "min", "15", "required", ""], ["matInput", "", "formControlName", "horaInicio", "type", "time", "required", ""], ["matInput", "", "formControlName", "horaFin", "type", "time", "required", ""], ["type", "button", "mat-stroked-button", "", "color", "primary", 1, "h2-action", 3, "click"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "clienteNombre", "required", "", 3, "matAutocomplete"], [3, "optionSelected", "displayWith"], [3, "value", 4, "ngFor", "ngForOf"], ["matPrefix", ""], ["matInput", "", "formControlName", "vehiculoInfo", "required", "", 3, "matAutocomplete"], ["formControlName", "tipo"], ["value", "Mantenimiento"], ["value", "Reparaci\u00F3n"], ["value", "Inspecci\u00F3n"], ["value", "Diagn\u00F3stico"], ["value", "Otro"], ["formControlName", "prioridad"], ["value", "Baja"], ["value", "Media"], ["value", "Alta"], ["matInput", "", "formControlName", "descripcion", "rows", "3", "required", ""], ["matInput", "", "formControlName", "mecanicoId", "type", "number"], ["matInput", "", "formControlName", "mecanicoNombre"], ["formControlName", "estado"], ["value", "Programada"], ["value", "Confirmada"], ["value", "En Progreso"], ["value", "Completada"], ["value", "Cancelada"], ["value", "No Asisti\u00F3"], ["matInput", "", "formControlName", "ordenReparacionId", "type", "number"], [1, "checkbox-section"], ["formControlName", "recordatorioEnviado"], ["formControlName", "syncToGoogleCalendar", 3, "change"], ["formControlName", "isRecurring", 3, "change"], ["class", "recurring-section", 4, "ngIf"], ["class", "reminder-section", 4, "ngIf"], ["matInput", "", "formControlName", "notas", "rows", "3"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], [3, "value"], [1, "recurring-section"], [3, "ngModelChange", "ngModel", "ngModelOptions"], ["value", "Diario"], ["value", "Semanal"], ["value", "Mensual"], ["matInput", "", "type", "number", "min", "1", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["matInput", "", 3, "ngModelChange", "matDatepicker", "ngModel", "ngModelOptions"], [1, "reminder-section"], ["multiple", "", 3, "ngModelChange", "ngModel", "ngModelOptions"]], template: function AppointmentFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 4)(1, "div", 5)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 6);
            i0.ɵɵlistener("click", function AppointmentFormComponent_Template_button_click_5_listener() { return ctx.cancel(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "arrow_back");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "mat-card", 7)(11, "form", 8);
            i0.ɵɵlistener("ngSubmit", function AppointmentFormComponent_Template_form_ngSubmit_11_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(12, "mat-card-content")(13, "h2");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 9)(17, "mat-form-field", 10)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(21, "input", 11)(22, "mat-datepicker-toggle", 12)(23, "mat-datepicker", null, 0);
            i0.ɵɵelementStart(25, "mat-error");
            i0.ɵɵtext(26);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "mat-form-field", 10)(28, "mat-label");
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(31, "input", 13);
            i0.ɵɵelementStart(32, "mat-error");
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(34, "div", 9)(35, "mat-form-field", 10)(36, "mat-label");
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(39, "input", 14);
            i0.ɵɵelementStart(40, "mat-error");
            i0.ɵɵtext(41);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "mat-form-field", 10)(43, "mat-label");
            i0.ɵɵtext(44);
            i0.ɵɵpipe(45, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(46, "input", 15);
            i0.ɵɵelementStart(47, "mat-error");
            i0.ɵɵtext(48);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(49, "h2");
            i0.ɵɵtext(50);
            i0.ɵɵpipe(51, "t");
            i0.ɵɵelementStart(52, "button", 16);
            i0.ɵɵlistener("click", function AppointmentFormComponent_Template_button_click_52_listener() { return ctx.addCustomer(); });
            i0.ɵɵelementStart(53, "mat-icon");
            i0.ɵɵtext(54, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(55);
            i0.ɵɵpipe(56, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "div", 9)(58, "mat-form-field", 17)(59, "mat-label");
            i0.ɵɵtext(60);
            i0.ɵɵpipe(61, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(62, "input", 18);
            i0.ɵɵelementStart(63, "mat-autocomplete", 19, 1);
            i0.ɵɵlistener("optionSelected", function AppointmentFormComponent_Template_mat_autocomplete_optionSelected_63_listener($event) { return ctx.onCustomerSelected($event); });
            i0.ɵɵtemplate(65, AppointmentFormComponent_mat_option_65_Template, 2, 4, "mat-option", 20);
            i0.ɵɵpipe(66, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "mat-icon", 21);
            i0.ɵɵtext(68, "person");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "mat-error");
            i0.ɵɵtext(70);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(71, "div", 9)(72, "mat-form-field", 17)(73, "mat-label");
            i0.ɵɵtext(74);
            i0.ɵɵpipe(75, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(76, "input", 22);
            i0.ɵɵelementStart(77, "mat-autocomplete", 19, 2);
            i0.ɵɵlistener("optionSelected", function AppointmentFormComponent_Template_mat_autocomplete_optionSelected_77_listener($event) { return ctx.onVehicleSelected($event); });
            i0.ɵɵtemplate(79, AppointmentFormComponent_mat_option_79_Template, 2, 5, "mat-option", 20);
            i0.ɵɵpipe(80, "async");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "mat-icon", 21);
            i0.ɵɵtext(82, "directions_car");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(83, "mat-error");
            i0.ɵɵtext(84);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(85, "h2");
            i0.ɵɵtext(86);
            i0.ɵɵpipe(87, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "div", 9)(89, "mat-form-field", 10)(90, "mat-label");
            i0.ɵɵtext(91);
            i0.ɵɵpipe(92, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(93, "mat-select", 23)(94, "mat-option", 24);
            i0.ɵɵtext(95);
            i0.ɵɵpipe(96, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(97, "mat-option", 25);
            i0.ɵɵtext(98);
            i0.ɵɵpipe(99, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "mat-option", 26);
            i0.ɵɵtext(101);
            i0.ɵɵpipe(102, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "mat-option", 27);
            i0.ɵɵtext(104);
            i0.ɵɵpipe(105, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(106, "mat-option", 28);
            i0.ɵɵtext(107);
            i0.ɵɵpipe(108, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(109, "mat-form-field", 10)(110, "mat-label");
            i0.ɵɵtext(111);
            i0.ɵɵpipe(112, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(113, "mat-select", 29)(114, "mat-option", 30);
            i0.ɵɵtext(115);
            i0.ɵɵpipe(116, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(117, "mat-option", 31);
            i0.ɵɵtext(118);
            i0.ɵɵpipe(119, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "mat-option", 32);
            i0.ɵɵtext(121);
            i0.ɵɵpipe(122, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(123, "mat-form-field", 17)(124, "mat-label");
            i0.ɵɵtext(125);
            i0.ɵɵpipe(126, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(127, "textarea", 33);
            i0.ɵɵelementStart(128, "mat-error");
            i0.ɵɵtext(129);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(130, "h2");
            i0.ɵɵtext(131);
            i0.ɵɵpipe(132, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(133, "div", 9)(134, "mat-form-field", 10)(135, "mat-label");
            i0.ɵɵtext(136);
            i0.ɵɵpipe(137, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(138, "input", 34);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(139, "mat-form-field", 10)(140, "mat-label");
            i0.ɵɵtext(141);
            i0.ɵɵpipe(142, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(143, "input", 35);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(144, "div", 9)(145, "mat-form-field", 10)(146, "mat-label");
            i0.ɵɵtext(147);
            i0.ɵɵpipe(148, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(149, "mat-select", 36)(150, "mat-option", 37);
            i0.ɵɵtext(151);
            i0.ɵɵpipe(152, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(153, "mat-option", 38);
            i0.ɵɵtext(154);
            i0.ɵɵpipe(155, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(156, "mat-option", 39);
            i0.ɵɵtext(157);
            i0.ɵɵpipe(158, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(159, "mat-option", 40);
            i0.ɵɵtext(160);
            i0.ɵɵpipe(161, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(162, "mat-option", 41);
            i0.ɵɵtext(163);
            i0.ɵɵpipe(164, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(165, "mat-option", 42);
            i0.ɵɵtext(166);
            i0.ɵɵpipe(167, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(168, "mat-form-field", 10)(169, "mat-label");
            i0.ɵɵtext(170);
            i0.ɵɵpipe(171, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(172, "input", 43);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(173, "div", 44)(174, "mat-checkbox", 45);
            i0.ɵɵtext(175);
            i0.ɵɵpipe(176, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(177, "mat-checkbox", 46);
            i0.ɵɵlistener("change", function AppointmentFormComponent_Template_mat_checkbox_change_177_listener($event) { return ctx.syncToGoogleCalendar = $event.checked; });
            i0.ɵɵtext(178);
            i0.ɵɵpipe(179, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(180, "mat-checkbox", 47);
            i0.ɵɵlistener("change", function AppointmentFormComponent_Template_mat_checkbox_change_180_listener($event) { return ctx.isRecurring = $event.checked; });
            i0.ɵɵtext(181);
            i0.ɵɵpipe(182, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(183, AppointmentFormComponent_div_183_Template, 32, 32, "div", 48)(184, AppointmentFormComponent_div_184_Template, 21, 25, "div", 49);
            i0.ɵɵelementStart(185, "mat-form-field", 17)(186, "mat-label");
            i0.ɵɵtext(187);
            i0.ɵɵpipe(188, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(189, "textarea", 50);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(190, "mat-card-actions", 51)(191, "button", 52);
            i0.ɵɵlistener("click", function AppointmentFormComponent_Template_button_click_191_listener() { return ctx.cancel(); });
            i0.ɵɵtext(192);
            i0.ɵɵpipe(193, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(194, "button", 53)(195, "mat-icon");
            i0.ɵɵtext(196, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(197);
            i0.ɵɵpipe(198, "t");
            i0.ɵɵpipe(199, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const fechaPicker_r7 = i0.ɵɵreference(24);
            const customerAuto_r8 = i0.ɵɵreference(64);
            const vehicleAuto_r9 = i0.ɵɵreference(78);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 59, ctx.pageTitle));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 61, "Volver"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.appointmentForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 63, "Informaci\u00F3n de la Cita"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 65, "Fecha"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaPicker_r7);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaPicker_r7);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("fecha"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(30, 67, "Duraci\u00F3n (minutos)"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("duracionMinutos"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(38, 69, "Hora Inicio"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("horaInicio"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(45, 71, "Hora Fin"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("horaFin"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(51, 73, "Cliente y Veh\u00EDculo"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(56, 75, "Nuevo cliente"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(61, 77, "Cliente"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", customerAuto_r8);
            i0.ɵɵadvance();
            i0.ɵɵproperty("displayWith", ctx.displayCustomer);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(66, 79, ctx.filteredCustomers$));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("clienteNombre"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(75, 81, "Veh\u00EDculo"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matAutocomplete", vehicleAuto_r9);
            i0.ɵɵadvance();
            i0.ɵɵproperty("displayWith", ctx.displayVehicle);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind1(80, 83, ctx.filteredVehicles$));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("vehiculoInfo"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(87, 85, "Detalles del Servicio"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(92, 87, "Tipo de Servicio"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(96, 89, "Mantenimiento"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(99, 91, "Reparaci\u00F3n"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(102, 93, "Inspecci\u00F3n"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(105, 95, "Diagn\u00F3stico"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(108, 97, "Otro"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(112, 99, "Prioridad"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(116, 101, "Baja"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(119, 103, "Media"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(122, 105, "Alta"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(126, 107, "Descripci\u00F3n"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("descripcion"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(132, 109, "Asignaci\u00F3n y Estado"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(137, 111, "ID Mec\u00E1nico"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(142, 113, "Nombre Mec\u00E1nico"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(148, 115, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(152, 117, "Programada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(155, 119, "Confirmada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(158, 121, "En Progreso"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(161, 123, "Completada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(164, 125, "Cancelada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(167, 127, "No Asisti\u00F3"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(171, 129, "ID Orden de Reparaci\u00F3n"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(176, 131, "Recordatorio Enviado"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(179, 133, "Sincronizar con Google Calendar"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(182, 135, "Cita Recurrente"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.isRecurring);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.reminderEnabled);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(188, 137, "Notas"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(193, 139, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.appointmentForm.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode ? i0.ɵɵpipeBind1(198, 141, "Actualizar") : i0.ɵɵpipeBind1(199, 143, "Guardar"), " ");
        } }, dependencies: [CommonModule, i9.NgForOf, i9.NgIf, MatCardModule, i10.MatCard, i10.MatCardActions, i10.MatCardContent, MatIconModule, i11.MatIcon, MatFormFieldModule, i12.MatFormField, i12.MatLabel, i12.MatError, i12.MatPrefix, i12.MatSuffix, MatInputModule, i12.MatInput, MatSelectModule, i13.MatSelect, i13.MatOption, MatAutocompleteModule, i14.MatAutocomplete, i14.MatAutocompleteTrigger, MatDatepickerModule, i15.MatDatepicker, i15.MatDatepickerInput, i15.MatDatepickerToggle, MatNativeDateModule,
            MatCheckboxModule, i16.MatCheckbox, MatButtonModule, i17.MatButton, ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, FormsModule, i1.NgModel, i9.AsyncPipe, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppointmentFormComponent, [{
        type: Component,
        args: [{ selector: 'app-appointment-form', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatAutocompleteModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatCheckboxModule,
                    MatButtonModule,
                    TranslatePipe,
                    ReactiveFormsModule,
                    FormsModule], template: "<div class=\"appointment-form-container\">\n  <div class=\"header-section\">\n    <h1>{{ pageTitle | t }}</h1>\n    <button mat-button (click)=\"cancel()\">\n      <mat-icon>arrow_back</mat-icon>\n      {{ 'Volver' | t }}\n    </button>\n  </div>\n\n  <mat-card class=\"form-card\">\n    <form [formGroup]=\"appointmentForm\" (ngSubmit)=\"onSubmit()\">\n      <mat-card-content>\n        <h2>{{ 'Informaci\u00F3n de la Cita' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaPicker\" formControlName=\"fecha\" required>\n            <mat-datepicker-toggle matSuffix [for]=\"fechaPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaPicker></mat-datepicker>\n            <mat-error>{{ getErrorMessage('fecha') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Duraci\u00F3n (minutos)' | t }}</mat-label>\n            <input matInput formControlName=\"duracionMinutos\" type=\"number\" min=\"15\" required>\n            <mat-error>{{ getErrorMessage('duracionMinutos') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Hora Inicio' | t }}</mat-label>\n            <input matInput formControlName=\"horaInicio\" type=\"time\" required>\n            <mat-error>{{ getErrorMessage('horaInicio') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Hora Fin' | t }}</mat-label>\n            <input matInput formControlName=\"horaFin\" type=\"time\" required>\n            <mat-error>{{ getErrorMessage('horaFin') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Cliente y Veh\u00EDculo' | t }}<button type=\"button\" mat-stroked-button color=\"primary\" class=\"h2-action\" (click)=\"addCustomer()\"><mat-icon>person_add</mat-icon> {{ 'Nuevo cliente' | t }}</button></h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Cliente' | t }}</mat-label>\n            <input matInput \n                   formControlName=\"clienteNombre\" \n                   [matAutocomplete]=\"customerAuto\"\n                   required>\n            <mat-autocomplete #customerAuto=\"matAutocomplete\" [displayWith]=\"displayCustomer\" (optionSelected)=\"onCustomerSelected($event)\">\n              <mat-option *ngFor=\"let c of filteredCustomers$ | async\" [value]=\"c\">\n                {{ c.nombre }} {{ c.apellido }} \u00B7 {{ c.telefono }}\n              </mat-option>\n            </mat-autocomplete>\n            <mat-icon matPrefix>person</mat-icon>\n            <mat-error>{{ getErrorMessage('clienteNombre') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Veh\u00EDculo' | t }}</mat-label>\n            <input matInput \n                   formControlName=\"vehiculoInfo\" \n                   [matAutocomplete]=\"vehicleAuto\"\n                   required>\n            <mat-autocomplete #vehicleAuto=\"matAutocomplete\" [displayWith]=\"displayVehicle\" (optionSelected)=\"onVehicleSelected($event)\">\n              <mat-option *ngFor=\"let v of filteredVehicles$ | async\" [value]=\"v\">\n                {{ v.marca }} {{ v.modelo }} {{ v.anio }} \u00B7 {{ v.placa }}\n              </mat-option>\n            </mat-autocomplete>\n            <mat-icon matPrefix>directions_car</mat-icon>\n            <mat-error>{{ getErrorMessage('vehiculoInfo') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Detalles del Servicio' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Tipo de Servicio' | t }}</mat-label>\n            <mat-select formControlName=\"tipo\">\n              <mat-option value=\"Mantenimiento\">{{ 'Mantenimiento' | t }}</mat-option>\n              <mat-option value=\"Reparaci\u00F3n\">{{ 'Reparaci\u00F3n' | t }}</mat-option>\n              <mat-option value=\"Inspecci\u00F3n\">{{ 'Inspecci\u00F3n' | t }}</mat-option>\n              <mat-option value=\"Diagn\u00F3stico\">{{ 'Diagn\u00F3stico' | t }}</mat-option>\n              <mat-option value=\"Otro\">{{ 'Otro' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Prioridad' | t }}</mat-label>\n            <mat-select formControlName=\"prioridad\">\n              <mat-option value=\"Baja\">{{ 'Baja' | t }}</mat-option>\n              <mat-option value=\"Media\">{{ 'Media' | t }}</mat-option>\n              <mat-option value=\"Alta\">{{ 'Alta' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n        </div>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Descripci\u00F3n' | t }}</mat-label>\n          <textarea matInput formControlName=\"descripcion\" rows=\"3\" required></textarea>\n          <mat-error>{{ getErrorMessage('descripcion') }}</mat-error>\n        </mat-form-field>\n\n        <h2>{{ 'Asignaci\u00F3n y Estado' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Mec\u00E1nico' | t }}</mat-label>\n            <input matInput formControlName=\"mecanicoId\" type=\"number\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Nombre Mec\u00E1nico' | t }}</mat-label>\n            <input matInput formControlName=\"mecanicoNombre\">\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Estado' | t }}</mat-label>\n            <mat-select formControlName=\"estado\">\n              <mat-option value=\"Programada\">{{ 'Programada' | t }}</mat-option>\n              <mat-option value=\"Confirmada\">{{ 'Confirmada' | t }}</mat-option>\n              <mat-option value=\"En Progreso\">{{ 'En Progreso' | t }}</mat-option>\n              <mat-option value=\"Completada\">{{ 'Completada' | t }}</mat-option>\n              <mat-option value=\"Cancelada\">{{ 'Cancelada' | t }}</mat-option>\n              <mat-option value=\"No Asisti\u00F3\">{{ 'No Asisti\u00F3' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Orden de Reparaci\u00F3n' | t }}</mat-label>\n            <input matInput formControlName=\"ordenReparacionId\" type=\"number\">\n          </mat-form-field>\n        </div>\n\n        <div class=\"checkbox-section\">\n          <mat-checkbox formControlName=\"recordatorioEnviado\">\n            {{ 'Recordatorio Enviado' | t }}\n          </mat-checkbox>\n          <mat-checkbox formControlName=\"syncToGoogleCalendar\" (change)=\"syncToGoogleCalendar = $event.checked\">\n            {{ 'Sincronizar con Google Calendar' | t }}\n          </mat-checkbox>\n          <mat-checkbox formControlName=\"isRecurring\" (change)=\"isRecurring = $event.checked\">\n            {{ 'Cita Recurrente' | t }}\n          </mat-checkbox>\n        </div>\n\n        <div *ngIf=\"isRecurring\" class=\"recurring-section\">\n          <h3>{{ 'Configuraci\u00F3n de Recurrencia' | t }}</h3>\n          <div class=\"form-row\">\n            <mat-form-field appearance=\"outline\">\n              <mat-label>{{ 'Patr\u00F3n' | t }}</mat-label>\n              <mat-select [(ngModel)]=\"recurringPattern\" [ngModelOptions]=\"{standalone: true}\">\n                <mat-option value=\"Diario\">{{ 'Diario' | t }}</mat-option>\n                <mat-option value=\"Semanal\">{{ 'Semanal' | t }}</mat-option>\n                <mat-option value=\"Mensual\">{{ 'Mensual' | t }}</mat-option>\n              </mat-select>\n            </mat-form-field>\n            \n            <mat-form-field appearance=\"outline\">\n              <mat-label>{{ 'Intervalo' | t }}</mat-label>\n              <input matInput type=\"number\" [(ngModel)]=\"recurringInterval\" [ngModelOptions]=\"{standalone: true}\" min=\"1\">\n            </mat-form-field>\n          </div>\n          \n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Fecha Fin' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"endDatePicker\" [(ngModel)]=\"recurringEndDate\" [ngModelOptions]=\"{standalone: true}\">\n            <mat-datepicker-toggle matSuffix [for]=\"endDatePicker\"></mat-datepicker-toggle>\n            <mat-datepicker #endDatePicker></mat-datepicker>\n          </mat-form-field>\n        </div>\n\n        <div *ngIf=\"reminderEnabled\" class=\"reminder-section\">\n          <h3>{{ 'Recordatorios' | t }}</h3>\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Recordar antes (minutos)' | t }}</mat-label>\n            <mat-select [(ngModel)]=\"reminderMinutes\" [ngModelOptions]=\"{standalone: true}\" multiple>\n              <mat-option [value]=\"1440\">{{ '1 d\u00EDa antes' | t }}</mat-option>\n              <mat-option [value]=\"60\">{{ '1 hora antes' | t }}</mat-option>\n              <mat-option [value]=\"30\">{{ '30 minutos antes' | t }}</mat-option>\n              <mat-option [value]=\"15\">{{ '15 minutos antes' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n        </div>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Notas' | t }}</mat-label>\n          <textarea matInput formControlName=\"notas\" rows=\"3\"></textarea>\n        </mat-form-field>\n      </mat-card-content>\n\n      <mat-card-actions align=\"end\">\n        <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n        <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"appointmentForm.invalid\">\n          <mat-icon>save</mat-icon>\n          {{ isEditMode ? ('Actualizar' | t) : ('Guardar' | t) }}\n        </button>\n      </mat-card-actions>\n    </form>\n  </mat-card>\n</div>\n" }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.StorageService }, { type: i3.MatDialog }, { type: i4.SettingsService }, { type: i5.Router }, { type: i5.ActivatedRoute }, { type: i6.AppointmentService }, { type: i7.MatSnackBar }, { type: i8.GoogleCalendarService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppointmentFormComponent, { className: "AppointmentFormComponent", filePath: "app/features/citas/components/appointment-form/appointment-form.component.ts", lineNumber: 50 }); })();
//# sourceMappingURL=appointment-form.component.js.map