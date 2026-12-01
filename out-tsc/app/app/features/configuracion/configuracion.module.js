import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { SettingsComponent } from './settings.component';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
export class ConfiguracionModule {
    static ɵfac = function ConfiguracionModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ConfiguracionModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: ConfiguracionModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [CommonModule,
            ReactiveFormsModule,
            RouterModule.forChild([{ path: '', component: SettingsComponent }]),
            MatCardModule,
            MatFormFieldModule,
            MatInputModule,
            MatSelectModule,
            MatButtonModule,
            MatIconModule,
            MatSlideToggleModule,
            MatSnackBarModule,
            MatTooltipModule,
            SettingsComponent] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ConfiguracionModule, [{
        type: NgModule,
        args: [{
                imports: [
                    TranslatePipe,
                    CommonModule,
                    ReactiveFormsModule,
                    RouterModule.forChild([{ path: '', component: SettingsComponent }]),
                    MatCardModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatButtonModule,
                    MatIconModule,
                    MatSlideToggleModule,
                    MatSnackBarModule,
                    MatTooltipModule,
                    SettingsComponent
                ]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(ConfiguracionModule, { imports: [TranslatePipe,
        CommonModule,
        ReactiveFormsModule, i1.RouterModule, MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatButtonModule,
        MatIconModule,
        MatSlideToggleModule,
        MatSnackBarModule,
        MatTooltipModule,
        SettingsComponent] }); })();
//# sourceMappingURL=configuracion.module.js.map