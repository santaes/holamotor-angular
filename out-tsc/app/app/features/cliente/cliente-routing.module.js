import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CustomerListComponent } from './components/customer-list/customer-list.component';
import { CustomerFormComponent } from './components/customer-form/customer-form.component';
import { CustomerDetailComponent } from './components/customer-detail/customer-detail.component';
import { DiagnosisManagementComponent } from './components/diagnosis-management/diagnosis-management.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const routes = [
    {
        path: '',
        component: CustomerListComponent
    },
    {
        path: 'new',
        component: CustomerFormComponent
    },
    {
        path: 'diagnoses',
        component: DiagnosisManagementComponent
    },
    {
        path: ':id',
        component: CustomerDetailComponent
    },
    {
        path: ':id/edit',
        component: CustomerFormComponent
    }
];
export class ClienteRoutingModule {
    static ɵfac = function ClienteRoutingModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ClienteRoutingModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: ClienteRoutingModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ClienteRoutingModule, [{
        type: NgModule,
        args: [{
                imports: [RouterModule.forChild(routes)],
                exports: [RouterModule]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(ClienteRoutingModule, { imports: [i1.RouterModule], exports: [RouterModule] }); })();
//# sourceMappingURL=cliente-routing.module.js.map