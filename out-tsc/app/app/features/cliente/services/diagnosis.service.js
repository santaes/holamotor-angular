import { Injectable } from '@angular/core';
import { of, BehaviorSubject } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../../core/services/storage.service";
export class DiagnosisService {
    storageService;
    diagnoses$ = new BehaviorSubject([]);
    constructor(storageService) {
        this.storageService = storageService;
        this.loadDiagnoses();
        this.storageService.changes$.subscribe(key => {
            if (['diagnoses'].includes(key)) {
                this.loadDiagnoses();
            }
        });
    }
    loadDiagnoses() {
        const diagnoses = this.storageService.getItem('diagnoses') || [];
        this.diagnoses$.next(diagnoses);
    }
    saveDiagnoses(diagnoses) {
        this.storageService.setItem('diagnoses', diagnoses);
        this.diagnoses$.next(diagnoses);
    }
    getDiagnoses() {
        return this.diagnoses$.asObservable();
    }
    getDiagnosisById(id) {
        const diagnoses = this.diagnoses$.value;
        const diagnosis = diagnoses.find(d => d.id === id);
        if (diagnosis) {
            return of(diagnosis);
        }
        throw new Error('Diagnosis not found');
    }
    getDiagnosesByClient(clientId) {
        const diagnoses = this.diagnoses$.value.filter(d => d.clienteId === clientId);
        return of(diagnoses);
    }
    getDiagnosesByVehicle(vehicleId) {
        const diagnoses = this.diagnoses$.value.filter(d => d.vehiculoId === vehicleId);
        return of(diagnoses);
    }
    createDiagnosis(diagnosis) {
        const diagnoses = this.diagnoses$.value;
        const newId = this.generateId(diagnoses);
        const newDiagnosis = { ...diagnosis, id: newId };
        diagnoses.push(newDiagnosis);
        this.saveDiagnoses(diagnoses);
        return of(newDiagnosis);
    }
    updateDiagnosis(id, diagnosis) {
        const diagnoses = this.diagnoses$.value;
        const index = diagnoses.findIndex(d => d.id === id);
        if (index !== -1) {
            diagnoses[index] = { ...diagnosis, id };
            this.saveDiagnoses(diagnoses);
            return of(diagnoses[index]);
        }
        throw new Error('Diagnosis not found');
    }
    deleteDiagnosis(id) {
        const diagnoses = this.diagnoses$.value.filter(d => d.id !== id);
        this.saveDiagnoses(diagnoses);
        return of(void 0);
    }
    assignToClient(diagnosisId, clientId, clientName) {
        const diagnoses = this.diagnoses$.value;
        const diagnosis = diagnoses.find(d => d.id === diagnosisId);
        if (diagnosis) {
            diagnosis.clienteId = clientId;
            diagnosis.clienteNombre = clientName;
            this.saveDiagnoses(diagnoses);
            return of(diagnosis);
        }
        throw new Error('Diagnosis not found');
    }
    assignToVehicle(diagnosisId, vehicleId, vehicleInfo) {
        const diagnoses = this.diagnoses$.value;
        const diagnosis = diagnoses.find(d => d.id === diagnosisId);
        if (diagnosis) {
            diagnosis.vehiculoId = vehicleId;
            diagnosis.vehiculoInfo = vehicleInfo;
            this.saveDiagnoses(diagnoses);
            return of(diagnosis);
        }
        throw new Error('Diagnosis not found');
    }
    generateId(items) {
        return items.length > 0 ? Math.max(...items.map(i => i.id || 0)) + 1 : 1;
    }
    static ɵfac = function DiagnosisService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DiagnosisService)(i0.ɵɵinject(i1.StorageService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: DiagnosisService, factory: DiagnosisService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DiagnosisService, [{
        type: Injectable,
        args: [{
                providedIn: 'root'
            }]
    }], () => [{ type: i1.StorageService }], null); })();
//# sourceMappingURL=diagnosis.service.js.map