import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common/http";
export class PdfService {
    http;
    apiUrl = '/api';
    constructor(http) {
        this.http = http;
    }
    uploadPdf(file) {
        const formData = new FormData();
        formData.append('file', file);
        return this.http.post(`${this.apiUrl}/pdf/upload`, formData);
    }
    translateText(text, source = 'auto', target = 'en') {
        // Try server API first
        return this.http.post(`${this.apiUrl}/translate`, {
            text,
            source,
            target
        }).pipe(catchError(error => {
            console.error('Translation API error:', error);
            // Return original text if translation fails
            return of({
                translatedText: text,
                source: source,
                target: target
            });
        }));
    }
    getPdfUrl(filename) {
        return `${this.apiUrl}/pdf/${filename}`;
    }
    static ɵfac = function PdfService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PdfService)(i0.ɵɵinject(i1.HttpClient)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PdfService, factory: PdfService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PdfService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.HttpClient }], null); })();
//# sourceMappingURL=pdf.service.js.map