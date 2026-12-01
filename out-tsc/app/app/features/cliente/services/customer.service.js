import { Injectable } from '@angular/core';
import { of, BehaviorSubject, throwError } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/services/storage.service";
import * as i2 from "../../citas/services/appointment.service";
import * as i3 from "../../orden-reparacion/services/order.service";
import * as i4 from "./diagnosis.service";
import * as i5 from "../../../core/services/transaction.service";
export class CustomerService {
    storageService;
    appointmentService;
    orderService;
    diagnosisService;
    transactionService;
    customers$ = new BehaviorSubject([]);
    constructor(storageService, appointmentService, orderService, diagnosisService, transactionService) {
        this.storageService = storageService;
        this.appointmentService = appointmentService;
        this.orderService = orderService;
        this.diagnosisService = diagnosisService;
        this.transactionService = transactionService;
        this.loadCustomers();
        this.storageService.changes$.subscribe(key => {
            if (['customers'].includes(key)) {
                this.loadCustomers();
            }
        });
    }
    loadCustomers() {
        const customers = this.storageService.getItem('customers') || [];
        this.customers$.next(customers);
    }
    saveCustomers(customers) {
        this.storageService.setItem('customers', customers);
        this.customers$.next(customers);
    }
    getCustomers() {
        return this.customers$.asObservable();
    }
    getCustomerById(id) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === id);
        if (customer) {
            return of(customer);
        }
        throw new Error('Customer not found');
    }
    createCustomer(customer) {
        // Input validation
        if (!customer.nombre || !customer.telefono) {
            return throwError(() => new Error('Nombre y teléfono son requeridos'));
        }
        if (customer.email && !this.isValidEmail(customer.email)) {
            return throwError(() => new Error('Email inválido'));
        }
        if (!this.isValidPhone(customer.telefono)) {
            return throwError(() => new Error('Teléfono inválido'));
        }
        const customers = this.customers$.value;
        const newId = this.generateId(customers);
        const newCustomer = { ...customer, id: newId };
        // Update vehicle clienteId to match the new customer ID
        if (newCustomer.vehiculos) {
            newCustomer.vehiculos = newCustomer.vehiculos.map(v => ({
                ...v,
                id: v.id || this.generateId(newCustomer.vehiculos || []),
                clienteId: newId
            }));
        }
        customers.push(newCustomer);
        this.saveCustomers(customers);
        return of(newCustomer);
    }
    updateCustomer(id, customer, expectedVersion) {
        // Input validation
        if (!customer.nombre || !customer.telefono) {
            return throwError(() => new Error('Nombre y teléfono son requeridos'));
        }
        if (customer.email && !this.isValidEmail(customer.email)) {
            return throwError(() => new Error('Email inválido'));
        }
        if (!this.isValidPhone(customer.telefono)) {
            return throwError(() => new Error('Teléfono inválido'));
        }
        const customers = this.customers$.value;
        const index = customers.findIndex(c => c.id === id);
        if (index !== -1) {
            const existingCustomer = customers[index];
            // Optimistic locking check
            if (expectedVersion !== undefined && existingCustomer.version !== expectedVersion) {
                return throwError(() => new Error('El cliente ha sido modificado por otro usuario. Por favor, recarga los datos.'));
            }
            // Update with new version
            const updatedCustomer = this.transactionService.addVersion({ ...customer, id });
            customers[index] = updatedCustomer;
            this.saveCustomers(customers);
            return of(updatedCustomer);
        }
        return throwError(() => new Error('Customer not found'));
    }
    deleteCustomer(id) {
        // Cascade delete: remove related appointments, orders, and diagnoses
        this.appointmentService.getAppointmentsByCustomer(id).subscribe(appointments => {
            appointments.forEach(a => {
                if (a.id)
                    this.appointmentService.deleteAppointment(a.id).subscribe();
            });
        });
        this.orderService.getOrdersByCustomer(id).subscribe(orders => {
            orders.forEach(o => {
                if (o.id)
                    this.orderService.deleteOrder(o.id).subscribe();
            });
        });
        this.diagnosisService.getDiagnosesByClient(id).subscribe(diagnoses => {
            diagnoses.forEach(d => {
                if (d.id)
                    this.diagnosisService.deleteDiagnosis(d.id).subscribe();
            });
        });
        const customers = this.customers$.value.filter(c => c.id !== id);
        this.saveCustomers(customers);
        return of(void 0);
    }
    searchCustomers(query) {
        const customers = this.customers$.value;
        const filtered = customers.filter(c => c.nombre.toLowerCase().includes(query.toLowerCase()) ||
            c.email.toLowerCase().includes(query.toLowerCase()) ||
            c.telefono.includes(query));
        return of(filtered);
    }
    // Vehicle operations
    getCustomerVehicles(customerId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        return of(customer?.vehiculos || []);
    }
    addVehicle(customerId, vehicle) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            const newVehicle = { ...vehicle, id: this.generateId(customer.vehiculos || []) };
            if (!customer.vehiculos)
                customer.vehiculos = [];
            customer.vehiculos.push(newVehicle);
            this.saveCustomers(customers);
            return of(newVehicle);
        }
        throw new Error('Customer not found');
    }
    updateVehicle(vehicleId, vehicle) {
        const customers = this.customers$.value;
        for (const customer of customers) {
            if (customer.vehiculos) {
                const index = customer.vehiculos.findIndex(v => v.id === vehicleId);
                if (index !== -1) {
                    customer.vehiculos[index] = { ...vehicle, id: vehicleId };
                    this.saveCustomers(customers);
                    return of(customer.vehiculos[index]);
                }
            }
        }
        throw new Error('Vehicle not found');
    }
    deleteVehicle(vehicleId) {
        const customers = this.customers$.value;
        for (const customer of customers) {
            if (customer.vehiculos) {
                const index = customer.vehiculos.findIndex(v => v.id === vehicleId);
                if (index !== -1) {
                    customer.vehiculos.splice(index, 1);
                    this.saveCustomers(customers);
                    return of(void 0);
                }
            }
        }
        throw new Error('Vehicle not found');
    }
    // Customer-scoped vehicle operations (vehicle ids are unique only per customer)
    updateCustomerVehicle(customerId, vehicleId, vehicle) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer?.vehiculos) {
            const index = customer.vehiculos.findIndex(v => v.id === vehicleId);
            if (index !== -1) {
                customer.vehiculos[index] = { ...vehicle, id: vehicleId, clienteId: customerId };
                this.saveCustomers(customers);
                return of(customer.vehiculos[index]);
            }
        }
        throw new Error('Vehicle not found');
    }
    deleteCustomerVehicle(customerId, vehicleId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer?.vehiculos) {
            const index = customer.vehiculos.findIndex(v => v.id === vehicleId);
            if (index !== -1) {
                customer.vehiculos.splice(index, 1);
                this.saveCustomers(customers);
                return of(void 0);
            }
        }
        throw new Error('Vehicle not found');
    }
    // Communication operations
    getCommunications(customerId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        return of(customer?.historialComunicaciones || []);
    }
    addCommunication(customerId, communication) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            const newCommunication = { ...communication, id: this.generateId(customer.historialComunicaciones || []) };
            if (!customer.historialComunicaciones)
                customer.historialComunicaciones = [];
            customer.historialComunicaciones.push(newCommunication);
            this.saveCustomers(customers);
            return of(newCommunication);
        }
        throw new Error('Customer not found');
    }
    updateCommunication(customerId, communicationId, communication) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer && customer.historialComunicaciones) {
            const index = customer.historialComunicaciones.findIndex(c => c.id === communicationId);
            if (index !== -1) {
                customer.historialComunicaciones[index] = { ...communication, id: communicationId };
                this.saveCustomers(customers);
                return of(customer.historialComunicaciones[index]);
            }
        }
        throw new Error('Communication not found');
    }
    deleteCommunication(customerId, communicationId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer && customer.historialComunicaciones) {
            const index = customer.historialComunicaciones.findIndex(c => c.id === communicationId);
            if (index !== -1) {
                customer.historialComunicaciones.splice(index, 1);
                this.saveCustomers(customers);
                return of(void 0);
            }
        }
        throw new Error('Communication not found');
    }
    // Loyalty operations
    addLoyaltyPoints(customerId, points) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            customer.lealtadPuntos = (customer.lealtadPuntos || 0) + points;
            this.saveCustomers(customers);
            return of(customer);
        }
        throw new Error('Customer not found');
    }
    // Document operations
    getDocuments(customerId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        return of(customer?.documentos || []);
    }
    addDocument(customerId, document) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer) {
            const newDocument = { ...document, id: this.generateId(customer.documentos || []) };
            if (!customer.documentos)
                customer.documentos = [];
            customer.documentos.push(newDocument);
            this.saveCustomers(customers);
            return of(newDocument);
        }
        throw new Error('Customer not found');
    }
    deleteDocument(customerId, documentId) {
        const customers = this.customers$.value;
        const customer = customers.find(c => c.id === customerId);
        if (customer && customer.documentos) {
            const index = customer.documentos.findIndex(d => d.id === documentId);
            if (index !== -1) {
                customer.documentos.splice(index, 1);
                this.saveCustomers(customers);
                return of(void 0);
            }
        }
        throw new Error('Document not found');
    }
    generateId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1;
    }
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    isValidPhone(phone) {
        const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;
        return phoneRegex.test(phone);
    }
    static ɵfac = function CustomerService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CustomerService)(i0.ɵɵinject(i1.StorageService), i0.ɵɵinject(i2.AppointmentService), i0.ɵɵinject(i3.OrderService), i0.ɵɵinject(i4.DiagnosisService), i0.ɵɵinject(i5.TransactionService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: CustomerService, factory: CustomerService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CustomerService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.StorageService }, { type: i2.AppointmentService }, { type: i3.OrderService }, { type: i4.DiagnosisService }, { type: i5.TransactionService }], null); })();
//# sourceMappingURL=customer.service.js.map