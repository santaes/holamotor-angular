import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { t } from '../../../../core/i18n/i18n';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import * as i0 from "@angular/core";
import * as i1 from "../../services/order.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/table";
import * as i6 from "@angular/material/button";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/card";
import * as i9 from "@angular/material/menu";
import * as i10 from "@angular/material/tooltip";
import * as i11 from "@angular/material/input";
import * as i12 from "@angular/material/select";
import * as i13 from "@angular/material/progress-spinner";
function OrderListComponent_div_37_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "N\u00FAmero"));
} }
function OrderListComponent_div_37_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const order_r2 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(order_r2.numeroOrden);
} }
function OrderListComponent_div_37_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cliente"));
} }
function OrderListComponent_div_37_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(order_r3.clienteNombre);
} }
function OrderListComponent_div_37_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Veh\u00EDculo"));
} }
function OrderListComponent_div_37_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(order_r4.vehiculoInfo);
} }
function OrderListComponent_div_37_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Fecha Ingreso"));
} }
function OrderListComponent_div_37_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const order_r5 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, order_r5.fechaIngreso, "dd/MM/yyyy"));
} }
function OrderListComponent_div_37_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function OrderListComponent_div_37_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31)(1, "span", 32);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const order_r6 = ctx.$implicit;
    const ctx_r6 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r6.getEstadoColor(order_r6.estado));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, order_r6.estado));
} }
function OrderListComponent_div_37_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Prioridad"));
} }
function OrderListComponent_div_37_td_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 31)(1, "span", 32);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const order_r8 = ctx.$implicit;
    const ctx_r6 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r6.getPrioridadColor(order_r8.prioridad));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, order_r8.prioridad));
} }
function OrderListComponent_div_37_th_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 30);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function OrderListComponent_div_37_td_23_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 31)(1, "button", 33);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_1_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.viewOrder(order_r10.id)); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 33);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_5_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.editOrder(order_r10.id)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 34);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementStart(11, "mat-icon");
    i0.ɵɵtext(12, "more_vert");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "mat-menu", null, 1)(15, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_15_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "Pendiente")); });
    i0.ɵɵtext(16);
    i0.ɵɵpipe(17, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_18_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "En Progreso")); });
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_21_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "Esperando Partes")); });
    i0.ɵɵtext(22);
    i0.ɵɵpipe(23, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_24_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "Listo")); });
    i0.ɵɵtext(25);
    i0.ɵɵpipe(26, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_27_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "Entregado")); });
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "button", 35);
    i0.ɵɵlistener("click", function OrderListComponent_div_37_td_23_Template_button_click_30_listener() { const order_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r6 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r6.updateStatus(order_r10.id, "Cancelado")); });
    i0.ɵɵtext(31);
    i0.ɵɵpipe(32, "t");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const statusMenu_r11 = i0.ɵɵreference(14);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(2, 10, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 12, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(10, 14, "Cambiar estado"))("matMenuTriggerFor", statusMenu_r11);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(17, 16, "Pendiente"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 18, "En Progreso"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(23, 20, "Esperando Partes"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(26, 22, "Listo"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(29, 24, "Entregado"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(32, 26, "Cancelado"));
} }
function OrderListComponent_div_37_tr_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 36);
} }
function OrderListComponent_div_37_tr_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 37);
} }
function OrderListComponent_div_37_div_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 38)(1, "mat-icon");
    i0.ɵɵtext(2, "build");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay \u00F3rdenes de reparaci\u00F3n"));
} }
function OrderListComponent_div_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16)(1, "mat-card")(2, "table", 17);
    i0.ɵɵelementContainerStart(3, 18);
    i0.ɵɵtemplate(4, OrderListComponent_div_37_th_4_Template, 3, 3, "th", 19)(5, OrderListComponent_div_37_td_5_Template, 3, 1, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 21);
    i0.ɵɵtemplate(7, OrderListComponent_div_37_th_7_Template, 3, 3, "th", 19)(8, OrderListComponent_div_37_td_8_Template, 2, 1, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 22);
    i0.ɵɵtemplate(10, OrderListComponent_div_37_th_10_Template, 3, 3, "th", 19)(11, OrderListComponent_div_37_td_11_Template, 2, 1, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 23);
    i0.ɵɵtemplate(13, OrderListComponent_div_37_th_13_Template, 3, 3, "th", 19)(14, OrderListComponent_div_37_td_14_Template, 3, 4, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 24);
    i0.ɵɵtemplate(16, OrderListComponent_div_37_th_16_Template, 3, 3, "th", 19)(17, OrderListComponent_div_37_td_17_Template, 4, 5, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 25);
    i0.ɵɵtemplate(19, OrderListComponent_div_37_th_19_Template, 3, 3, "th", 19)(20, OrderListComponent_div_37_td_20_Template, 4, 5, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(21, 26);
    i0.ɵɵtemplate(22, OrderListComponent_div_37_th_22_Template, 3, 3, "th", 19)(23, OrderListComponent_div_37_td_23_Template, 33, 28, "td", 20);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(24, OrderListComponent_div_37_tr_24_Template, 1, 0, "tr", 27)(25, OrderListComponent_div_37_tr_25_Template, 1, 0, "tr", 28);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(26, OrderListComponent_div_37_div_26_Template, 6, 3, "div", 29);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r6 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r6.orders);
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r6.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r6.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r6.orders.length === 0);
} }
function OrderListComponent_ng_template_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 39);
    i0.ɵɵelement(1, "mat-spinner", 40);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando \u00F3rdenes..."));
} }
export class OrderListComponent {
    orderService;
    router;
    snackBar;
    orders = [];
    displayedColumns = ['numeroOrden', 'clienteNombre', 'vehiculoInfo', 'fechaIngreso', 'estado', 'prioridad', 'acciones'];
    isLoading = true;
    filterStatus = '';
    constructor(orderService, router, snackBar) {
        this.orderService = orderService;
        this.router = router;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.loadOrders();
    }
    loadOrders() {
        this.isLoading = true;
        this.orderService.getOrders().subscribe({
            next: (data) => {
                this.orders = data;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading orders:', error);
                this.snackBar.open(t('Error al cargar órdenes'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    filterByStatus(status) {
        this.filterStatus = status;
        if (status) {
            this.orderService.getOrdersByStatus(status).subscribe({
                next: (data) => {
                    this.orders = data;
                },
                error: (error) => {
                    console.error('Error filtering orders:', error);
                }
            });
        }
        else {
            this.loadOrders();
        }
    }
    viewOrder(id) {
        this.router.navigate(['/ordenes', id]);
    }
    editOrder(id) {
        this.router.navigate(['/ordenes', id, 'edit']);
    }
    createOrder() {
        this.router.navigate(['/ordenes/new']);
    }
    updateStatus(id, newStatus) {
        this.orderService.updateOrderStatus(id, newStatus).subscribe({
            next: () => {
                this.snackBar.open(t('Estado actualizado'), t('Cerrar'), { duration: 3000 });
                this.loadOrders();
            },
            error: (error) => {
                console.error('Error updating status:', error);
                this.snackBar.open(t('Error al actualizar estado'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    getEstadoColor(estado) {
        switch (estado) {
            case 'Pendiente': return '#ff9800';
            case 'En Progreso': return '#2196f3';
            case 'Esperando Partes': return '#9c27b0';
            case 'Listo': return '#4caf50';
            case 'Entregado': return '#009688';
            case 'Cancelado': return '#f44336';
            default: return '#999';
        }
    }
    getPrioridadColor(prioridad) {
        switch (prioridad) {
            case 'Baja': return '#4caf50';
            case 'Media': return '#ff9800';
            case 'Alta': return '#f44336';
            case 'Urgente': return '#d32f2f';
            default: return '#999';
        }
    }
    static ɵfac = function OrderListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrderListComponent)(i0.ɵɵdirectiveInject(i1.OrderService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrderListComponent, selectors: [["app-order-list"]], decls: 40, vars: 33, consts: [["loading", ""], ["statusMenu", "matMenu"], [1, "order-list-container"], [1, "header-section"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "filter-section"], ["appearance", "outline"], [3, "valueChange", "selectionChange", "value"], ["value", ""], ["value", "Pendiente"], ["value", "En Progreso"], ["value", "Esperando Partes"], ["value", "Listo"], ["value", "Entregado"], ["value", "Cancelado"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "order-table", 3, "dataSource"], ["matColumnDef", "numeroOrden"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "clienteNombre"], ["matColumnDef", "vehiculoInfo"], ["matColumnDef", "fechaIngreso"], ["matColumnDef", "estado"], ["matColumnDef", "prioridad"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "badge"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", 3, "matTooltip", "matMenuTriggerFor"], ["mat-menu-item", "", 3, "click"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function OrderListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 4);
            i0.ɵɵlistener("click", function OrderListComponent_Template_button_click_5_listener() { return ctx.createOrder(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 5)(11, "mat-form-field", 6)(12, "mat-label");
            i0.ɵɵtext(13);
            i0.ɵɵpipe(14, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "mat-select", 7);
            i0.ɵɵtwoWayListener("valueChange", function OrderListComponent_Template_mat_select_valueChange_15_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("selectionChange", function OrderListComponent_Template_mat_select_selectionChange_15_listener() { return ctx.filterByStatus(ctx.filterStatus); });
            i0.ɵɵelementStart(16, "mat-option", 8);
            i0.ɵɵtext(17);
            i0.ɵɵpipe(18, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "mat-option", 9);
            i0.ɵɵtext(20);
            i0.ɵɵpipe(21, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "mat-option", 10);
            i0.ɵɵtext(23);
            i0.ɵɵpipe(24, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(25, "mat-option", 11);
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "mat-option", 12);
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "mat-option", 13);
            i0.ɵɵtext(32);
            i0.ɵɵpipe(33, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "mat-option", 14);
            i0.ɵɵtext(35);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(37, OrderListComponent_div_37_Template, 27, 4, "div", 15)(38, OrderListComponent_ng_template_38_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r12 = i0.ɵɵreference(39);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 13, "\u00D3rdenes de Reparaci\u00F3n"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 15, "Nueva Orden"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 17, "Filtrar por Estado"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("value", ctx.filterStatus);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(18, 19, "Todos"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 21, "Pendiente"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(24, 23, "En Progreso"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 25, "Esperando Partes"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(30, 27, "Listo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(33, 29, "Entregado"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(36, 31, "Cancelado"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r12);
        } }, dependencies: [CommonModule, i4.NgIf, RouterModule,
            MatTableModule, i5.MatTable, i5.MatHeaderCellDef, i5.MatHeaderRowDef, i5.MatColumnDef, i5.MatCellDef, i5.MatRowDef, i5.MatHeaderCell, i5.MatCell, i5.MatHeaderRow, i5.MatRow, MatButtonModule, i6.MatButton, i6.MatIconButton, MatIconModule, i7.MatIcon, MatCardModule, i8.MatCard, MatChipsModule,
            MatMenuModule, i9.MatMenu, i9.MatMenuItem, i9.MatMenuTrigger, MatTooltipModule, i10.MatTooltip, MatFormFieldModule, i11.MatFormField, i11.MatLabel, MatInputModule,
            MatSelectModule, i12.MatSelect, i12.MatOption, MatProgressSpinnerModule, i13.MatProgressSpinner, i4.DatePipe, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrderListComponent, [{
        type: Component,
        args: [{ selector: 'app-order-list', standalone: true, imports: [CommonModule,
                    RouterModule,
                    MatTableModule,
                    MatButtonModule,
                    MatIconModule,
                    MatCardModule,
                    MatChipsModule,
                    MatMenuModule,
                    MatTooltipModule,
                    TranslatePipe,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatProgressSpinnerModule], template: "<div class=\"order-list-container\">\n  <div class=\"header-section\">\n    <h1>{{ '\u00D3rdenes de Reparaci\u00F3n' | t }}</h1>\n    <button mat-raised-button color=\"primary\" (click)=\"createOrder()\">\n      <mat-icon>add</mat-icon>\n      {{ 'Nueva Orden' | t }}\n    </button>\n  </div>\n\n  <div class=\"filter-section\">\n    <mat-form-field appearance=\"outline\">\n      <mat-label>{{ 'Filtrar por Estado' | t }}</mat-label>\n      <mat-select [(value)]=\"filterStatus\" (selectionChange)=\"filterByStatus(filterStatus)\">\n        <mat-option value=\"\">{{ 'Todos' | t }}</mat-option>\n        <mat-option value=\"Pendiente\">{{ 'Pendiente' | t }}</mat-option>\n        <mat-option value=\"En Progreso\">{{ 'En Progreso' | t }}</mat-option>\n        <mat-option value=\"Esperando Partes\">{{ 'Esperando Partes' | t }}</mat-option>\n        <mat-option value=\"Listo\">{{ 'Listo' | t }}</mat-option>\n        <mat-option value=\"Entregado\">{{ 'Entregado' | t }}</mat-option>\n        <mat-option value=\"Cancelado\">{{ 'Cancelado' | t }}</mat-option>\n      </mat-select>\n    </mat-form-field>\n  </div>\n\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\n    <mat-card>\n      <table mat-table [dataSource]=\"orders\" class=\"order-table\">\n        <ng-container matColumnDef=\"numeroOrden\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'N\u00FAmero' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">\n            <strong>{{ order.numeroOrden }}</strong>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"clienteNombre\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Cliente' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">{{ order.clienteNombre }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"vehiculoInfo\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Veh\u00EDculo' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">{{ order.vehiculoInfo }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"fechaIngreso\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Fecha Ingreso' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">{{ order.fechaIngreso | date:'dd/MM/yyyy' }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"estado\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">\n            <span class=\"badge\" [style.--badge]=\"getEstadoColor(order.estado)\">{{ order.estado | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"prioridad\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Prioridad' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">\n            <span class=\"badge\" [style.--badge]=\"getPrioridadColor(order.prioridad)\">{{ order.prioridad | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"acciones\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\n          <td mat-cell *matCellDef=\"let order\">\n            <button mat-icon-button (click)=\"viewOrder(order.id)\" [matTooltip]=\"'Ver detalles' | t\">\n              <mat-icon>visibility</mat-icon>\n            </button>\n            <button mat-icon-button (click)=\"editOrder(order.id)\" [matTooltip]=\"'Editar' | t\">\n              <mat-icon>edit</mat-icon>\n            </button>\n            <button mat-icon-button [matTooltip]=\"'Cambiar estado' | t\" [matMenuTriggerFor]=\"statusMenu\">\n              <mat-icon>more_vert</mat-icon>\n            </button>\n            <mat-menu #statusMenu=\"matMenu\">\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'Pendiente')\">{{ 'Pendiente' | t }}</button>\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'En Progreso')\">{{ 'En Progreso' | t }}</button>\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'Esperando Partes')\">{{ 'Esperando Partes' | t }}</button>\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'Listo')\">{{ 'Listo' | t }}</button>\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'Entregado')\">{{ 'Entregado' | t }}</button>\n              <button mat-menu-item (click)=\"updateStatus(order.id, 'Cancelado')\">{{ 'Cancelado' | t }}</button>\n            </mat-menu>\n          </td>\n        </ng-container>\n\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\n      </table>\n\n      <div class=\"no-data\" *ngIf=\"orders.length === 0\">\n        <mat-icon>build</mat-icon>\n        <p>{{ 'No hay \u00F3rdenes de reparaci\u00F3n' | t }}</p>\n      </div>\n    </mat-card>\n  </div>\n\n  <ng-template #loading>\n    <div class=\"loading-container\">\n      <mat-spinner diameter=\"50\"></mat-spinner>\n      <p>{{ 'Cargando \u00F3rdenes...' | t }}</p>\n    </div>\n  </ng-template>\n</div>\n" }]
    }], () => [{ type: i1.OrderService }, { type: i2.Router }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrderListComponent, { className: "OrderListComponent", filePath: "app/features/orden-reparacion/components/order-list/order-list.component.ts", lineNumber: 42 }); })();
//# sourceMappingURL=order-list.component.js.map