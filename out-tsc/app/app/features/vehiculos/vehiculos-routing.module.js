import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list.component';
import { VehicleFormComponent } from './components/vehicle-form/vehicle-form.component';
import { VehicleDetailComponent } from './components/vehicle-detail/vehicle-detail.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
const routes = [
    {
        path: '',
        component: VehicleListComponent
    },
    {
        path: 'new',
        component: VehicleFormComponent
    },
    {
        path: ':customerId/:vehicleId',
        component: VehicleDetailComponent
    },
    {
        path: ':customerId/:vehicleId/edit',
        component: VehicleFormComponent
    }
];
export class VehiculosRoutingModule {
    static ɵfac = function VehiculosRoutingModule_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehiculosRoutingModule)(); };
    static ɵmod = /*@__PURE__*/ i0.ɵɵdefineNgModule({ type: VehiculosRoutingModule });
    static ɵinj = /*@__PURE__*/ i0.ɵɵdefineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehiculosRoutingModule, [{
        type: NgModule,
        args: [{
                imports: [RouterModule.forChild(routes)],
                exports: [RouterModule]
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && i0.ɵɵsetNgModuleScope(VehiculosRoutingModule, { imports: [i1.RouterModule], exports: [RouterModule] }); })();
//# sourceMappingURL=vehiculos-routing.module.js.map