import { Component } from '@angular/core';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "../../services/billing.service";
import * as i2 from "../../services/excel-parser.service";
import * as i3 from "@angular/router";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/common";
import * as i6 from "@angular/material/card";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/progress-spinner";
import * as i9 from "@angular/material/table";
import * as i10 from "@angular/material/tooltip";
import * as i11 from "@angular/material/button";
function InvoiceListComponent_div_28_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "N\u00FAmero"));
} }
function InvoiceListComponent_div_28_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 25)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r3 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(invoice_r3.numeroFactura);
} }
function InvoiceListComponent_div_28_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cliente"));
} }
function InvoiceListComponent_div_28_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 25);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const invoice_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(invoice_r4.clienteNombre);
} }
function InvoiceListComponent_div_28_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha Emisi\u00F3n"));
} }
function InvoiceListComponent_div_28_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const invoice_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, invoice_r5.fechaEmision, "dd/MM/yyyy"));
} }
function InvoiceListComponent_div_28_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Total"));
} }
function InvoiceListComponent_div_28_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 25)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "money");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r6 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 1, invoice_r6.total || 0));
} }
function InvoiceListComponent_div_28_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function InvoiceListComponent_div_28_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 25)(1, "span", 26);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const invoice_r7 = ctx.$implicit;
    const ctx_r7 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r7.getEstadoColor(invoice_r7.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, invoice_r7.estado));
} }
function InvoiceListComponent_div_28_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 24);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function InvoiceListComponent_div_28_td_20_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 25)(1, "button", 27);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵlistener("click", function InvoiceListComponent_div_28_td_20_Template_button_click_1_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r7 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r7.viewInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 27);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function InvoiceListComponent_div_28_td_20_Template_button_click_5_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r7 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r7.printInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "print");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 27);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵlistener("click", function InvoiceListComponent_div_28_td_20_Template_button_click_9_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r7 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r7.editInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(11, "mat-icon");
    i0.ɵɵtext(12, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "button", 28);
    i0.ɵɵpipe(14, "t");
    i0.ɵɵlistener("click", function InvoiceListComponent_div_28_td_20_Template_button_click_13_listener() { const invoice_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r7 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r7.deleteInvoice(invoice_r10.id)); });
    i0.ɵɵelementStart(15, "mat-icon");
    i0.ɵɵtext(16, "delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(2, 4, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 6, "Imprimir"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(10, 8, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(14, 10, "Eliminar"));
} }
function InvoiceListComponent_div_28_tr_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 29);
} }
function InvoiceListComponent_div_28_tr_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 30);
} }
function InvoiceListComponent_div_28_div_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 31)(1, "mat-icon");
    i0.ɵɵtext(2, "receipt");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay facturas registradas"));
} }
function InvoiceListComponent_div_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11)(1, "mat-card")(2, "table", 12);
    i0.ɵɵelementContainerStart(3, 13);
    i0.ɵɵtemplate(4, InvoiceListComponent_div_28_th_4_Template, 3, 3, "th", 14)(5, InvoiceListComponent_div_28_td_5_Template, 3, 1, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 16);
    i0.ɵɵtemplate(7, InvoiceListComponent_div_28_th_7_Template, 3, 3, "th", 14)(8, InvoiceListComponent_div_28_td_8_Template, 2, 1, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 17);
    i0.ɵɵtemplate(10, InvoiceListComponent_div_28_th_10_Template, 3, 3, "th", 14)(11, InvoiceListComponent_div_28_td_11_Template, 3, 4, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 18);
    i0.ɵɵtemplate(13, InvoiceListComponent_div_28_th_13_Template, 3, 3, "th", 14)(14, InvoiceListComponent_div_28_td_14_Template, 4, 3, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 19);
    i0.ɵɵtemplate(16, InvoiceListComponent_div_28_th_16_Template, 3, 3, "th", 14)(17, InvoiceListComponent_div_28_td_17_Template, 4, 5, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 20);
    i0.ɵɵtemplate(19, InvoiceListComponent_div_28_th_19_Template, 3, 3, "th", 14)(20, InvoiceListComponent_div_28_td_20_Template, 17, 12, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(21, InvoiceListComponent_div_28_tr_21_Template, 1, 0, "tr", 21)(22, InvoiceListComponent_div_28_tr_22_Template, 1, 0, "tr", 22);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(23, InvoiceListComponent_div_28_div_23_Template, 6, 3, "div", 23);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r7 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r7.invoices);
    i0.ɵɵadvance(19);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r7.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r7.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r7.invoices.length === 0);
} }
function InvoiceListComponent_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 32);
    i0.ɵɵelement(1, "mat-spinner", 33);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando facturas..."));
} }
export class InvoiceListComponent {
    billingService;
    excelParserService;
    router;
    snackBar;
    invoices = [];
    displayedColumns = ['numeroFactura', 'clienteNombre', 'fechaEmision', 'total', 'estado', 'acciones'];
    isLoading = true;
    filterStatus = '';
    isImporting = false;
    constructor(billingService, excelParserService, router, snackBar) {
        this.billingService = billingService;
        this.excelParserService = excelParserService;
        this.router = router;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.loadInvoices();
    }
    loadInvoices() {
        this.isLoading = true;
        this.billingService.getInvoices().subscribe({
            next: (data) => {
                this.invoices = data;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading invoices:', error);
                this.snackBar.open(t('Error al cargar facturas'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    createInvoice() {
        this.router.navigate(['/facturacion/new']);
    }
    goToSandbox() {
        this.router.navigate(['/facturacion/sandbox']);
    }
    goToPayments() {
        this.router.navigate(['/facturacion/payments']);
    }
    viewInvoice(id) {
        this.router.navigate(['/facturacion', id]);
    }
    printInvoice(id) {
        this.router.navigate(['/facturacion', id], { queryParams: { print: true } });
    }
    editInvoice(id) {
        this.router.navigate(['/facturacion', id, 'edit']);
    }
    deleteInvoice(id) {
        if (confirm(t('¿Está seguro de eliminar esta factura?'))) {
            this.billingService.deleteInvoice(id).subscribe({
                next: () => {
                    this.snackBar.open(t('Factura eliminada exitosamente'), t('Cerrar'), { duration: 3000 });
                    this.loadInvoices();
                },
                error: (error) => {
                    console.error('Error deleting invoice:', error);
                    this.snackBar.open(t('Error al eliminar factura'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    onFileSelected(event) {
        const input = event.target;
        if (input.files && input.files.length > 0) {
            const file = input.files[0];
            this.importInvoiceFromExcel(file);
        }
    }
    importInvoiceFromExcel(file) {
        this.isImporting = true;
        this.excelParserService.parseInvoiceFromExcel(file).then((invoice) => {
            this.billingService.createInvoice(invoice).subscribe({
                next: (createdInvoice) => {
                    this.snackBar.open(t('Factura importada exitosamente'), t('Cerrar'), { duration: 3000 });
                    this.loadInvoices();
                    this.isImporting = false;
                },
                error: (error) => {
                    console.error('Error creating invoice:', error);
                    this.snackBar.open(t('Error al crear factura importada'), t('Cerrar'), { duration: 3000 });
                    this.isImporting = false;
                }
            });
        }, (error) => {
            console.error('Error parsing Excel file:', error);
            this.snackBar.open(t('Error al procesar archivo Excel'), t('Cerrar'), { duration: 3000 });
            this.isImporting = false;
        });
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
    static ɵfac = function InvoiceListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoiceListComponent)(i0.ɵɵdirectiveInject(i1.BillingService), i0.ɵɵdirectiveInject(i2.ExcelParserService), i0.ɵɵdirectiveInject(i3.Router), i0.ɵɵdirectiveInject(i4.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoiceListComponent, selectors: [["app-invoice-list"]], decls: 31, vars: 18, consts: [["fileInput", ""], ["loading", ""], [1, "invoice-list-container"], [1, "header-section"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-raised-button", "", "color", "accent", 3, "click", "disabled"], ["mat-raised-button", "", "color", "warn", 3, "click"], ["mat-raised-button", "", "color", "accent", 3, "click"], ["type", "file", "hidden", "", "accept", ".xlsx,.xls", 3, "change"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "invoice-table", 3, "dataSource"], ["matColumnDef", "numeroFactura"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "clienteNombre"], ["matColumnDef", "fechaEmision"], ["matColumnDef", "total"], ["matColumnDef", "estado"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "badge"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function InvoiceListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "div", 4)(6, "button", 5);
            i0.ɵɵlistener("click", function InvoiceListComponent_Template_button_click_6_listener() { return ctx.createInvoice(); });
            i0.ɵɵelementStart(7, "mat-icon");
            i0.ɵɵtext(8, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 6);
            i0.ɵɵlistener("click", function InvoiceListComponent_Template_button_click_11_listener() { i0.ɵɵrestoreView(_r1); const fileInput_r2 = i0.ɵɵreference(27); return i0.ɵɵresetView(fileInput_r2.click()); });
            i0.ɵɵelementStart(12, "mat-icon");
            i0.ɵɵtext(13, "upload_file");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "button", 7);
            i0.ɵɵlistener("click", function InvoiceListComponent_Template_button_click_16_listener() { return ctx.goToSandbox(); });
            i0.ɵɵelementStart(17, "mat-icon");
            i0.ɵɵtext(18, "science");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "button", 8);
            i0.ɵɵlistener("click", function InvoiceListComponent_Template_button_click_21_listener() { return ctx.goToPayments(); });
            i0.ɵɵelementStart(22, "mat-icon");
            i0.ɵɵtext(23, "payments");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "input", 9, 0);
            i0.ɵɵlistener("change", function InvoiceListComponent_Template_input_change_26_listener($event) { return ctx.onFileSelected($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(28, InvoiceListComponent_div_28_Template, 24, 4, "div", 10)(29, InvoiceListComponent_ng_template_29_Template, 5, 3, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r11 = i0.ɵɵreference(30);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 8, "Facturaci\u00F3n"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 10, "Nueva Factura"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.isImporting);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(15, 12, "Importar Excel"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(20, 14, "VeriFactu Sandbox"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(25, 16, "Pagos"), " ");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r11);
        } }, dependencies: [CommonModule, i5.NgIf, MatCardModule, i6.MatCard, MatIconModule, i7.MatIcon, MatProgressSpinnerModule, i8.MatProgressSpinner, MatTableModule, i9.MatTable, i9.MatHeaderCellDef, i9.MatHeaderRowDef, i9.MatColumnDef, i9.MatCellDef, i9.MatRowDef, i9.MatHeaderCell, i9.MatCell, i9.MatHeaderRow, i9.MatRow, MatTooltipModule, i10.MatTooltip, MatButtonModule, i11.MatButton, i11.MatIconButton, i5.DatePipe, TranslatePipe,
            MoneyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoiceListComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-list', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatProgressSpinnerModule,
                    MatTableModule,
                    MatTooltipModule,
                    MatButtonModule,
                    TranslatePipe,
                    MoneyPipe], template: "<div class=\"invoice-list-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Facturaci\u00F3n' | t }}</h1>\n    <div class=\"header-actions\">\n      <button mat-raised-button color=\"primary\" (click)=\"createInvoice()\">\n        <mat-icon>add</mat-icon>\n        {{ 'Nueva Factura' | t }}\n      </button>\n      <button mat-raised-button color=\"accent\" (click)=\"fileInput.click()\" [disabled]=\"isImporting\">\n        <mat-icon>upload_file</mat-icon>\n        {{ 'Importar Excel' | t }}\n      </button>\n      <button mat-raised-button color=\"warn\" (click)=\"goToSandbox()\">\n        <mat-icon>science</mat-icon>\n        {{ 'VeriFactu Sandbox' | t }}\n      </button>\n      <button mat-raised-button color=\"accent\" (click)=\"goToPayments()\">\n        <mat-icon>payments</mat-icon>\n        {{ 'Pagos' | t }}\n      </button>\n      <input type=\"file\" #fileInput hidden (change)=\"onFileSelected($event)\" accept=\".xlsx,.xls\">\n    </div>\n  </div>\n\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\n    <mat-card>\n      <table mat-table [dataSource]=\"invoices\" class=\"invoice-table\">\n        <ng-container matColumnDef=\"numeroFactura\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'N\u00FAmero' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">\n            <strong>{{ invoice.numeroFactura }}</strong>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"clienteNombre\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Cliente' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">{{ invoice.clienteNombre }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"fechaEmision\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Fecha Emisi\u00F3n' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">{{ invoice.fechaEmision | date:'dd/MM/yyyy' }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"total\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Total' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">\n            <strong>{{ (invoice.total || 0) | money }}</strong>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"estado\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(invoice.estado)\">{{ invoice.estado | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"acciones\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\n          <td mat-cell *matCellDef=\"let invoice\">\n            <button mat-icon-button (click)=\"viewInvoice(invoice.id)\" [matTooltip]=\"'Ver detalles' | t\">\n              <mat-icon>visibility</mat-icon>\n            </button>\n            <button mat-icon-button (click)=\"printInvoice(invoice.id)\" [matTooltip]=\"'Imprimir' | t\">\n              <mat-icon>print</mat-icon>\n            </button>\n            <button mat-icon-button (click)=\"editInvoice(invoice.id)\" [matTooltip]=\"'Editar' | t\">\n              <mat-icon>edit</mat-icon>\n            </button>\n            <button mat-icon-button color=\"warn\" (click)=\"deleteInvoice(invoice.id)\" [matTooltip]=\"'Eliminar' | t\">\n              <mat-icon>delete</mat-icon>\n            </button>\n          </td>\n        </ng-container>\n\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\n      </table>\n\n      <div class=\"no-data\" *ngIf=\"invoices.length === 0\">\n        <mat-icon>receipt</mat-icon>\n        <p>{{ 'No hay facturas registradas' | t }}</p>\n      </div>\n    </mat-card>\n  </div>\n\n  <ng-template #loading>\n    <div class=\"loading-container\">\n      <mat-spinner diameter=\"50\"></mat-spinner>\n      <p>{{ 'Cargando facturas...' | t }}</p>\n    </div>\n  </ng-template>\n</div>\n", styles: ["/* Layout inherited from global design system (styles.scss) */\r\n"] }]
    }], () => [{ type: i1.BillingService }, { type: i2.ExcelParserService }, { type: i3.Router }, { type: i4.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoiceListComponent, { className: "InvoiceListComponent", filePath: "app/features/facturacion/components/invoice-list/invoice-list.component.ts", lineNumber: 33 }); })();
//# sourceMappingURL=invoice-list.component.js.map