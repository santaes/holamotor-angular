import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../core/pipes/money.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClienteRoutingModule } from './cliente-routing.module';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { CustomerFormComponent } from './components/customer-form/customer-form.component';
import { CustomerDetailComponent } from './components/customer-detail/customer-detail.component';
import { PdfUploadComponent } from '../../core/components/pdf-upload/pdf-upload.component';
import { DiagnosisManagementComponent } from './components/diagnosis-management/diagnosis-management.component';
import { CommunicationDialogComponent } from './components/communication-dialog/communication-dialog.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import * as i0 from "@angular/core";
export class ClienteModule {
    static ɵfac = function ClienteModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClienteModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: ClienteModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [CommonModule,
            FormsModule,
            ReactiveFormsModule,
            ClienteRoutingModule,
            MatTableModule,
            MatCardModule,
            MatButtonModule,
            MatIconModule,
            MatInputModule,
            MatFormFieldModule,
            MatSnackBarModule,
            MatDialogModule,
            MatSelectModule,
            MatChipsModule,
            MatTabsModule,
            MatProgressSpinnerModule,
            MatProgressBarModule,
            MatDatepickerModule,
            MatNativeDateModule,
            MatTooltipModule,
            CustomerListComponent,
            CustomerFormComponent,
            CustomerDetailComponent,
            PdfUploadComponent,
            DiagnosisManagementComponent,
            CommunicationDialogComponent] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClienteModule, [{
        type: NgModule,
        args: [{
                imports: [
                    TranslatePipe,
                    MoneyPipe,
                    CommonModule,
                    FormsModule,
                    ReactiveFormsModule,
                    ClienteRoutingModule,
                    MatTableModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatSnackBarModule,
                    MatDialogModule,
                    MatSelectModule,
                    MatChipsModule,
                    MatTabsModule,
                    MatProgressSpinnerModule,
                    MatProgressBarModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatTooltipModule,
                    CustomerListComponent,
                    CustomerFormComponent,
                    CustomerDetailComponent,
                    PdfUploadComponent,
                    DiagnosisManagementComponent,
                    CommunicationDialogComponent
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(ClienteModule, { imports: [TranslatePipe,
        MoneyPipe,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        ClienteRoutingModule,
        MatTableModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatSnackBarModule,
        MatDialogModule,
        MatSelectModule,
        MatChipsModule,
        MatTabsModule,
        MatProgressSpinnerModule,
        MatProgressBarModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatTooltipModule,
        CustomerListComponent,
        CustomerFormComponent,
        CustomerDetailComponent,
        PdfUploadComponent,
        DiagnosisManagementComponent,
        CommunicationDialogComponent] }); })();
//# sourceMappingURL=cliente.module.js.map