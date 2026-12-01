import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../core/pipes/money.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CitasRoutingModule } from './citas-routing.module';
import { AppointmentListComponent } from './components/appointment-list/appointment-list.component';
import { AppointmentFormComponent } from './components/appointment-form/appointment-form.component';
import { AppointmentDetailComponent } from './components/appointment-detail/appointment-detail.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import * as i0 from "@angular/core";
export class CitasModule {
    static ɵfac = function CitasModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CitasModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: CitasModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [CommonModule,
            FormsModule,
            ReactiveFormsModule,
            CitasRoutingModule,
            MatTableModule,
            MatCardModule,
            MatButtonModule,
            MatIconModule,
            MatInputModule,
            MatFormFieldModule,
            MatSnackBarModule,
            MatSelectModule,
            MatChipsModule,
            MatDatepickerModule,
            MatNativeDateModule,
            MatCheckboxModule,
            MatProgressSpinnerModule,
            MatTooltipModule,
            AppointmentListComponent,
            AppointmentFormComponent,
            AppointmentDetailComponent] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CitasModule, [{
        type: NgModule,
        args: [{
                imports: [
                    TranslatePipe,
                    MoneyPipe,
                    CommonModule,
                    FormsModule,
                    ReactiveFormsModule,
                    CitasRoutingModule,
                    MatTableModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatSnackBarModule,
                    MatSelectModule,
                    MatChipsModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatCheckboxModule,
                    MatProgressSpinnerModule,
                    MatTooltipModule,
                    AppointmentListComponent,
                    AppointmentFormComponent,
                    AppointmentDetailComponent
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(CitasModule, { imports: [TranslatePipe,
        MoneyPipe,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        CitasRoutingModule,
        MatTableModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatSnackBarModule,
        MatSelectModule,
        MatChipsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
        AppointmentListComponent,
        AppointmentFormComponent,
        AppointmentDetailComponent] }); })();
//# sourceMappingURL=citas.module.js.map