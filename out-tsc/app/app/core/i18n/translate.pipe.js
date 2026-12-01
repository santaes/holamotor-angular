import { Pipe } from '@angular/core';
import { t } from './i18n';
import * as i0 from "@angular/core";
export class TranslatePipe {
    transform(text) {
        return t(text);
    }
    static ɵfac = function TranslatePipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TranslatePipe)(); };
    static ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "t", type: TranslatePipe, pure: true });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TranslatePipe, [{
        type: Pipe,
        args: [{ name: 't', standalone: true }]
    }], null, null); })();
//# sourceMappingURL=translate.pipe.js.map