import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../core/pipes/money.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FacturacionRoutingModule } from './facturacion-routing.module';
import { InvoiceListComponent } from './components/invoice-list/invoice-list.component';
import { InvoiceFormComponent } from './components/invoice-form/invoice-form.component';
import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ExcelParserService } from './services/excel-parser.service';
import * as i0 from "@angular/core";
export class FacturacionModule {
    static ɵfac = function FacturacionModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FacturacionModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: FacturacionModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ providers: [
            ExcelParserService
        ], imports: [CommonModule,
            FormsModule,
            ReactiveFormsModule,
            FacturacionRoutingModule,
            MatTableModule,
            MatCardModule,
            MatButtonModule,
            MatIconModule,
            MatInputModule,
            MatFormFieldModule,
            MatSnackBarModule,
            MatSelectModule,
            MatChipsModule,
            MatTabsModule,
            MatDatepickerModule,
            MatNativeDateModule,
            MatProgressSpinnerModule,
            MatDialogModule,
            MatTooltipModule,
            InvoiceListComponent,
            InvoiceFormComponent,
            InvoiceDetailComponent] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FacturacionModule, [{
        type: NgModule,
        args: [{
                imports: [
                    TranslatePipe,
                    MoneyPipe,
                    CommonModule,
                    FormsModule,
                    ReactiveFormsModule,
                    FacturacionRoutingModule,
                    MatTableModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatSnackBarModule,
                    MatSelectModule,
                    MatChipsModule,
                    MatTabsModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatProgressSpinnerModule,
                    MatDialogModule,
                    MatTooltipModule,
                    InvoiceListComponent,
                    InvoiceFormComponent,
                    InvoiceDetailComponent
                ],
                providers: [
                    ExcelParserService
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(FacturacionModule, { imports: [TranslatePipe,
        MoneyPipe,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        FacturacionRoutingModule,
        MatTableModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatSnackBarModule,
        MatSelectModule,
        MatChipsModule,
        MatTabsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatProgressSpinnerModule,
        MatDialogModule,
        MatTooltipModule,
        InvoiceListComponent,
        InvoiceFormComponent,
        InvoiceDetailComponent] }); })();
//# sourceMappingURL=facturacion.module.js.map