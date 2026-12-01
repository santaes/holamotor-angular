import { Injectable } from '@angular/core';
import { of, BehaviorSubject, throwError } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/services/storage.service";
import * as i2 from "../../../core/services/transaction.service";
export class OrderService {
    storageService;
    transactionService;
    orders$ = new BehaviorSubject([]);
    constructor(storageService, transactionService) {
        this.storageService = storageService;
        this.transactionService = transactionService;
        this.loadOrders();
        this.storageService.changes$.subscribe(key => {
            if (['orders'].includes(key)) {
                this.loadOrders();
            }
        });
    }
    loadOrders() {
        const orders = this.storageService.getItem('orders') || [];
        this.orders$.next(orders);
    }
    saveOrders(orders) {
        this.storageService.setItem('orders', orders);
        this.orders$.next(orders);
    }
    getOrders() {
        return this.orders$.asObservable();
    }
    getOrderById(id) {
        const orders = this.orders$.value;
        const order = orders.find(o => o.id === id);
        if (order) {
            return of(order);
        }
        throw new Error('Order not found');
    }
    createOrder(order) {
        // Input validation
        if (!order.clienteId || !order.vehiculoId || !order.descripcionProblema) {
            return throwError(() => new Error('Cliente, vehículo y descripción del problema son requeridos'));
        }
        const orders = this.orders$.value;
        const newOrder = { ...order, id: this.generateId(orders) };
        orders.push(newOrder);
        this.saveOrders(orders);
        return of(newOrder);
    }
    updateOrder(id, order, expectedVersion) {
        // Input validation
        if (!order.clienteId || !order.vehiculoId || !order.descripcionProblema) {
            return throwError(() => new Error('Cliente, vehículo y descripción del problema son requeridos'));
        }
        const orders = this.orders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            const existingOrder = orders[index];
            // Optimistic locking check
            if (expectedVersion !== undefined && existingOrder.version !== expectedVersion) {
                return throwError(() => new Error('La orden ha sido modificada por otro usuario. Por favor, recarga los datos.'));
            }
            // Update with new version
            const updatedOrder = this.transactionService.addVersion({ ...order, id });
            orders[index] = updatedOrder;
            this.saveOrders(orders);
            return of(updatedOrder);
        }
        return throwError(() => new Error('Order not found'));
    }
    deleteOrder(id) {
        const orders = this.orders$.value.filter(o => o.id !== id);
        this.saveOrders(orders);
        return of(void 0);
    }
    updateOrderStatus(id, estado) {
        const orders = this.orders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index].estado = estado;
            this.saveOrders(orders);
            return of(orders[index]);
        }
        throw new Error('Order not found');
    }
    approveOrder(id) {
        const orders = this.orders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            const order = orders[index];
            // Validate order can be approved
            if (order.estado !== 'Pendiente' && order.estado !== 'En Progreso') {
                return throwError(() => new Error('La orden debe estar en estado Pendiente o En Progreso para ser aprobada'));
            }
            // Set approval status and update order status
            order.aprobadoPorCliente = true;
            order.aprobadoPorClienteFecha = new Date();
            order.estado = 'En Progreso';
            this.saveOrders(orders);
            return of(order);
        }
        return throwError(() => new Error('Order not found'));
    }
    getOrdersByStatus(status) {
        const orders = this.orders$.value.filter(o => o.estado === status);
        return of(orders);
    }
    getOrdersByMechanic(mechanicId) {
        const orders = this.orders$.value.filter(o => o.mecanicoAsignado === mechanicId);
        return of(orders);
    }
    getOrdersByCustomer(customerId) {
        const orders = this.orders$.value.filter(o => o.clienteId === customerId);
        return of(orders);
    }
    generateId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1;
    }
    static ɵfac = function OrderService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrderService)(i0.ɵɵinject(i1.StorageService), i0.ɵɵinject(i2.TransactionService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: OrderService, factory: OrderService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrderService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.StorageService }, { type: i2.TransactionService }], null); })();
//# sourceMappingURL=order.service.js.map