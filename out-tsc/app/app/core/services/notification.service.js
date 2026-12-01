import { Injectable } from '@angular/core';
import { BehaviorSubject, merge, interval } from 'rxjs';
import { currentLocale, t } from '../i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "./storage.service";
import * as i2 from "./settings.service";
const READ_KEY = 'holamotor_notifications_read';
const SECTION_LABELS = {
    customers: ['Clientes', '/clientes'],
    orders: ['Órdenes de Reparación', '/ordenes'],
    inventory: ['Inventario', '/inventario'],
    invoices: ['Facturación', '/facturacion'],
    appointments: ['Citas', '/citas'],
    settings: ['Configuración', '/configuracion']
};
/** Builds alerts from the workshop data (stock, appointments, invoices, orders) plus live-sync events. */
export class NotificationService {
    storage;
    settings;
    subject = new BehaviorSubject([]);
    notifications$ = this.subject.asObservable();
    readIds = new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]'));
    syncEvents = [];
    constructor(storage, settings, zone) {
        this.storage = storage;
        this.settings = settings;
        storage.remoteChanges$.subscribe(key => this.addSyncEvent(key));
        merge(storage.changes$, settings.settings$).subscribe(() => this.refresh());
        zone.runOutsideAngular(() => interval(60_000).subscribe(() => zone.run(() => this.refresh())));
    }
    get unreadCount() {
        return this.subject.value.filter(n => !n.read).length;
    }
    markRead(id) {
        this.readIds.add(id);
        this.persist();
    }
    markAllRead() {
        this.subject.value.forEach(n => this.readIds.add(n.id));
        this.persist();
    }
    persist() {
        const activeIds = new Set(this.subject.value.map(n => n.id));
        this.readIds = new Set([...this.readIds].filter(id => activeIds.has(id)));
        localStorage.setItem(READ_KEY, JSON.stringify([...this.readIds]));
        this.refresh();
    }
    addSyncEvent(key) {
        const section = SECTION_LABELS[key];
        if (!section || !this.settings.value.notifySync) {
            return;
        }
        this.syncEvents = [
            {
                id: `sync-${key}-${Date.now()}`,
                icon: 'sync',
                tone: 'blue',
                title: 'Datos actualizados desde otro dispositivo',
                detail: `${t(section[0])} · ${new Date().toLocaleTimeString(currentLocale, { hour: '2-digit', minute: '2-digit' })}`,
                route: section[1],
                read: false
            },
            ...this.syncEvents
        ].slice(0, 10);
        this.refresh();
    }
    refresh() {
        try {
            this.buildNotifications();
        }
        catch (err) {
            console.error('Notification refresh failed:', err);
        }
    }
    buildNotifications() {
        const s = this.settings.value;
        const list = [...this.syncEvents];
        const today = new Date().toDateString();
        const money = new Intl.NumberFormat(currentLocale, { style: 'currency', currency: s.currency || 'USD' });
        if (s.notifyStock) {
            for (const item of this.storage.getItem('inventory') || []) {
                if (item.estado !== 'Inactivo' && Number(item.cantidad) <= Number(item.cantidadMinima)) {
                    list.push({
                        id: `stock-${item.id}-${item.cantidad}`,
                        icon: 'inventory_2',
                        tone: 'red',
                        title: 'Stock bajo',
                        detail: `${item.nombre}: ${item.cantidad} (${t('mín.')} ${item.cantidadMinima})`,
                        route: `/inventario/${item.id}`
                    });
                }
            }
        }
        if (s.notifyAppointments) {
            for (const a of this.storage.getItem('appointments') || []) {
                if (new Date(a.fecha).toDateString() === today && !['Cancelada', 'Completada', 'No Asistió'].includes(a.estado)) {
                    list.push({
                        id: `appt-${a.id}-${today}`,
                        icon: 'event',
                        tone: 'violet',
                        title: 'Cita hoy',
                        detail: `${a.horaInicio || ''} · ${a.clienteNombre || ''} · ${t(a.tipo)}`,
                        route: `/citas/${a.id}`
                    });
                }
            }
        }
        if (s.notifyInvoices) {
            for (const inv of this.storage.getItem('invoices') || []) {
                const overdue = inv.estado === 'Vencida' ||
                    (!['Pagada', 'Cancelada', 'Borrador'].includes(inv.estado) && inv.fechaVencimiento && new Date(inv.fechaVencimiento) < new Date());
                if (overdue) {
                    list.push({
                        id: `invoice-${inv.id}-overdue`,
                        icon: 'receipt_long',
                        tone: 'orange',
                        title: 'Factura vencida',
                        detail: `${inv.numeroFactura || ''} · ${inv.clienteNombre || ''} · ${money.format(Number(inv.total) || 0)}`,
                        route: `/facturacion/${inv.id}`
                    });
                }
            }
        }
        if (s.notifyOrders) {
            for (const o of this.storage.getItem('orders') || []) {
                if (o.estado === 'Listo') {
                    list.push({
                        id: `order-${o.id}-ready`,
                        icon: 'task_alt',
                        tone: 'green',
                        title: 'Orden lista para entregar',
                        detail: `${o.numeroOrden || ''} · ${o.clienteNombre || ''} · ${o.vehiculoInfo || ''}`,
                        route: `/ordenes/${o.id}`
                    });
                }
            }
        }
        this.subject.next(list.map(n => ({ ...n, read: this.readIds.has(n.id) })));
    }
    static ɵfac = function NotificationService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || NotificationService)(i0.ɵɵinject(i1.StorageService), i0.ɵɵinject(i2.SettingsService), i0.ɵɵinject(i0.NgZone)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: NotificationService, factory: NotificationService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(NotificationService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.StorageService }, { type: i2.SettingsService }, { type: i0.NgZone }], null); })();
//# sourceMappingURL=notification.service.js.map