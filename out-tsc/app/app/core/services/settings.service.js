import { Injectable } from '@angular/core';
import { BehaviorSubject, filter } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "./storage.service";
export const DEFAULT_SETTINGS = {
    workshopName: '',
    address: '',
    phone: '',
    email: '',
    taxId: '',
    currency: 'EUR',
    taxRate: 21,
    appointmentDuration: 60,
    notifyStock: true,
    notifyAppointments: true,
    notifyInvoices: true,
    notifyOrders: true,
    notifySync: true,
    verifactuApiKey: '',
    verifactuSandbox: true
};
export const CURRENCIES = ['EUR', 'USD', 'UAH', 'RUB', 'GBP', 'PLN', 'MXN'];
/** Workshop-wide settings, stored like any other collection (shared through the server). */
export class SettingsService {
    storage;
    subject;
    settings$;
    constructor(storage) {
        this.storage = storage;
        this.subject = new BehaviorSubject(this.read());
        this.settings$ = this.subject.asObservable();
        storage.changes$.pipe(filter(key => key === 'settings')).subscribe(() => this.subject.next(this.read()));
    }
    get value() {
        return this.subject.value;
    }
    save(patch) {
        this.storage.setItem('settings', { ...this.value, ...patch });
    }
    read() {
        return { ...DEFAULT_SETTINGS, ...(this.storage.getItem('settings') || {}) };
    }
    static ɵfac = function SettingsService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SettingsService)(i0.ɵɵinject(i1.StorageService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: SettingsService, factory: SettingsService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SettingsService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.StorageService }], null); })();
//# sourceMappingURL=settings.service.js.map