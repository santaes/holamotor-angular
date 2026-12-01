import { Injectable } from '@angular/core';
import { of, BehaviorSubject, throwError } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/services/storage.service";
import * as i2 from "../../../core/services/transaction.service";
export class InventoryService {
    storageService;
    transactionService;
    items$ = new BehaviorSubject([]);
    suppliers$ = new BehaviorSubject([]);
    purchaseOrders$ = new BehaviorSubject([]);
    constructor(storageService, transactionService) {
        this.storageService = storageService;
        this.transactionService = transactionService;
        this.loadData();
        this.storageService.changes$.subscribe(key => {
            if (['inventory', 'purchaseOrders', 'suppliers'].includes(key)) {
                this.loadData();
            }
        });
    }
    loadData() {
        const items = this.storageService.getItem('inventory') || [];
        this.items$.next(items);
        const suppliers = this.storageService.getItem('suppliers') || [];
        this.suppliers$.next(suppliers);
        const purchaseOrders = this.storageService.getItem('purchaseOrders') || [];
        this.purchaseOrders$.next(purchaseOrders);
    }
    saveItems(items) {
        this.storageService.setItem('inventory', items);
        this.items$.next(items);
    }
    saveSuppliers(suppliers) {
        this.storageService.setItem('suppliers', suppliers);
        this.suppliers$.next(suppliers);
    }
    savePurchaseOrders(orders) {
        this.storageService.setItem('purchaseOrders', orders);
        this.purchaseOrders$.next(orders);
    }
    // Inventory Items
    getInventoryItems() {
        return this.items$.asObservable();
    }
    getInventoryItemById(id) {
        const items = this.items$.value;
        const item = items.find(i => i.id === id);
        if (item) {
            return of(item);
        }
        throw new Error('Item not found');
    }
    createInventoryItem(item) {
        // Input validation
        if (!item.nombre || !item.codigo || item.cantidad < 0 || item.precioCompra < 0 || item.precioVenta < 0) {
            return throwError(() => new Error('Nombre, código, cantidad y precios son requeridos y deben ser válidos'));
        }
        const items = this.items$.value;
        const newItem = { ...item, id: this.generateId(items) };
        items.push(newItem);
        this.saveItems(items);
        return of(newItem);
    }
    updateInventoryItem(id, item, expectedVersion) {
        // Input validation
        if (!item.nombre || !item.codigo || item.cantidad < 0 || item.precioCompra < 0 || item.precioVenta < 0) {
            return throwError(() => new Error('Nombre, código, cantidad y precios son requeridos y deben ser válidos'));
        }
        const items = this.items$.value;
        const index = items.findIndex(i => i.id === id);
        if (index !== -1) {
            const existingItem = items[index];
            // Optimistic locking check
            if (expectedVersion !== undefined && existingItem.version !== expectedVersion) {
                return throwError(() => new Error('El item ha sido modificado por otro usuario. Por favor, recarga los datos.'));
            }
            // Update with new version
            const updatedItem = this.transactionService.addVersion({ ...item, id });
            items[index] = updatedItem;
            this.saveItems(items);
            return of(updatedItem);
        }
        return throwError(() => new Error('Item not found'));
    }
    deleteInventoryItem(id) {
        const items = this.items$.value.filter(i => i.id !== id);
        this.saveItems(items);
        return of(void 0);
    }
    getLowStockItems() {
        const items = this.items$.value.filter(i => i.cantidad <= i.cantidadMinima);
        return of(items);
    }
    searchInventoryItems(query) {
        const items = this.items$.value.filter(i => i.nombre.toLowerCase().includes(query.toLowerCase()) ||
            i.codigo.toLowerCase().includes(query.toLowerCase()));
        return of(items);
    }
    updateStock(id, quantity, expectedVersion) {
        // Input validation
        if (quantity < 0) {
            return throwError(() => new Error('La cantidad no puede ser negativa'));
        }
        const items = this.items$.value;
        const index = items.findIndex(i => i.id === id);
        if (index !== -1) {
            const existingItem = items[index];
            // Optimistic locking check
            if (expectedVersion !== undefined && existingItem.version !== expectedVersion) {
                return throwError(() => new Error('El item ha sido modificado por otro usuario. Por favor, recarga los datos.'));
            }
            // Update stock with new version
            const updatedItem = this.transactionService.addVersion({
                ...existingItem,
                cantidad: quantity
            });
            items[index] = updatedItem;
            this.saveItems(items);
            return of(updatedItem);
        }
        return throwError(() => new Error('Item not found'));
    }
    // Suppliers
    getSuppliers() {
        return this.suppliers$.asObservable();
    }
    getSupplierById(id) {
        const suppliers = this.suppliers$.value;
        const supplier = suppliers.find(s => s.id === id);
        if (supplier) {
            return of(supplier);
        }
        throw new Error('Supplier not found');
    }
    createSupplier(supplier) {
        const suppliers = this.suppliers$.value;
        const newSupplier = { ...supplier, id: this.generateId(suppliers) };
        suppliers.push(newSupplier);
        this.saveSuppliers(suppliers);
        return of(newSupplier);
    }
    updateSupplier(id, supplier) {
        const suppliers = this.suppliers$.value;
        const index = suppliers.findIndex(s => s.id === id);
        if (index !== -1) {
            suppliers[index] = { ...supplier, id };
            this.saveSuppliers(suppliers);
            return of(suppliers[index]);
        }
        throw new Error('Supplier not found');
    }
    deleteSupplier(id) {
        const suppliers = this.suppliers$.value.filter(s => s.id !== id);
        this.saveSuppliers(suppliers);
        return of(void 0);
    }
    // Purchase Orders
    getPurchaseOrders() {
        return this.purchaseOrders$.asObservable();
    }
    getPurchaseOrderById(id) {
        const orders = this.purchaseOrders$.value;
        const order = orders.find(o => o.id === id);
        if (order) {
            return of(order);
        }
        throw new Error('Purchase order not found');
    }
    createPurchaseOrder(order) {
        const orders = this.purchaseOrders$.value;
        const newOrder = { ...order, id: this.generateId(orders) };
        orders.push(newOrder);
        this.savePurchaseOrders(orders);
        return of(newOrder);
    }
    updatePurchaseOrder(id, order) {
        const orders = this.purchaseOrders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index] = { ...order, id };
            this.savePurchaseOrders(orders);
            return of(orders[index]);
        }
        throw new Error('Purchase order not found');
    }
    deletePurchaseOrder(id) {
        const orders = this.purchaseOrders$.value.filter(o => o.id !== id);
        this.savePurchaseOrders(orders);
        return of(void 0);
    }
    updatePurchaseOrderStatus(id, estado) {
        const orders = this.purchaseOrders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            orders[index].estado = estado;
            this.savePurchaseOrders(orders);
            return of(orders[index]);
        }
        throw new Error('Purchase order not found');
    }
    receivePurchaseOrder(id) {
        const orders = this.purchaseOrders$.value;
        const index = orders.findIndex(o => o.id === id);
        if (index !== -1) {
            const order = orders[index];
            // Validate order can be received
            if (order.estado !== 'Pendiente' && order.estado !== 'Enviado') {
                return throwError(() => new Error('La orden de compra debe estar en estado Pendiente o Enviado para ser recibida'));
            }
            // Update order status
            order.estado = 'Recibido';
            order.fechaEntregaReal = new Date();
            this.savePurchaseOrders(orders);
            // Update inventory stock for each item in the order
            if (order.items && order.items.length > 0) {
                order.items.forEach(orderItem => {
                    const items = this.items$.value;
                    const itemIndex = items.findIndex(i => i.id === orderItem.inventarioId);
                    if (itemIndex !== -1) {
                        items[itemIndex].cantidad += orderItem.cantidad;
                    }
                });
                this.saveItems(this.items$.value);
            }
            return of(order);
        }
        return throwError(() => new Error('Purchase order not found'));
    }
    generateId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1;
    }
    static ɵfac = function InventoryService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InventoryService)(i0.ɵɵinject(i1.StorageService), i0.ɵɵinject(i2.TransactionService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: InventoryService, factory: InventoryService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InventoryService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.StorageService }, { type: i2.TransactionService }], null); })();
//# sourceMappingURL=inventory.service.js.map