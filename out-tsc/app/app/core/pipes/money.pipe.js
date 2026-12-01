import { Inject, LOCALE_ID, Pipe } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "../services/settings.service";
/** Formats an amount in the workshop currency chosen in Configuración. */
export class MoneyPipe {
    settings;
    locale;
    formatters = new Map();
    constructor(settings, locale) {
        this.settings = settings;
        this.locale = locale;
    }
    transform(value, digits = 2) {
        const currency = this.settings.value.currency || 'EUR';
        const key = `${currency}-${digits}`;
        let formatter = this.formatters.get(key);
        if (!formatter) {
            formatter = new Intl.NumberFormat(this.locale, {
                style: 'currency',
                currency,
                minimumFractionDigits: digits,
                maximumFractionDigits: digits
            });
            this.formatters.set(key, formatter);
        }
        return formatter.format(Number(value) || 0);
    }
    static ɵfac = function MoneyPipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MoneyPipe)(i0.ɵɵdirectiveInject(i1.SettingsService, 16), i0.ɵɵdirectiveInject(LOCALE_ID, 16)); };
    static ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "money", type: MoneyPipe, pure: false });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MoneyPipe, [{
        type: Pipe,
        args: [{ name: 'money', standalone: true, pure: false }]
    }], () => [{ type: i1.SettingsService }, { type: undefined, decorators: [{
                type: Inject,
                args: [LOCALE_ID]
            }] }], null); })();
//# sourceMappingURL=money.pipe.js.map