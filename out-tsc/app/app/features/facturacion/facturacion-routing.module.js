import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InvoiceListComponent } from './components/invoice-list/invoice-list.component';
import { InvoiceFormComponent } from './components/invoice-form/invoice-form.component';
import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';
import { VerifactuSandboxComponent } from './components/verifactu-sandbox/verifactu-sandbox.component';
import { PaymentsListComponent } from './components/payments-list/payments-list.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const routes = [
    {
        path: '',
        component: InvoiceListComponent
    },
    {
        path: 'new',
        component: InvoiceFormComponent
    },
    {
        path: 'sandbox',
        component: VerifactuSandboxComponent
    },
    {
        path: 'payments',
        component: PaymentsListComponent
    },
    {
        path: ':id',
        component: InvoiceDetailComponent
    },
    {
        path: ':id/edit',
        component: InvoiceFormComponent
    }
];
export class FacturacionRoutingModule {
    static ɵfac = function FacturacionRoutingModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || FacturacionRoutingModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: FacturacionRoutingModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(FacturacionRoutingModule, [{
        type: NgModule,
        args: [{
                imports: [RouterModule.forChild(routes)],
                exports: [RouterModule]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(FacturacionRoutingModule, { imports: [i1.RouterModule], exports: [RouterModule] }); })();
//# sourceMappingURL=facturacion-routing.module.js.map