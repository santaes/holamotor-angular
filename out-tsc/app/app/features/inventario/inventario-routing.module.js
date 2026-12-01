import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InventoryListComponent } from './components/inventory-list/inventory-list.component';
import { InventoryFormComponent } from './components/inventory-form/inventory-form.component';
import { InventoryDetailComponent } from './components/inventory-detail/inventory-detail.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const routes = [
    {
        path: '',
        component: InventoryListComponent
    },
    {
        path: 'new',
        component: InventoryFormComponent
    },
    {
        path: ':id',
        component: InventoryDetailComponent
    },
    {
        path: ':id/edit',
        component: InventoryFormComponent
    }
];
export class InventarioRoutingModule {
    static ɵfac = function InventarioRoutingModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InventarioRoutingModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: InventarioRoutingModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InventarioRoutingModule, [{
        type: NgModule,
        args: [{
                imports: [RouterModule.forChild(routes)],
                exports: [RouterModule]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(InventarioRoutingModule, { imports: [i1.RouterModule], exports: [RouterModule] }); })();
//# sourceMappingURL=inventario-routing.module.js.map