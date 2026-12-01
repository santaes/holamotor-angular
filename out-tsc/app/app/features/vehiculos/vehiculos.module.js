import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehiculosRoutingModule } from './vehiculos-routing.module';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list.component';
import { VehicleFormComponent } from './components/vehicle-form/vehicle-form.component';
import { VehicleDetailComponent } from './components/vehicle-detail/vehicle-detail.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../core/pipes/money.pipe';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import * as i0 from "@angular/core";
export class VehiculosModule {
    static ɵfac = function VehiculosModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehiculosModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: VehiculosModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [CommonModule,
            FormsModule,
            ReactiveFormsModule,
            VehiculosRoutingModule,
            MatTableModule,
            MatCardModule,
            MatButtonModule,
            MatIconModule,
            MatInputModule,
            MatFormFieldModule,
            MatSnackBarModule,
            MatSelectModule,
            MatChipsModule,
            MatProgressSpinnerModule,
            MatTooltipModule,
            MatAutocompleteModule,
            MatExpansionModule,
            MatDividerModule,
            VehicleListComponent,
            VehicleFormComponent,
            VehicleDetailComponent] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehiculosModule, [{
        type: NgModule,
        args: [{
                imports: [
                    TranslatePipe,
                    MoneyPipe,
                    CommonModule,
                    FormsModule,
                    ReactiveFormsModule,
                    VehiculosRoutingModule,
                    MatTableModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatInputModule,
                    MatFormFieldModule,
                    MatSnackBarModule,
                    MatSelectModule,
                    MatChipsModule,
                    MatProgressSpinnerModule,
                    MatTooltipModule,
                    MatAutocompleteModule,
                    MatExpansionModule,
                    MatDividerModule,
                    VehicleListComponent,
                    VehicleFormComponent,
                    VehicleDetailComponent
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(VehiculosModule, { imports: [TranslatePipe,
        MoneyPipe,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        VehiculosRoutingModule,
        MatTableModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatSnackBarModule,
        MatSelectModule,
        MatChipsModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
        MatAutocompleteModule,
        MatExpansionModule,
        MatDividerModule,
        VehicleListComponent,
        VehicleFormComponent,
        VehicleDetailComponent] }); })();
//# sourceMappingURL=vehiculos.module.js.map