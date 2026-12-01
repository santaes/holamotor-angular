import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { MoneyPipe } from '../../core/pipes/money.pipe';
import { t } from '../../core/i18n/i18n';
import { combineLatest } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../features/cliente/services/customer.service";
import * as i2 from "../../features/orden-reparacion/services/order.service";
import * as i3 from "../../features/facturacion/services/billing.service";
import * as i4 from "../../features/citas/services/appointment.service";
import * as i5 from "../../features/inventario/services/inventory.service";
import * as i6 from "@angular/common";
import * as i7 from "@angular/router";
import * as i8 from "@angular/material/icon";
import * as i9 from "@angular/material/button";
function DashboardComponent_a_81_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 33)(1, "span")(2, "mat-icon");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "span", 34)(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "mat-icon", 35);
    i0.ɵɵtext(12, "arrow_forward");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const action_r1 = ctx.$implicit;
    i0.ɵɵproperty("routerLink", action_r1.route);
    i0.ɵɵadvance();
    i0.ɵɵclassMap(i0.ɵɵinterpolate1("kpi-icon tone-", action_r1.tone));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(action_r1.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 7, action_r1.label));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 9, action_r1.hint));
} }
function DashboardComponent_div_91_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 36)(1, "span", 37);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 38)(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const a_r2 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 4, a_r2.time));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(a_r2.customer);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", a_r2.vehicle, " \u00B7 ", i0.ɵɵpipeBind1(9, 6, a_r2.service));
} }
function DashboardComponent_div_97_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 39)(1, "span", 40)(2, "mat-icon");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "div", 41)(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const activity_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngClass", "act-" + activity_r3.color);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(activity_r3.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 4, activity_r3.message));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 6, activity_r3.time));
} }
function DashboardComponent_div_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 42)(1, "div", 43)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 31);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementStart(8, "b");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "money");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(11, "div", 44);
    i0.ɵɵelement(12, "span");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 6, s_r4.name));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", s_r4.count, " ", i0.ɵɵpipeBind1(7, 8, "trabajos \u00B7"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 10, s_r4.revenue, 0));
    i0.ɵɵadvance(3);
    i0.ɵɵstyleProp("width", s_r4.count / ctx_r4.maxServiceCount * 100, "%");
} }
export class DashboardComponent {
    customerService;
    orderService;
    billingService;
    appointmentService;
    inventoryService;
    stats = {
        totalCustomers: 0,
        activeOrders: 0,
        pendingInvoices: 0,
        todayAppointments: 0,
        revenueThisMonth: 0,
        inventoryValue: 0
    };
    recentActivities = [];
    topServices = [];
    upcomingAppointments = [];
    quickActions = [
        { icon: 'add_task', label: 'Nueva orden', hint: 'Registrar reparación', route: '/ordenes/new', tone: 'blue' },
        { icon: 'person_add', label: 'Nuevo cliente', hint: 'Alta de cliente', route: '/clientes/new', tone: 'green' },
        { icon: 'event_available', label: 'Agendar cita', hint: 'Reservar hueco', route: '/citas/new', tone: 'violet' },
        { icon: 'request_quote', label: 'Nueva factura', hint: 'Emitir factura', route: '/facturacion/new', tone: 'orange' }
    ];
    today = new Date();
    get maxServiceCount() {
        return Math.max(...this.topServices.map(s => s.count));
    }
    get greeting() {
        const h = this.today.getHours();
        if (h < 12)
            return t('Buenos días');
        if (h < 20)
            return t('Buenas tardes');
        return t('Buenas noches');
    }
    constructor(customerService, orderService, billingService, appointmentService, inventoryService) {
        this.customerService = customerService;
        this.orderService = orderService;
        this.billingService = billingService;
        this.appointmentService = appointmentService;
        this.inventoryService = inventoryService;
    }
    ngOnInit() {
        this.loadDashboardData();
    }
    loadDashboardData() {
        combineLatest([
            this.customerService.getCustomers(),
            this.orderService.getOrders(),
            this.billingService.getInvoices(),
            this.appointmentService.getAppointmentsByDate(this.today),
            this.inventoryService.getInventoryItems()
        ]).subscribe(([customers, orders, invoices, appointments, inventory]) => {
            const ordersArr = Array.isArray(orders) ? orders : [];
            const invoicesArr = Array.isArray(invoices) ? invoices : [];
            const appointmentsArr = Array.isArray(appointments) ? appointments : [];
            const inventoryArr = Array.isArray(inventory) ? inventory : [];
            this.stats.totalCustomers = customers.length;
            this.stats.activeOrders = ordersArr.filter(o => o.estado !== 'Listo' && o.estado !== 'Entregado' && o.estado !== 'Cancelado').length;
            this.stats.pendingInvoices = invoicesArr.filter(i => i.estado === 'Enviada' || i.estado === 'Vencida').length;
            this.stats.todayAppointments = appointmentsArr.length;
            const thisMonth = new Date();
            thisMonth.setDate(1);
            thisMonth.setHours(0, 0, 0, 0);
            this.stats.revenueThisMonth = invoicesArr
                .filter(i => new Date(i.fechaEmision) >= thisMonth && i.estado === 'Pagada')
                .reduce((sum, i) => sum + (i.total || 0), 0);
            this.stats.inventoryValue = inventoryArr.reduce((sum, item) => sum + ((item.precioVenta || 0) * (item.cantidad || 0)), 0);
            this.upcomingAppointments = appointmentsArr.slice(0, 5).map(a => ({
                time: a.horaInicio,
                customer: a.clienteNombre,
                vehicle: a.vehiculoInfo,
                service: a.descripcion || a.tipo
            }));
            this.recentActivities = this.buildRecentActivities(ordersArr, invoicesArr, appointmentsArr, customers);
            this.topServices = this.buildTopServices(ordersArr);
        });
    }
    buildRecentActivities(orders, invoices, appointments, customers) {
        const activities = [];
        const now = new Date();
        orders.slice(-5).forEach(o => {
            activities.push({
                type: 'order',
                icon: 'build',
                message: `Orden #${o.numeroOrden} - ${o.vehiculoInfo}`,
                time: this.formatTimeAgo(new Date(o.fechaIngreso), now),
                color: 'primary'
            });
        });
        invoices.slice(-5).forEach(i => {
            activities.push({
                type: 'invoice',
                icon: 'receipt_long',
                message: `Factura #${i.numeroFactura} - ${i.estado} - ${this.formatMoney(i.total)}`,
                time: this.formatTimeAgo(new Date(i.fechaEmision), now),
                color: i.estado === 'Pagada' ? 'accent' : 'warn'
            });
        });
        appointments.slice(-5).forEach(a => {
            activities.push({
                type: 'appointment',
                icon: 'event',
                message: `Cita: ${a.clienteNombre} - ${a.vehiculoInfo}`,
                time: this.formatTimeAgo(new Date(a.fechaCreacion), now),
                color: 'primary'
            });
        });
        customers.slice(-3).forEach(c => {
            activities.push({
                type: 'customer',
                icon: 'person_add',
                message: `Nuevo cliente: ${c.nombre} ${c.apellido || ''}`,
                time: this.formatTimeAgo(new Date(c.fechaRegistro), now),
                color: 'primary'
            });
        });
        return activities.sort((a, b) => this.parseTimeAgo(b.time) - this.parseTimeAgo(a.time)).slice(0, 5);
    }
    buildTopServices(orders) {
        const serviceCounts = {};
        orders.forEach(o => {
            const service = o.descripcionProblema || o.trabajoRealizado || 'Servicio general';
            if (!serviceCounts[service]) {
                serviceCounts[service] = { count: 0, revenue: 0 };
            }
            serviceCounts[service].count++;
            serviceCounts[service].revenue += o.costoFinal || o.costoEstimado || 0;
        });
        return Object.entries(serviceCounts)
            .map(([name, data]) => ({ name, count: data.count, revenue: data.revenue }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);
    }
    formatTimeAgo(date, now) {
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);
        if (minutes < 1)
            return 'Hace un momento';
        if (minutes < 60)
            return `Hace ${minutes} min`;
        if (hours < 24)
            return `Hace ${hours} h`;
        return `Hace ${days} d`;
    }
    parseTimeAgo(timeStr) {
        const match = timeStr.match(/(\d+)/);
        return match ? parseInt(match[1]) : 0;
    }
    formatMoney(amount) {
        return `${amount.toFixed(2)} €`;
    }
    getRevenueColor() {
        const revenue = this.stats.revenueThisMonth;
        if (revenue > 50000)
            return 'accent';
        if (revenue > 30000)
            return 'primary';
        return 'warn';
    }
    static ɵfac = function DashboardComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DashboardComponent)(i0.ɵɵdirectiveInject(i1.CustomerService), i0.ɵɵdirectiveInject(i2.OrderService), i0.ɵɵdirectiveInject(i3.BillingService), i0.ɵɵdirectiveInject(i4.AppointmentService), i0.ɵɵdirectiveInject(i5.InventoryService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DashboardComponent, selectors: [["app-dashboard"]], decls: 107, vars: 65, consts: [[1, "dashboard"], [1, "hero"], [1, "eyebrow"], [1, "subtitle"], [1, "hero-actions"], ["mat-stroked-button", "", "routerLink", "/citas"], ["mat-flat-button", "", "color", "primary", "routerLink", "/ordenes/new"], [1, "kpis"], ["routerLink", "/clientes", 1, "kpi"], [1, "kpi-icon", "tone-blue"], [1, "kpi-label"], [1, "kpi-value"], ["routerLink", "/ordenes", 1, "kpi"], [1, "kpi-icon", "tone-orange"], ["routerLink", "/facturacion", 1, "kpi"], [1, "kpi-icon", "tone-red"], ["routerLink", "/citas", 1, "kpi"], [1, "kpi-icon", "tone-violet"], [1, "kpi", "kpi-wide", "kpi-dark"], [1, "kpi-icon"], ["routerLink", "/inventario", 1, "kpi", "kpi-wide"], [1, "kpi-icon", "tone-green"], [1, "quick"], ["class", "quick-card", 3, "routerLink", 4, "ngFor", "ngForOf"], [1, "panels"], [1, "panel"], [1, "panel-head"], ["routerLink", "/citas"], ["class", "appt", 4, "ngFor", "ngForOf"], ["class", "activity", 4, "ngFor", "ngForOf"], [1, "panel", "panel-wide"], [1, "muted"], ["class", "service", 4, "ngFor", "ngForOf"], [1, "quick-card", 3, "routerLink"], [1, "quick-text"], [1, "quick-arrow"], [1, "appt"], [1, "appt-time"], [1, "appt-body"], [1, "activity"], [1, "activity-icon", 3, "ngClass"], [1, "activity-body"], [1, "service"], [1, "service-row"], [1, "bar"]], template: function DashboardComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "section", 1)(2, "div")(3, "p", 2);
            i0.ɵɵtext(4);
            i0.ɵɵpipe(5, "date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "h1");
            i0.ɵɵtext(7);
            i0.ɵɵpipe(8, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "p", 3);
            i0.ɵɵtext(10);
            i0.ɵɵpipe(11, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "div", 4)(13, "button", 5)(14, "mat-icon");
            i0.ɵɵtext(15, "event");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(16);
            i0.ɵɵpipe(17, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "button", 6)(19, "mat-icon");
            i0.ɵɵtext(20, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(23, "section", 7)(24, "a", 8)(25, "span", 9)(26, "mat-icon");
            i0.ɵɵtext(27, "groups");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "span", 10);
            i0.ɵɵtext(29);
            i0.ɵɵpipe(30, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "span", 11);
            i0.ɵɵtext(32);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "a", 12)(34, "span", 13)(35, "mat-icon");
            i0.ɵɵtext(36, "build_circle");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "span", 10);
            i0.ɵɵtext(38);
            i0.ɵɵpipe(39, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(40, "span", 11);
            i0.ɵɵtext(41);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(42, "a", 14)(43, "span", 15)(44, "mat-icon");
            i0.ɵɵtext(45, "pending_actions");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(46, "span", 10);
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "span", 11);
            i0.ɵɵtext(50);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(51, "a", 16)(52, "span", 17)(53, "mat-icon");
            i0.ɵɵtext(54, "event");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(55, "span", 10);
            i0.ɵɵtext(56);
            i0.ɵɵpipe(57, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "span", 11);
            i0.ɵɵtext(59);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(60, "div", 18)(61, "span", 19)(62, "mat-icon");
            i0.ɵɵtext(63, "trending_up");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "span", 10);
            i0.ɵɵtext(65);
            i0.ɵɵpipe(66, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "span", 11);
            i0.ɵɵtext(68);
            i0.ɵɵpipe(69, "money");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "a", 20)(71, "span", 21)(72, "mat-icon");
            i0.ɵɵtext(73, "inventory_2");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(74, "span", 10);
            i0.ɵɵtext(75);
            i0.ɵɵpipe(76, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "span", 11);
            i0.ɵɵtext(78);
            i0.ɵɵpipe(79, "money");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(80, "section", 22);
            i0.ɵɵtemplate(81, DashboardComponent_a_81_Template, 13, 11, "a", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "section", 24)(83, "div", 25)(84, "div", 26)(85, "h2");
            i0.ɵɵtext(86);
            i0.ɵɵpipe(87, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(88, "a", 27);
            i0.ɵɵtext(89);
            i0.ɵɵpipe(90, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(91, DashboardComponent_div_91_Template, 10, 8, "div", 28);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(92, "div", 25)(93, "div", 26)(94, "h2");
            i0.ɵɵtext(95);
            i0.ɵɵpipe(96, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(97, DashboardComponent_div_97_Template, 11, 8, "div", 29);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "div", 30)(99, "div", 26)(100, "h2");
            i0.ɵɵtext(101);
            i0.ɵɵpipe(102, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "span", 31);
            i0.ɵɵtext(104);
            i0.ɵɵpipe(105, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(106, DashboardComponent_div_106_Template, 13, 13, "div", 32);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(5, 26, ctx.today, "EEEE, d 'de' MMMM"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 29, ctx.greeting));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 31, "Este es el resumen de tu taller hoy."));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(17, 33, "Ver agenda"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(22, 35, "Nueva orden"));
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(30, 37, "Clientes totales"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stats.totalCustomers);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(39, 39, "\u00D3rdenes activas"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stats.activeOrders);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 41, "Facturas pendientes"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stats.pendingInvoices);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(57, 43, "Citas hoy"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.stats.todayAppointments);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(66, 45, "Ingresos este mes"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(69, 47, ctx.stats.revenueThisMonth, 0));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(76, 50, "Valor del inventario"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(79, 52, ctx.stats.inventoryValue, 0));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.quickActions);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(87, 55, "Pr\u00F3ximas citas"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(90, 57, "Ver todas"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.upcomingAppointments);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(96, 59, "Actividad reciente"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.recentActivities);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(102, 61, "Servicios m\u00E1s solicitados"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(105, 63, "Este mes"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngForOf", ctx.topServices);
        } }, dependencies: [CommonModule, i6.NgClass, i6.NgForOf, RouterModule, i7.RouterLink, MatIconModule, i8.MatIcon, MatButtonModule, i9.MatButton, i6.DatePipe, TranslatePipe,
            MoneyPipe], styles: [".dashboard[_ngcontent-%COMP%] { max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; }\n\n.hero[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }\n.eyebrow[_ngcontent-%COMP%] { font-size: .8rem; font-weight: 600; color: var(--hm-primary); text-transform: capitalize; margin-bottom: 4px; }\n.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 1.85rem; font-weight: 800; letter-spacing: -.03em; }\n.subtitle[_ngcontent-%COMP%] { color: var(--hm-text-2); margin-top: 4px; }\n.hero-actions[_ngcontent-%COMP%] { display: flex; gap: 10px; flex-wrap: wrap; }\n.hero-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { height: 42px; }\n.hero-actions[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { margin-right: 4px; }\n\n.kpis[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n\n.kpi[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  grid-template-rows: auto auto;\n  column-gap: 14px;\n  align-items: center;\n  padding: 18px 20px;\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  box-shadow: var(--hm-shadow);\n  text-decoration: none;\n  color: inherit;\n  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;\n}\na.kpi[_ngcontent-%COMP%]:hover, .quick-card[_ngcontent-%COMP%]:hover { transform: translateY(-2px); box-shadow: var(--hm-shadow-lg); border-color: var(--hm-border-strong); }\n.kpi-wide[_ngcontent-%COMP%] { grid-column: span 2; }\n.kpi[_ngcontent-%COMP%]   .kpi-icon[_ngcontent-%COMP%] { grid-row: span 2; }\n.kpi-label[_ngcontent-%COMP%] { font-size: .8rem; color: var(--hm-text-2); font-weight: 500; align-self: end; }\n.kpi-value[_ngcontent-%COMP%] { font-size: 1.6rem; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; align-self: start; }\n\n.kpi-dark[_ngcontent-%COMP%] { background: linear-gradient(135deg, #1e3a8a, #2563eb); border-color: transparent; color: #fff; }\n.kpi-dark[_ngcontent-%COMP%]   .kpi-label[_ngcontent-%COMP%] { color: #bfdbfe; }\n.kpi-dark[_ngcontent-%COMP%]   .kpi-icon[_ngcontent-%COMP%] { background: rgba(255,255,255,.15); color: #fff; }\n\n.kpi-icon[_ngcontent-%COMP%] {\n  width: 44px; height: 44px;\n  border-radius: 12px;\n  display: grid; place-items: center;\n  flex-shrink: 0;\n}\n.tone-blue[_ngcontent-%COMP%] { background: #eff6ff; color: #2563eb; }\n.tone-green[_ngcontent-%COMP%] { background: #f0fdf4; color: #16a34a; }\n.tone-orange[_ngcontent-%COMP%] { background: #fff7ed; color: #ea580c; }\n.tone-red[_ngcontent-%COMP%] { background: #fef2f2; color: #dc2626; }\n.tone-violet[_ngcontent-%COMP%] { background: #eff6ff; color: #2563eb; }\n\n.quick[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n.quick-card[_ngcontent-%COMP%] {\n  display: flex; align-items: center; gap: 14px;\n  padding: 16px 18px;\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  text-decoration: none; color: inherit;\n  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;\n}\n.quick-text[_ngcontent-%COMP%] { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n.quick-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-weight: 600; }\n.quick-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: var(--hm-text-3); font-size: .78rem; }\n.quick-arrow[_ngcontent-%COMP%] { color: var(--hm-text-3); font-size: 20px; width: 20px; height: 20px; transition: transform .15s ease, color .15s ease; }\n.quick-card[_ngcontent-%COMP%]:hover   .quick-arrow[_ngcontent-%COMP%] { transform: translateX(3px); color: var(--hm-primary); }\n\n.panels[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }\n.panel[_ngcontent-%COMP%] {\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  box-shadow: var(--hm-shadow);\n  padding: 20px 22px;\n}\n.panel-wide[_ngcontent-%COMP%] { grid-column: span 2; }\n.panel-head[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.panel-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1rem; font-weight: 700; }\n.panel-head[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { font-size: .82rem; font-weight: 600; color: var(--hm-primary); text-decoration: none; }\n.muted[_ngcontent-%COMP%] { color: var(--hm-text-3); font-size: .82rem; }\n.muted[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { color: var(--hm-text); }\n\n.appt[_ngcontent-%COMP%], .activity[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 14px; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }\n.appt[_ngcontent-%COMP%]:last-child, .activity[_ngcontent-%COMP%]:last-child { border-bottom: none; }\n.appt-time[_ngcontent-%COMP%] {\n  min-width: 62px; text-align: center;\n  padding: 6px 0;\n  border-radius: 8px;\n  background: var(--hm-primary-soft);\n  color: var(--hm-primary);\n  font-weight: 700; font-size: .85rem;\n}\n.appt-body[_ngcontent-%COMP%], .activity-body[_ngcontent-%COMP%] { display: flex; flex-direction: column; min-width: 0; }\n.appt-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-weight: 600; }\n.appt-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .activity-body[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: var(--hm-text-3); font-size: .78rem; }\n.activity-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { color: var(--hm-text); font-size: .875rem; }\n\n.activity-icon[_ngcontent-%COMP%] { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0; }\n.activity-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { font-size: 20px; width: 20px; height: 20px; }\n.act-primary[_ngcontent-%COMP%] { background: #eff6ff; color: #2563eb; }\n.act-accent[_ngcontent-%COMP%] { background: #f0fdf4; color: #16a34a; }\n.act-warn[_ngcontent-%COMP%] { background: #fff7ed; color: #ea580c; }\n\n.service[_ngcontent-%COMP%] { padding: 8px 0; }\n.service-row[_ngcontent-%COMP%] { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 6px; flex-wrap: wrap; }\n.service-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-weight: 600; font-size: .875rem; }\n.bar[_ngcontent-%COMP%] { height: 8px; border-radius: 999px; background: #f1f5f9; overflow: hidden; }\n.bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #2563eb, #60a5fa); }\n\n@media (max-width: 1100px) {\n  .kpis[_ngcontent-%COMP%], .quick[_ngcontent-%COMP%] { grid-template-columns: repeat(2, 1fr); }\n}\n@media (max-width: 760px) {\n  .kpis[_ngcontent-%COMP%], .quick[_ngcontent-%COMP%], .panels[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .kpi-wide[_ngcontent-%COMP%], .panel-wide[_ngcontent-%COMP%] { grid-column: auto; }\n  .hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 1.5rem; }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DashboardComponent, [{
        type: Component,
        args: [{ selector: 'app-dashboard', standalone: true, imports: [
                    CommonModule,
                    RouterModule,
                    MatIconModule,
                    MatButtonModule,
                    TranslatePipe,
                    MoneyPipe
                ], template: "<div class=\"dashboard\">\n  <section class=\"hero\">\n    <div>\n      <p class=\"eyebrow\">{{ today | date:'EEEE, d \\'de\\' MMMM' }}</p>\n      <h1>{{ greeting | t }}</h1>\n      <p class=\"subtitle\">{{ 'Este es el resumen de tu taller hoy.' | t }}</p>\n    </div>\n    <div class=\"hero-actions\">\n      <button mat-stroked-button routerLink=\"/citas\"><mat-icon>event</mat-icon> {{ 'Ver agenda' | t }}</button>\n      <button mat-flat-button color=\"primary\" routerLink=\"/ordenes/new\"><mat-icon>add</mat-icon> {{ 'Nueva orden' | t }}</button>\n    </div>\n  </section>\n\n  <section class=\"kpis\">\n    <a class=\"kpi\" routerLink=\"/clientes\">\n      <span class=\"kpi-icon tone-blue\"><mat-icon>groups</mat-icon></span>\n      <span class=\"kpi-label\">{{ 'Clientes totales' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.totalCustomers }}</span>\n    </a>\n    <a class=\"kpi\" routerLink=\"/ordenes\">\n      <span class=\"kpi-icon tone-orange\"><mat-icon>build_circle</mat-icon></span>\n      <span class=\"kpi-label\">{{ '\u00D3rdenes activas' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.activeOrders }}</span>\n    </a>\n    <a class=\"kpi\" routerLink=\"/facturacion\">\n      <span class=\"kpi-icon tone-red\"><mat-icon>pending_actions</mat-icon></span>\n      <span class=\"kpi-label\">{{ 'Facturas pendientes' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.pendingInvoices }}</span>\n    </a>\n    <a class=\"kpi\" routerLink=\"/citas\">\n      <span class=\"kpi-icon tone-violet\"><mat-icon>event</mat-icon></span>\n      <span class=\"kpi-label\">{{ 'Citas hoy' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.todayAppointments }}</span>\n    </a>\n    <div class=\"kpi kpi-wide kpi-dark\">\n      <span class=\"kpi-icon\"><mat-icon>trending_up</mat-icon></span>\n      <span class=\"kpi-label\">{{ 'Ingresos este mes' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.revenueThisMonth | money:0 }}</span>\n    </div>\n    <a class=\"kpi kpi-wide\" routerLink=\"/inventario\">\n      <span class=\"kpi-icon tone-green\"><mat-icon>inventory_2</mat-icon></span>\n      <span class=\"kpi-label\">{{ 'Valor del inventario' | t }}</span>\n      <span class=\"kpi-value\">{{ stats.inventoryValue | money:0 }}</span>\n    </a>\n  </section>\n\n  <section class=\"quick\">\n    <a *ngFor=\"let action of quickActions\" class=\"quick-card\" [routerLink]=\"action.route\">\n      <span class=\"kpi-icon tone-{{ action.tone }}\"><mat-icon>{{ action.icon }}</mat-icon></span>\n      <span class=\"quick-text\">\n        <strong>{{ action.label | t }}</strong>\n        <small>{{ action.hint | t }}</small>\n      </span>\n      <mat-icon class=\"quick-arrow\">arrow_forward</mat-icon>\n    </a>\n  </section>\n\n  <section class=\"panels\">\n    <div class=\"panel\">\n      <div class=\"panel-head\">\n        <h2>{{ 'Pr\u00F3ximas citas' | t }}</h2>\n        <a routerLink=\"/citas\">{{ 'Ver todas' | t }}</a>\n      </div>\n      <div class=\"appt\" *ngFor=\"let a of upcomingAppointments\">\n        <span class=\"appt-time\">{{ a.time | t }}</span>\n        <div class=\"appt-body\">\n          <strong>{{ a.customer }}</strong>\n          <small>{{ a.vehicle }} \u00B7 {{ a.service | t }}</small>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"panel\">\n      <div class=\"panel-head\">\n        <h2>{{ 'Actividad reciente' | t }}</h2>\n      </div>\n      <div class=\"activity\" *ngFor=\"let activity of recentActivities\">\n        <span class=\"activity-icon\" [ngClass]=\"'act-' + activity.color\"><mat-icon>{{ activity.icon }}</mat-icon></span>\n        <div class=\"activity-body\">\n          <p>{{ activity.message | t }}</p>\n          <small>{{ activity.time | t }}</small>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"panel panel-wide\">\n      <div class=\"panel-head\">\n        <h2>{{ 'Servicios m\u00E1s solicitados' | t }}</h2>\n        <span class=\"muted\">{{ 'Este mes' | t }}</span>\n      </div>\n      <div class=\"service\" *ngFor=\"let s of topServices\">\n        <div class=\"service-row\">\n          <strong>{{ s.name | t }}</strong>\n          <span class=\"muted\">{{ s.count }} {{ 'trabajos \u00B7' | t }} <b>{{ s.revenue | money:0 }}</b></span>\n        </div>\n        <div class=\"bar\"><span [style.width.%]=\"(s.count / maxServiceCount) * 100\"></span></div>\n      </div>\n    </div>\n  </section>\n</div>\n", styles: [".dashboard { max-width: 1280px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; }\n\n.hero { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }\n.eyebrow { font-size: .8rem; font-weight: 600; color: var(--hm-primary); text-transform: capitalize; margin-bottom: 4px; }\n.hero h1 { font-size: 1.85rem; font-weight: 800; letter-spacing: -.03em; }\n.subtitle { color: var(--hm-text-2); margin-top: 4px; }\n.hero-actions { display: flex; gap: 10px; flex-wrap: wrap; }\n.hero-actions button { height: 42px; }\n.hero-actions mat-icon { margin-right: 4px; }\n\n.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n\n.kpi {\n  display: grid;\n  grid-template-columns: auto 1fr;\n  grid-template-rows: auto auto;\n  column-gap: 14px;\n  align-items: center;\n  padding: 18px 20px;\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  box-shadow: var(--hm-shadow);\n  text-decoration: none;\n  color: inherit;\n  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;\n}\na.kpi:hover, .quick-card:hover { transform: translateY(-2px); box-shadow: var(--hm-shadow-lg); border-color: var(--hm-border-strong); }\n.kpi-wide { grid-column: span 2; }\n.kpi .kpi-icon { grid-row: span 2; }\n.kpi-label { font-size: .8rem; color: var(--hm-text-2); font-weight: 500; align-self: end; }\n.kpi-value { font-size: 1.6rem; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; align-self: start; }\n\n.kpi-dark { background: linear-gradient(135deg, #1e3a8a, #2563eb); border-color: transparent; color: #fff; }\n.kpi-dark .kpi-label { color: #bfdbfe; }\n.kpi-dark .kpi-icon { background: rgba(255,255,255,.15); color: #fff; }\n\n.kpi-icon {\n  width: 44px; height: 44px;\n  border-radius: 12px;\n  display: grid; place-items: center;\n  flex-shrink: 0;\n}\n.tone-blue { background: #eff6ff; color: #2563eb; }\n.tone-green { background: #f0fdf4; color: #16a34a; }\n.tone-orange { background: #fff7ed; color: #ea580c; }\n.tone-red { background: #fef2f2; color: #dc2626; }\n.tone-violet { background: #eff6ff; color: #2563eb; }\n\n.quick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }\n.quick-card {\n  display: flex; align-items: center; gap: 14px;\n  padding: 16px 18px;\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  text-decoration: none; color: inherit;\n  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;\n}\n.quick-text { display: flex; flex-direction: column; flex: 1; min-width: 0; }\n.quick-text strong { font-weight: 600; }\n.quick-text small { color: var(--hm-text-3); font-size: .78rem; }\n.quick-arrow { color: var(--hm-text-3); font-size: 20px; width: 20px; height: 20px; transition: transform .15s ease, color .15s ease; }\n.quick-card:hover .quick-arrow { transform: translateX(3px); color: var(--hm-primary); }\n\n.panels { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }\n.panel {\n  background: var(--hm-surface);\n  border: 1px solid var(--hm-border);\n  border-radius: var(--hm-radius);\n  box-shadow: var(--hm-shadow);\n  padding: 20px 22px;\n}\n.panel-wide { grid-column: span 2; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.panel-head h2 { font-size: 1rem; font-weight: 700; }\n.panel-head a { font-size: .82rem; font-weight: 600; color: var(--hm-primary); text-decoration: none; }\n.muted { color: var(--hm-text-3); font-size: .82rem; }\n.muted b { color: var(--hm-text); }\n\n.appt, .activity { display: flex; align-items: center; gap: 14px; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }\n.appt:last-child, .activity:last-child { border-bottom: none; }\n.appt-time {\n  min-width: 62px; text-align: center;\n  padding: 6px 0;\n  border-radius: 8px;\n  background: var(--hm-primary-soft);\n  color: var(--hm-primary);\n  font-weight: 700; font-size: .85rem;\n}\n.appt-body, .activity-body { display: flex; flex-direction: column; min-width: 0; }\n.appt-body strong { font-weight: 600; }\n.appt-body small, .activity-body small { color: var(--hm-text-3); font-size: .78rem; }\n.activity-body p { color: var(--hm-text); font-size: .875rem; }\n\n.activity-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0; }\n.activity-icon mat-icon { font-size: 20px; width: 20px; height: 20px; }\n.act-primary { background: #eff6ff; color: #2563eb; }\n.act-accent { background: #f0fdf4; color: #16a34a; }\n.act-warn { background: #fff7ed; color: #ea580c; }\n\n.service { padding: 8px 0; }\n.service-row { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 6px; flex-wrap: wrap; }\n.service-row strong { font-weight: 600; font-size: .875rem; }\n.bar { height: 8px; border-radius: 999px; background: #f1f5f9; overflow: hidden; }\n.bar span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #2563eb, #60a5fa); }\n\n@media (max-width: 1100px) {\n  .kpis, .quick { grid-template-columns: repeat(2, 1fr); }\n}\n@media (max-width: 760px) {\n  .kpis, .quick, .panels { grid-template-columns: 1fr; }\n  .kpi-wide, .panel-wide { grid-column: auto; }\n  .hero h1 { font-size: 1.5rem; }\n}\n"] }]
    }], () => [{ type: i1.CustomerService }, { type: i2.OrderService }, { type: i3.BillingService }, { type: i4.AppointmentService }, { type: i5.InventoryService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "app/features/dashboard/dashboard.component.ts", lineNumber: 30 }); })();
//# sourceMappingURL=dashboard.component.js.map