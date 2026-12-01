import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "../../services/billing.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/forms";
import * as i6 from "@angular/material/card";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/button";
import * as i9 from "@angular/material/table";
import * as i10 from "@angular/material/input";
import * as i11 from "@angular/material/select";
import * as i12 from "@angular/material/progress-spinner";
import * as i13 from "@angular/material/tooltip";
function PaymentsListComponent_div_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 21)(1, "mat-card", 22)(2, "mat-card-content")(3, "div", 23)(4, "mat-icon");
    i0.ɵɵtext(5, "payments");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div")(7, "span", 24);
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "span", 25);
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "money");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(13, "mat-card", 22)(14, "mat-card-content")(15, "div", 23)(16, "mat-icon");
    i0.ɵɵtext(17, "receipt");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div")(19, "span", 24);
    i0.ɵɵtext(20);
    i0.ɵɵpipe(21, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "span", 25);
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(24, "mat-card", 22)(25, "mat-card-content")(26, "div", 23)(27, "mat-icon");
    i0.ɵɵtext(28, "check_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div")(30, "span", 24);
    i0.ɵɵtext(31);
    i0.ɵɵpipe(32, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "span", 25);
    i0.ɵɵtext(34);
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(35, "mat-card", 22)(36, "mat-card-content")(37, "div", 23)(38, "mat-icon");
    i0.ɵɵtext(39, "schedule");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "div")(41, "span", 24);
    i0.ɵɵtext(42);
    i0.ɵɵpipe(43, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "span", 25);
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 8, "Total Pagos"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(12, 10, ctx_r1.getTotalRevenue()));
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 12, "Total Facturas"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.filteredPayments.length);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 14, "Pagadas"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.getPaidCount());
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 16, "Pendientes"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.getPendingCount());
} }
function PaymentsListComponent_div_61_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "N\u00FAmero"));
} }
function PaymentsListComponent_div_61_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(invoice_r3.numeroFactura);
} }
function PaymentsListComponent_div_61_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cliente"));
} }
function PaymentsListComponent_div_61_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const invoice_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(invoice_r4.clienteNombre);
} }
function PaymentsListComponent_div_61_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha"));
} }
function PaymentsListComponent_div_61_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const invoice_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, invoice_r5.fechaEmision, "dd/MM/yyyy"));
} }
function PaymentsListComponent_div_61_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Total"));
} }
function PaymentsListComponent_div_61_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r6 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 1, invoice_r6.total || 0));
} }
function PaymentsListComponent_div_61_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function PaymentsListComponent_div_61_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41)(1, "span", 42);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r7 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r1.getEstadoColor(invoice_r7.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, invoice_r7.estado));
} }
function PaymentsListComponent_div_61_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "M\u00E9todo de Pago"));
} }
function PaymentsListComponent_div_61_td_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 41);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const invoice_r8 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.getPaymentMethod(invoice_r8));
} }
function PaymentsListComponent_div_61_th_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 40);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function PaymentsListComponent_div_61_td_23_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 41)(1, "button", 43);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵlistener("click", function PaymentsListComponent_div_61_td_23_Template_button_click_1_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.viewInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 43);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function PaymentsListComponent_div_61_td_23_Template_button_click_5_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.printInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "print");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(2, 2, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 4, "Imprimir"));
} }
function PaymentsListComponent_div_61_tr_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 44);
} }
function PaymentsListComponent_div_61_tr_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 45);
} }
function PaymentsListComponent_div_61_div_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 46)(1, "mat-icon");
    i0.ɵɵtext(2, "payments");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay pagos registrados"));
} }
function PaymentsListComponent_div_61_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 26)(1, "mat-card")(2, "table", 27);
    i0.ɵɵelementContainerStart(3, 28);
    i0.ɵɵtemplate(4, PaymentsListComponent_div_61_th_4_Template, 3, 3, "th", 29)(5, PaymentsListComponent_div_61_td_5_Template, 3, 1, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 31);
    i0.ɵɵtemplate(7, PaymentsListComponent_div_61_th_7_Template, 3, 3, "th", 29)(8, PaymentsListComponent_div_61_td_8_Template, 2, 1, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 32);
    i0.ɵɵtemplate(10, PaymentsListComponent_div_61_th_10_Template, 3, 3, "th", 29)(11, PaymentsListComponent_div_61_td_11_Template, 3, 4, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 33);
    i0.ɵɵtemplate(13, PaymentsListComponent_div_61_th_13_Template, 3, 3, "th", 29)(14, PaymentsListComponent_div_61_td_14_Template, 4, 3, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 34);
    i0.ɵɵtemplate(16, PaymentsListComponent_div_61_th_16_Template, 3, 3, "th", 29)(17, PaymentsListComponent_div_61_td_17_Template, 4, 5, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 35);
    i0.ɵɵtemplate(19, PaymentsListComponent_div_61_th_19_Template, 3, 3, "th", 29)(20, PaymentsListComponent_div_61_td_20_Template, 2, 1, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(21, 36);
    i0.ɵɵtemplate(22, PaymentsListComponent_div_61_th_22_Template, 3, 3, "th", 29)(23, PaymentsListComponent_div_61_td_23_Template, 9, 6, "td", 30);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(24, PaymentsListComponent_div_61_tr_24_Template, 1, 0, "tr", 37)(25, PaymentsListComponent_div_61_tr_25_Template, 1, 0, "tr", 38);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(26, PaymentsListComponent_div_61_div_26_Template, 6, 3, "div", 39);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r1.filteredPayments);
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r1.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r1.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.filteredPayments.length === 0);
} }
function PaymentsListComponent_ng_template_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 47);
    i0.ɵɵelement(1, "mat-spinner", 48);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando pagos..."));
} }
export class PaymentsListComponent {
    billingService;
    router;
    snackBar;
    payments = [];
    filteredPayments = [];
    displayedColumns = ['numeroFactura', 'clienteNombre', 'fechaEmision', 'total', 'estado', 'metodoPago', 'acciones'];
    isLoading = true;
    // Filters
    searchTerm = '';
    statusFilter = '';
    dateFrom = '';
    dateTo = '';
    constructor(billingService, router, snackBar) {
        this.billingService = billingService;
        this.router = router;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.loadPayments();
    }
    loadPayments() {
        this.isLoading = true;
        this.billingService.getInvoices().subscribe({
            next: (invoices) => {
                // Filter for paid and sent invoices
                this.payments = invoices.filter(invoice => invoice.estado === 'Pagada' ||
                    invoice.estado === 'Enviada' ||
                    (invoice.pagos && invoice.pagos.length > 0));
                this.applyFilters();
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading payments:', error);
                this.snackBar.open(t('Error al cargar pagos'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    applyFilters() {
        let filtered = [...this.payments];
        // Search filter
        if (this.searchTerm) {
            const search = this.searchTerm.toLowerCase();
            filtered = filtered.filter(invoice => invoice.numeroFactura.toLowerCase().includes(search) ||
                invoice.clienteNombre.toLowerCase().includes(search));
        }
        // Status filter
        if (this.statusFilter) {
            filtered = filtered.filter(invoice => invoice.estado === this.statusFilter);
        }
        // Date filters
        if (this.dateFrom) {
            const fromDate = new Date(this.dateFrom);
            filtered = filtered.filter(invoice => new Date(invoice.fechaEmision) >= fromDate);
        }
        if (this.dateTo) {
            const toDate = new Date(this.dateTo);
            toDate.setHours(23, 59, 59, 999); // End of day
            filtered = filtered.filter(invoice => new Date(invoice.fechaEmision) <= toDate);
        }
        this.filteredPayments = filtered;
    }
    onSearchChange() {
        this.applyFilters();
    }
    onStatusFilterChange() {
        this.applyFilters();
    }
    onDateFilterChange() {
        this.applyFilters();
    }
    clearFilters() {
        this.searchTerm = '';
        this.statusFilter = '';
        this.dateFrom = '';
        this.dateTo = '';
        this.applyFilters();
    }
    viewInvoice(id) {
        this.router.navigate(['/facturacion', id]);
    }
    printInvoice(id) {
        this.router.navigate(['/facturacion', id], { queryParams: { print: true } });
    }
    getEstadoColor(estado) {
        switch (estado) {
            case 'Borrador': return '#9e9e9e';
            case 'Enviada': return '#2196f3';
            case 'Pagada': return '#4caf50';
            case 'Vencida': return '#f44336';
            case 'Cancelada': return '#757575';
            default: return '#999';
        }
    }
    getPaymentMethod(payment) {
        if (payment.pagos && payment.pagos.length > 0) {
            return payment.pagos[payment.pagos.length - 1].metodo || 'N/A';
        }
        return payment.metodoPago || 'N/A';
    }
    getTotalPaid(invoice) {
        if (invoice.pagos && invoice.pagos.length > 0) {
            return invoice.pagos.reduce((sum, pago) => sum + (pago.monto || 0), 0);
        }
        return invoice.estado === 'Pagada' ? invoice.total : 0;
    }
    isFullyPaid(invoice) {
        return this.getTotalPaid(invoice) >= invoice.total;
    }
    getTotalRevenue() {
        return this.filteredPayments.reduce((sum, invoice) => sum + this.getTotalPaid(invoice), 0);
    }
    getPaidCount() {
        return this.filteredPayments.filter(invoice => invoice.estado === 'Pagada').length;
    }
    getPendingCount() {
        return this.filteredPayments.filter(invoice => invoice.estado === 'Enviada').length;
    }
    static ɵfac = function PaymentsListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PaymentsListComponent)(i0.ɵɵdirectiveInject(i1.BillingService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PaymentsListComponent, selectors: [["app-payments-list"]], decls: 64, vars: 47, consts: [["loading", ""], [1, "payments-list-container"], [1, "header-section"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-raised-button", "", "color", "accent", 3, "click"], [1, "filters-card"], [1, "filters-grid"], ["appearance", "outline"], ["matInput", "", 3, "ngModelChange", "ngModel", "placeholder"], ["matSuffix", ""], [3, "ngModelChange", "ngModel"], ["value", ""], ["value", "Enviada"], ["value", "Pagada"], ["value", "Vencida"], ["matInput", "", "type", "date", 3, "ngModelChange", "ngModel"], [1, "filter-actions"], ["mat-button", "", "color", "warn", 3, "click"], ["class", "summary-section", 4, "ngIf"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "summary-section"], [1, "summary-card"], [1, "summary-item"], [1, "summary-label"], [1, "summary-value"], [1, "table-section"], ["mat-table", "", 1, "payments-table", 3, "dataSource"], ["matColumnDef", "numeroFactura"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "clienteNombre"], ["matColumnDef", "fechaEmision"], ["matColumnDef", "total"], ["matColumnDef", "estado"], ["matColumnDef", "metodoPago"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "badge"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function PaymentsListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 3)(6, "button", 4);
            i0.ɵɵlistener("click", function PaymentsListComponent_Template_button_click_6_listener() { return ctx.router.navigate(["/facturacion"]); });
            i0.ɵɵelementStart(7, "mat-icon");
            i0.ɵɵtext(8, "receipt");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 5);
            i0.ɵɵlistener("click", function PaymentsListComponent_Template_button_click_11_listener() { return ctx.loadPayments(); });
            i0.ɵɵelementStart(12, "mat-icon");
            i0.ɵɵtext(13, "refresh");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(16, "mat-card", 6)(17, "mat-card-content")(18, "div", 7)(19, "mat-form-field", 8)(20, "mat-label");
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "input", 9);
            i0.ɵɵpipe(24, "t");
            i0.ɵɵtwoWayListener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_23_listener() { return ctx.onSearchChange(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "mat-icon", 10);
            i0.ɵɵtext(26, "search");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "mat-form-field", 8)(28, "mat-label");
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "mat-select", 11);
            i0.ɵɵtwoWayListener("ngModelChange", function PaymentsListComponent_Template_mat_select_ngModelChange_31_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("ngModelChange", function PaymentsListComponent_Template_mat_select_ngModelChange_31_listener() { return ctx.onStatusFilterChange(); });
            i0.ɵɵelementStart(32, "mat-option", 12);
            i0.ɵɵtext(33);
            i0.ɵɵpipe(34, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "mat-option", 13);
            i0.ɵɵtext(36);
            i0.ɵɵpipe(37, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "mat-option", 14);
            i0.ɵɵtext(39);
            i0.ɵɵpipe(40, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "mat-option", 15);
            i0.ɵɵtext(42);
            i0.ɵɵpipe(43, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(44, "mat-form-field", 8)(45, "mat-label");
            i0.ɵɵtext(46);
            i0.ɵɵpipe(47, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "input", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_48_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.dateFrom, $event) || (ctx.dateFrom = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_48_listener() { return ctx.onDateFilterChange(); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(49, "mat-form-field", 8)(50, "mat-label");
            i0.ɵɵtext(51);
            i0.ɵɵpipe(52, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "input", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_53_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.dateTo, $event) || (ctx.dateTo = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("ngModelChange", function PaymentsListComponent_Template_input_ngModelChange_53_listener() { return ctx.onDateFilterChange(); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(54, "div", 17)(55, "button", 18);
            i0.ɵɵlistener("click", function PaymentsListComponent_Template_button_click_55_listener() { return ctx.clearFilters(); });
            i0.ɵɵelementStart(56, "mat-icon");
            i0.ɵɵtext(57, "clear");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(58);
            i0.ɵɵpipe(59, "t");
            i0.ɵɵelementEnd()()()()();
            i0.ɵɵtemplate(60, PaymentsListComponent_div_60_Template, 46, 18, "div", 19)(61, PaymentsListComponent_div_61_Template, 27, 4, "div", 20)(62, PaymentsListComponent_ng_template_62_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r11 = i0.ɵɵreference(63);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 21, "Pagos"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 23, "Ver Facturas"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 25, "Actualizar"), " ");
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 27, "Buscar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵinterpolate(i0.ɵɵpipeBind1(24, 29, "N\u00FAmero o cliente...")));
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchTerm);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(30, 31, "Estado"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.statusFilter);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(34, 33, "Todos"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(37, 35, "Enviada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(40, 37, "Pagada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(43, 39, "Vencida"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(47, 41, "Fecha desde"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.dateFrom);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(52, 43, "Fecha hasta"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.dateTo);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(59, 45, "Limpiar"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r11);
        } }, dependencies: [CommonModule, i4.NgIf, FormsModule, i5.DefaultValueAccessor, i5.NgControlStatus, i5.NgModel, MatCardModule, i6.MatCard, i6.MatCardContent, MatIconModule, i7.MatIcon, MatButtonModule, i8.MatButton, i8.MatIconButton, MatTableModule, i9.MatTable, i9.MatHeaderCellDef, i9.MatHeaderRowDef, i9.MatColumnDef, i9.MatCellDef, i9.MatRowDef, i9.MatHeaderCell, i9.MatCell, i9.MatHeaderRow, i9.MatRow, MatFormFieldModule, i10.MatFormField, i10.MatLabel, i10.MatSuffix, MatInputModule, i10.MatInput, MatSelectModule, i11.MatSelect, i11.MatOption, MatProgressSpinnerModule, i12.MatProgressSpinner, MatSnackBarModule,
            MatTooltipModule, i13.MatTooltip, i4.DatePipe, MoneyPipe,
            TranslatePipe], styles: [".payments-list-container[_ngcontent-%COMP%] {\r\n  padding: 20px;\r\n  max-width: 1400px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.header-section[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.header-section[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 28px;\r\n  font-weight: 600;\r\n  color: #333;\r\n}\r\n\r\n.header-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 10px;\r\n}\r\n\r\n.filters-card[_ngcontent-%COMP%] {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.filters-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 15px;\r\n  align-items: end;\r\n}\r\n\r\n.filter-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.summary-section[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.summary-card[_ngcontent-%COMP%] {\r\n  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);\r\n  color: white;\r\n}\r\n\r\n.summary-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n}\r\n\r\n.summary-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 32px;\r\n  width: 32px;\r\n  height: 32px;\r\n}\r\n\r\n.summary-label[_ngcontent-%COMP%] {\r\n  display: block;\r\n  font-size: 14px;\r\n  opacity: 0.9;\r\n  margin-bottom: 5px;\r\n}\r\n\r\n.summary-value[_ngcontent-%COMP%] {\r\n  display: block;\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n}\r\n\r\n.table-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n}\r\n\r\n.payments-table[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n}\r\n\r\n.badge[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  padding: 4px 12px;\r\n  border-radius: 12px;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: white;\r\n  background: var(--badge);\r\n}\r\n\r\n.no-data[_ngcontent-%COMP%] {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #666;\r\n}\r\n\r\n.no-data[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n  opacity: 0.5;\r\n}\r\n\r\n.loading-container[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  color: #666;\r\n}\r\n\r\n.loading-container[_ngcontent-%COMP%]   mat-spinner[_ngcontent-%COMP%] {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .header-section[_ngcontent-%COMP%] {\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    gap: 15px;\r\n  }\r\n  \r\n  .header-actions[_ngcontent-%COMP%] {\r\n    width: 100%;\r\n    justify-content: flex-start;\r\n  }\r\n  \r\n  .filters-grid[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .summary-section[_ngcontent-%COMP%] {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PaymentsListComponent, [{
        type: Component,
        args: [{ selector: 'app-payments-list', standalone: true, imports: [
                    CommonModule,
                    FormsModule,
                    MatCardModule,
                    MatIconModule,
                    MatButtonModule,
                    MatTableModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatProgressSpinnerModule,
                    MatSnackBarModule,
                    MatTooltipModule,
                    MoneyPipe,
                    TranslatePipe
                ], template: "<div class=\"payments-list-container\">\r\n  <div class=\"header-section\">\r\n    <h1>{{ 'Pagos' | t }}</h1>\r\n    <div class=\"header-actions\">\r\n      <button mat-raised-button color=\"primary\" (click)=\"router.navigate(['/facturacion'])\">\r\n        <mat-icon>receipt</mat-icon>\r\n        {{ 'Ver Facturas' | t }}\r\n      </button>\r\n      <button mat-raised-button color=\"accent\" (click)=\"loadPayments()\">\r\n        <mat-icon>refresh</mat-icon>\r\n        {{ 'Actualizar' | t }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Filters -->\r\n  <mat-card class=\"filters-card\">\r\n    <mat-card-content>\r\n      <div class=\"filters-grid\">\r\n        <mat-form-field appearance=\"outline\">\r\n          <mat-label>{{ 'Buscar' | t }}</mat-label>\r\n          <input matInput [(ngModel)]=\"searchTerm\" (ngModelChange)=\"onSearchChange()\" placeholder=\"{{ 'N\u00FAmero o cliente...' | t }}\">\r\n          <mat-icon matSuffix>search</mat-icon>\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance=\"outline\">\r\n          <mat-label>{{ 'Estado' | t }}</mat-label>\r\n          <mat-select [(ngModel)]=\"statusFilter\" (ngModelChange)=\"onStatusFilterChange()\">\r\n            <mat-option value=\"\">{{ 'Todos' | t }}</mat-option>\r\n            <mat-option value=\"Enviada\">{{ 'Enviada' | t }}</mat-option>\r\n            <mat-option value=\"Pagada\">{{ 'Pagada' | t }}</mat-option>\r\n            <mat-option value=\"Vencida\">{{ 'Vencida' | t }}</mat-option>\r\n          </mat-select>\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance=\"outline\">\r\n          <mat-label>{{ 'Fecha desde' | t }}</mat-label>\r\n          <input matInput type=\"date\" [(ngModel)]=\"dateFrom\" (ngModelChange)=\"onDateFilterChange()\">\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance=\"outline\">\r\n          <mat-label>{{ 'Fecha hasta' | t }}</mat-label>\r\n          <input matInput type=\"date\" [(ngModel)]=\"dateTo\" (ngModelChange)=\"onDateFilterChange()\">\r\n        </mat-form-field>\r\n\r\n        <div class=\"filter-actions\">\r\n          <button mat-button color=\"warn\" (click)=\"clearFilters()\">\r\n            <mat-icon>clear</mat-icon>\r\n            {{ 'Limpiar' | t }}\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </mat-card-content>\r\n  </mat-card>\r\n\r\n  <!-- Summary Cards -->\r\n  <div class=\"summary-section\" *ngIf=\"!isLoading\">\r\n    <mat-card class=\"summary-card\">\r\n      <mat-card-content>\r\n        <div class=\"summary-item\">\r\n          <mat-icon>payments</mat-icon>\r\n          <div>\r\n            <span class=\"summary-label\">{{ 'Total Pagos' | t }}</span>\r\n            <span class=\"summary-value\">{{ getTotalRevenue() | money }}</span>\r\n          </div>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n\r\n    <mat-card class=\"summary-card\">\r\n      <mat-card-content>\r\n        <div class=\"summary-item\">\r\n          <mat-icon>receipt</mat-icon>\r\n          <div>\r\n            <span class=\"summary-label\">{{ 'Total Facturas' | t }}</span>\r\n            <span class=\"summary-value\">{{ filteredPayments.length }}</span>\r\n          </div>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n\r\n    <mat-card class=\"summary-card\">\r\n      <mat-card-content>\r\n        <div class=\"summary-item\">\r\n          <mat-icon>check_circle</mat-icon>\r\n          <div>\r\n            <span class=\"summary-label\">{{ 'Pagadas' | t }}</span>\r\n            <span class=\"summary-value\">{{ getPaidCount() }}</span>\r\n          </div>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n\r\n    <mat-card class=\"summary-card\">\r\n      <mat-card-content>\r\n        <div class=\"summary-item\">\r\n          <mat-icon>schedule</mat-icon>\r\n          <div>\r\n            <span class=\"summary-label\">{{ 'Pendientes' | t }}</span>\r\n            <span class=\"summary-value\">{{ getPendingCount() }}</span>\r\n          </div>\r\n        </div>\r\n      </mat-card-content>\r\n    </mat-card>\r\n  </div>\r\n\r\n  <!-- Payments Table -->\r\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\r\n    <mat-card>\r\n      <table mat-table [dataSource]=\"filteredPayments\" class=\"payments-table\">\r\n        <ng-container matColumnDef=\"numeroFactura\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'N\u00FAmero' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">\r\n            <strong>{{ invoice.numeroFactura }}</strong>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"clienteNombre\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Cliente' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">{{ invoice.clienteNombre }}</td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"fechaEmision\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Fecha' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">{{ invoice.fechaEmision | date:'dd/MM/yyyy' }}</td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"total\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Total' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">\r\n            <strong>{{ (invoice.total || 0) | money }}</strong>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"estado\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">\r\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(invoice.estado)\">{{ invoice.estado | t }}</span>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"metodoPago\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'M\u00E9todo de Pago' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">{{ getPaymentMethod(invoice) }}</td>\r\n        </ng-container>\r\n\r\n        <ng-container matColumnDef=\"acciones\">\r\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\r\n          <td mat-cell *matCellDef=\"let invoice\">\r\n            <button mat-icon-button (click)=\"viewInvoice(invoice.id)\" [matTooltip]=\"'Ver detalles' | t\">\r\n              <mat-icon>visibility</mat-icon>\r\n            </button>\r\n            <button mat-icon-button (click)=\"printInvoice(invoice.id)\" [matTooltip]=\"'Imprimir' | t\">\r\n              <mat-icon>print</mat-icon>\r\n            </button>\r\n          </td>\r\n        </ng-container>\r\n\r\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\r\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\r\n      </table>\r\n\r\n      <div class=\"no-data\" *ngIf=\"filteredPayments.length === 0\">\r\n        <mat-icon>payments</mat-icon>\r\n        <p>{{ 'No hay pagos registrados' | t }}</p>\r\n      </div>\r\n    </mat-card>\r\n  </div>\r\n\r\n  <ng-template #loading>\r\n    <div class=\"loading-container\">\r\n      <mat-spinner diameter=\"50\"></mat-spinner>\r\n      <p>{{ 'Cargando pagos...' | t }}</p>\r\n    </div>\r\n  </ng-template>\r\n</div>\r\n", styles: [".payments-list-container {\r\n  padding: 20px;\r\n  max-width: 1400px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.header-section {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.header-section h1 {\r\n  margin: 0;\r\n  font-size: 28px;\r\n  font-weight: 600;\r\n  color: #333;\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  gap: 10px;\r\n}\r\n\r\n.filters-card {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.filters-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 15px;\r\n  align-items: end;\r\n}\r\n\r\n.filter-actions {\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.summary-section {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.summary-card {\r\n  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);\r\n  color: white;\r\n}\r\n\r\n.summary-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n}\r\n\r\n.summary-item mat-icon {\r\n  font-size: 32px;\r\n  width: 32px;\r\n  height: 32px;\r\n}\r\n\r\n.summary-label {\r\n  display: block;\r\n  font-size: 14px;\r\n  opacity: 0.9;\r\n  margin-bottom: 5px;\r\n}\r\n\r\n.summary-value {\r\n  display: block;\r\n  font-size: 24px;\r\n  font-weight: 600;\r\n}\r\n\r\n.table-section {\r\n  margin-top: 20px;\r\n}\r\n\r\n.payments-table {\r\n  width: 100%;\r\n}\r\n\r\n.badge {\r\n  display: inline-block;\r\n  padding: 4px 12px;\r\n  border-radius: 12px;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: white;\r\n  background: var(--badge);\r\n}\r\n\r\n.no-data {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #666;\r\n}\r\n\r\n.no-data mat-icon {\r\n  font-size: 64px;\r\n  width: 64px;\r\n  height: 64px;\r\n  margin-bottom: 16px;\r\n  opacity: 0.5;\r\n}\r\n\r\n.loading-container {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  color: #666;\r\n}\r\n\r\n.loading-container mat-spinner {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .header-section {\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    gap: 15px;\r\n  }\r\n  \r\n  .header-actions {\r\n    width: 100%;\r\n    justify-content: flex-start;\r\n  }\r\n  \r\n  .filters-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .summary-section {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.BillingService }, { type: i2.Router }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PaymentsListComponent, { className: "PaymentsListComponent", filePath: "app/features/facturacion/components/payments-list/payments-list.component.ts", lineNumber: 43 }); })();
//# sourceMappingURL=payments-list.component.js.map