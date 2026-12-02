import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, Observable, of, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { RepairOrder } from '../../orden-reparacion/models/order.model';
import { OrderService } from '../../orden-reparacion/services/order.service';
import { StorageService } from '../../../core/services/storage.service';
import { MechanicHoursEntry, MechanicHoursRecord, MechanicHoursSummary } from '../models/mechanic-hours.model';

@Injectable({ providedIn: 'root' })
export class MechanicHoursService {
  private readonly storageKey = 'mechanicHours';
  private entries$ = new BehaviorSubject<MechanicHoursEntry[]>([]);

  constructor(
    private storageService: StorageService,
    private orderService: OrderService
  ) {
    this.loadEntries();
    this.storageService.changes$.subscribe(key => {
      if (key === this.storageKey) {
        this.loadEntries();
      }
    });
  }

  private loadEntries(): void {
    this.entries$.next(this.storageService.getItem<MechanicHoursEntry[]>(this.storageKey) || []);
  }

  getRecords(): Observable<MechanicHoursRecord[]> {
    return combineLatest([this.orderService.getOrders(), this.entries$]).pipe(
      map(([orders, entries]) => this.buildRecords(orders, entries).sort((a, b) => b.fecha.getTime() - a.fecha.getTime()))
    );
  }

  getSummary(): Observable<MechanicHoursSummary[]> {
    return this.getRecords().pipe(
      map(records => {
        const summaries = new Map<number, MechanicHoursSummary>();
        records.forEach(record => {
          const summary = summaries.get(record.mecanicoId) || {
            mecanicoId: record.mecanicoId,
            mecanicoNombre: record.mecanicoNombre,
            horas: 0,
            registrosOrdenes: 0,
            registrosManuales: 0
          };
          summary.horas += record.horas;
          if (record.origen === 'Orden de reparación') {
            summary.registrosOrdenes++;
          } else {
            summary.registrosManuales++;
          }
          summaries.set(record.mecanicoId, summary);
        });
        return Array.from(summaries.values()).sort((a, b) => a.mecanicoNombre.localeCompare(b.mecanicoNombre));
      })
    );
  }

  addEntry(entry: Omit<MechanicHoursEntry, 'id'>): Observable<MechanicHoursEntry> {
    const hours = Number(entry.horas);
    if (!entry.mecanicoId || !entry.mecanicoNombre.trim() || !entry.descripcion.trim() || !Number.isFinite(hours) || hours <= 0) {
      return throwError(() => new Error('Completa mecánico, fecha, descripción y horas válidas'));
    }

    const entries = this.entries$.value;
    const newEntry: MechanicHoursEntry = {
      ...entry,
      horas: hours,
      fecha: entry.fecha.slice(0, 10),
      id: entries.length > 0 ? Math.max(...entries.map(item => item.id)) + 1 : 1
    };
    this.saveEntries([...entries, newEntry]);
    return of(newEntry);
  }

  deleteEntry(id: number): Observable<void> {
    this.saveEntries(this.entries$.value.filter(entry => entry.id !== id));
    return of(undefined);
  }

  private buildRecords(orders: RepairOrder[], entries: MechanicHoursEntry[]): MechanicHoursRecord[] {
    const orderRecords = orders.flatMap(order =>
      (order.labor || [])
        .filter(labor => labor.mecanicoId > 0 && labor.horas > 0)
        .map(labor => ({
          id: `order-${order.id}-${labor.id || labor.mecanicoId}-${labor.descripcion}`,
          mecanicoId: labor.mecanicoId,
          mecanicoNombre: labor.mecanicoNombre || `Mecánico ${labor.mecanicoId}`,
          descripcion: labor.descripcion,
          horas: labor.horas,
          fecha: new Date(labor.fecha || order.fechaIngreso),
          origen: 'Orden de reparación' as const,
          editable: false
        }))
    );
    const manualRecords = entries
      .filter(entry => entry.mecanicoId > 0 && entry.horas > 0)
      .map(entry => ({
        id: `manual-${entry.id}`,
        mecanicoId: entry.mecanicoId,
        mecanicoNombre: entry.mecanicoNombre,
        descripcion: entry.descripcion,
        horas: entry.horas,
        fecha: new Date(`${entry.fecha}T12:00:00`),
        origen: 'Registro manual' as const,
        editable: true
      }));
    return [...orderRecords, ...manualRecords];
  }

  private saveEntries(entries: MechanicHoursEntry[]): void {
    this.entries$.next(entries);
    this.storageService.setItem(this.storageKey, entries);
  }
}
