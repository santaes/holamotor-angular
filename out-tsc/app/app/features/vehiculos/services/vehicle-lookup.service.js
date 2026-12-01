import { Injectable } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class VehicleLookupService {
    http;
    apiUrl = '/api/vehicle-lookup';
    constructor(http) {
        this.http = http;
    }
    lookupByVin(vin) {
        return this.http.get(`${this.apiUrl}/vin/${encodeURIComponent(vin.trim())}`);
    }
    lookupByPlate(plate) {
        return this.http.get(`${this.apiUrl}/plate/${encodeURIComponent(plate.trim())}`);
    }
    static ɵfac = function VehicleLookupService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VehicleLookupService)(i0.ɵɵinject(i1.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: VehicleLookupService, factory: VehicleLookupService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VehicleLookupService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.HttpClient }], null); })();
//# sourceMappingURL=vehicle-lookup.service.js.map