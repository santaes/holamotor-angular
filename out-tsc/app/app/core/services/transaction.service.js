import { Injectable } from '@angular/core';
import { of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import * as i0 from "@angular/core";
export class TransactionService {
    pendingOperations = [];
    constructor() { }
    /**
     * Execute multiple operations as a transaction
     * If any operation fails, all previous operations are rolled back
     */
    executeTransaction(operations) {
        const results = [];
        const completedOperations = [];
        // This is a simplified transaction implementation
        // In a real application, this would use a database transaction
        const executeOperation = (index) => {
            if (index >= operations.length) {
                return of(results);
            }
            const operation = operations[index];
            const service = this.getService(operation.service);
            if (!service) {
                return throwError(() => new Error(`Service ${operation.service} not found`));
            }
            const method = service[operation.method];
            if (!method) {
                return throwError(() => new Error(`Method ${operation.method} not found in ${operation.service}`));
            }
            return method.apply(service, operation.params).pipe(map(result => {
                results.push(result);
                completedOperations.push({ service, method: operation.method, params: operation.params, result });
                return executeOperation(index + 1);
            }), catchError(error => {
                // Rollback completed operations
                this.rollbackOperations(completedOperations);
                return throwError(() => error);
            }));
        };
        return executeOperation(0);
    }
    getService(serviceName) {
        // This would need to be implemented with dependency injection
        // For now, we'll use a simple service locator pattern
        const services = {
            'CustomerService': window.customerService,
            'AppointmentService': window.appointmentService,
            'OrderService': window.orderService,
            'InventoryService': window.inventoryService,
            'DiagnosisService': window.diagnosisService
        };
        return services[serviceName];
    }
    rollbackOperations(operations) {
        // Simplified rollback - in a real app, this would use database transactions
        operations.reverse().forEach(op => {
            try {
                // Attempt to undo the operation
                // This is simplified and would need proper implementation
                console.warn('Rollback not fully implemented for', op.method);
            }
            catch (error) {
                console.error('Rollback failed:', error);
            }
        });
    }
    /**
     * Add optimistic locking version to an entity
     */
    addVersion(entity) {
        return {
            ...entity,
            version: (entity.version || 0) + 1,
            lastModified: new Date()
        };
    }
    /**
     * Check if entity has been modified by another user
     */
    checkVersion(entity, expectedVersion) {
        return entity.version === expectedVersion;
    }
    static ɵfac = function TransactionService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || TransactionService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: TransactionService, factory: TransactionService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(TransactionService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [], null); })();
//# sourceMappingURL=transaction.service.js.map