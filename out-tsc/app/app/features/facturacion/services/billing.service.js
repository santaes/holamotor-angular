import { Injectable } from '@angular/core';
import { of, BehaviorSubject, throwError } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/services/storage.service";
import * as i2 from "../../../core/services/verifactu.service";
// FacturaOnlineInvoiceRequest is used for type compatibility
export class BillingService {
    storageService;
    verifactuService;
    invoices$ = new BehaviorSubject([]);
    quotes$ = new BehaviorSubject([]);
    constructor(storageService, verifactuService) {
        this.storageService = storageService;
        this.verifactuService = verifactuService;
        this.loadData();
        this.storageService.changes$.subscribe(key => {
            if (['invoices', 'quotes'].includes(key)) {
                this.loadData();
            }
        });
    }
    loadData() {
        const invoices = this.storageService.getItem('invoices') || [];
        this.invoices$.next(invoices);
        const quotes = this.storageService.getItem('quotes') || [];
        this.quotes$.next(quotes);
    }
    saveInvoices(invoices) {
        this.storageService.setItem('invoices', invoices);
        this.invoices$.next(invoices);
    }
    saveQuotes(quotes) {
        this.storageService.setItem('quotes', quotes);
        this.quotes$.next(quotes);
    }
    // Invoices
    getInvoices() {
        return this.invoices$.asObservable();
    }
    getInvoiceById(id) {
        const invoices = this.invoices$.value;
        const invoice = invoices.find(i => i.id === id);
        if (invoice) {
            return of(invoice);
        }
        throw new Error('Invoice not found');
    }
    createInvoice(invoice) {
        const invoices = this.invoices$.value;
        const newInvoice = { ...invoice, id: this.generateId(invoices) };
        invoices.push(newInvoice);
        this.saveInvoices(invoices);
        return of(newInvoice);
    }
    updateInvoice(id, invoice) {
        const invoices = this.invoices$.value;
        const index = invoices.findIndex(i => i.id === id);
        if (index !== -1) {
            invoices[index] = { ...invoice, id };
            this.saveInvoices(invoices);
            return of(invoices[index]);
        }
        throw new Error('Invoice not found');
    }
    deleteInvoice(id) {
        const invoices = this.invoices$.value.filter(i => i.id !== id);
        this.saveInvoices(invoices);
        return of(void 0);
    }
    updateInvoiceStatus(id, estado) {
        const invoices = this.invoices$.value;
        const index = invoices.findIndex(i => i.id === id);
        if (index !== -1) {
            invoices[index].estado = estado;
            this.saveInvoices(invoices);
            return of(invoices[index]);
        }
        throw new Error('Invoice not found');
    }
    addPayment(invoiceId, payment) {
        const invoices = this.invoices$.value;
        const index = invoices.findIndex(i => i.id === invoiceId);
        if (index !== -1) {
            const newPayment = { ...payment, id: this.generateId(invoices[index].pagos || []) };
            if (!invoices[index].pagos)
                invoices[index].pagos = [];
            invoices[index].pagos.push(newPayment);
            const totalPaid = invoices[index].pagos.reduce((sum, p) => sum + p.monto, 0);
            if (totalPaid >= invoices[index].total) {
                invoices[index].estado = 'Pagada';
            }
            this.saveInvoices(invoices);
            return of(invoices[index]);
        }
        throw new Error('Invoice not found');
    }
    getInvoicesByCustomer(customerId) {
        const invoices = this.invoices$.value.filter(i => i.clienteId === customerId);
        return of(invoices);
    }
    getPendingInvoices() {
        const invoices = this.invoices$.value.filter(i => i.estado === 'Enviada');
        return of(invoices);
    }
    getOverdueInvoices() {
        const today = new Date();
        const invoices = this.invoices$.value.filter(i => {
            const dueDate = new Date(i.fechaVencimiento);
            return dueDate < today && i.estado === 'Enviada';
        });
        return of(invoices);
    }
    // Quotes
    getQuotes() {
        return this.quotes$.asObservable();
    }
    getQuoteById(id) {
        const quotes = this.quotes$.value;
        const quote = quotes.find(q => q.id === id);
        if (quote) {
            return of(quote);
        }
        throw new Error('Quote not found');
    }
    createQuote(quote) {
        const quotes = this.quotes$.value;
        const newQuote = { ...quote, id: this.generateId(quotes) };
        quotes.push(newQuote);
        this.saveQuotes(quotes);
        return of(newQuote);
    }
    updateQuote(id, quote) {
        const quotes = this.quotes$.value;
        const index = quotes.findIndex(q => q.id === id);
        if (index !== -1) {
            quotes[index] = { ...quote, id };
            this.saveQuotes(quotes);
            return of(quotes[index]);
        }
        throw new Error('Quote not found');
    }
    deleteQuote(id) {
        const quotes = this.quotes$.value.filter(q => q.id !== id);
        this.saveQuotes(quotes);
        return of(void 0);
    }
    updateQuoteStatus(id, estado) {
        const quotes = this.quotes$.value;
        const index = quotes.findIndex(q => q.id === id);
        if (index !== -1) {
            quotes[index].estado = estado;
            this.saveQuotes(quotes);
            return of(quotes[index]);
        }
        throw new Error('Quote not found');
    }
    convertQuoteToInvoice(quoteId) {
        const quotes = this.quotes$.value;
        const quote = quotes.find(q => q.id === quoteId);
        if (quote) {
            const invoice = {
                id: 0,
                numeroFactura: `FAC-${new Date().getFullYear()}-${String(this.generateId(this.invoices$.value) + 1).padStart(3, '0')}`,
                clienteId: quote.clienteId,
                clienteNombre: quote.clienteNombre,
                ordenReparacionId: quote.ordenReparacionId,
                numeroOrden: quote.numeroOrden,
                fechaEmision: new Date(),
                fechaVencimiento: quote.fechaValidoHasta,
                estado: 'Enviada',
                subtotal: quote.subtotal,
                impuestos: quote.impuestos,
                descuento: quote.descuento,
                total: quote.total,
                items: quote.items.map(item => ({
                    id: item.id,
                    descripcion: item.descripcion,
                    cantidad: item.cantidad,
                    precioUnitario: item.precioUnitario,
                    subtotal: item.subtotal,
                    tipo: item.tipo
                })),
                pagos: []
            };
            return this.createInvoice(invoice);
        }
        throw new Error('Quote not found');
    }
    getQuotesByCustomer(customerId) {
        const quotes = this.quotes$.value.filter(q => q.clienteId === customerId);
        return of(quotes);
    }
    // Verifactu Integration (FacturaOnline)
    sendToVerifactu(invoice, emitterNif, emitterName) {
        if (!this.verifactuService.isConfigured()) {
            return throwError(() => new Error('FacturaOnline API key not configured'));
        }
        const request = {
            factura: {
                IDEmisorFactura: emitterNif,
                NumSerieFactura: invoice.numeroFactura,
                FechaExpedicionFactura: this.formatDate(invoice.fechaEmision),
                HoraExpedicionFactura: this.formatTime(invoice.fechaEmision),
                Destinatarios: [{
                        NIF: this.extractNif(invoice.clienteNombre) || '',
                        NombreRazon: invoice.clienteNombre
                    }],
                TipoDesglose: {
                    DesgloseFactura: {
                        Sujeta: {
                            NoExenta: {
                                TipoNoExenta: 'S2',
                                DesgloseIVA: [{
                                        BaseImponible: invoice.subtotal.toFixed(2),
                                        TipoImpositivo: '21',
                                        CuotaRepercutida: invoice.impuestos.toFixed(2)
                                    }]
                            }
                        }
                    }
                },
                ImporteTotal: invoice.total.toFixed(2),
                Descripcion: invoice.notas,
                Vencimiento: this.formatDate(invoice.fechaVencimiento)
            }
        };
        return this.verifactuService.sendFacturaOnlineInvoice(request);
    }
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }
    formatTime(date) {
        return date.toTimeString().split(' ')[0].substring(0, 5);
    }
    extractNif(clienteNombre) {
        const match = clienteNombre.match(/\b[A-Z]?\d{8}[A-Z]?\b/i);
        return match ? match[0] : '';
    }
    generateId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1;
    }
    static ɵfac = function BillingService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || BillingService)(i0.ɵɵinject(i1.StorageService), i0.ɵɵinject(i2.VerifactuService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: BillingService, factory: BillingService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(BillingService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.StorageService }, { type: i2.VerifactuService }], null); })();
//# sourceMappingURL=billing.service.js.map