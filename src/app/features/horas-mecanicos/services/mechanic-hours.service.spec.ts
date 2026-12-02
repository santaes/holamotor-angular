import { MechanicHoursService } from './mechanic-hours.service';
import { StorageService } from '../../../core/services/storage.service';
import { OrderService } from '../../orden-reparacion/services/order.service';
import { TransactionService } from '../../../core/services/transaction.service';
import { RepairOrder } from '../../orden-reparacion/models/order.model';
import { firstValueFrom } from 'rxjs';

class MockStorageService {
  private data: Record<string, unknown> = {};
  changes$ = { subscribe: () => undefined };

  getItem<T>(key: string): T | null {
    return (this.data[key] as T) ?? null;
  }

  setItem<T>(key: string, value: T): void {
    this.data[key] = JSON.parse(JSON.stringify(value));
  }
}

describe('MechanicHoursService', () => {
  let service: MechanicHoursService;
  let storage: MockStorageService;

  const orderWithLabor = (): RepairOrder => ({
    numeroOrden: 'ORD-1',
    clienteId: 1,
    vehiculoId: 1,
    fechaIngreso: new Date('2026-01-02'),
    estado: 'En Progreso',
    prioridad: 'Media',
    descripcionProblema: 'Fallo',
    costoEstimado: 0,
    aprobadoPorCliente: false,
    labor: [{
      mecanicoId: 7,
      mecanicoNombre: 'Ana Pérez',
      descripcion: 'Diagnóstico',
      horas: 2.5,
      tarifaPorHora: 20,
      subtotal: 50,
      fecha: new Date('2026-01-02')
    }]
  });

  beforeEach(() => {
    storage = new MockStorageService();
    storage.setItem('orders', [orderWithLabor()]);
    const orderService = new OrderService(storage as unknown as StorageService, new TransactionService());
    service = new MechanicHoursService(storage as unknown as StorageService, orderService);
  });

  it('combines order labor with manual entries by mechanic', async () => {
    await firstValueFrom(service.addEntry({
      mecanicoId: 7,
      mecanicoNombre: 'Ana Pérez',
      descripcion: 'Reunión técnica',
      horas: 1.5,
      fecha: '2026-01-03'
    }));

    const summary = await firstValueFrom(service.getSummary());
    const records = await firstValueFrom(service.getRecords());

    expect(summary[0]).toEqual(expect.objectContaining({ mecanicoId: 7, horas: 4, registrosOrdenes: 1, registrosManuales: 1 }));
    expect(records.length).toBe(2);
  });

  it('validates manual hours', async () => {
    await expect(firstValueFrom(service.addEntry({
      mecanicoId: 0,
      mecanicoNombre: '',
      descripcion: '',
      horas: 0,
      fecha: '2026-01-03'
    }))).rejects.toThrow('Completa mecánico, fecha, descripción y horas válidas');
  });

  it('counts order labor even without manual entries', async () => {
    const summary = await firstValueFrom(service.getSummary());
    const records = await firstValueFrom(service.getRecords());

    expect(summary.length).toBe(1);
    expect(summary[0].horas).toBe(2.5);
    expect(summary[0].registrosOrdenes).toBe(1);
    expect(records[0].origen).toBe('Orden de reparación');
    expect(records[0].editable).toBe(false);
  });

  it('keeps separate totals per mechanic', async () => {
    await firstValueFrom(service.addEntry({
      mecanicoId: 8,
      mecanicoNombre: 'Luis Gómez',
      descripcion: 'Mantención',
      horas: 3,
      fecha: '2026-01-04'
    }));

    const summary = await firstValueFrom(service.getSummary());

    expect(summary.length).toBe(2);
    expect(summary.find(item => item.mecanicoId === 7)?.horas).toBe(2.5);
    expect(summary.find(item => item.mecanicoId === 8)?.horas).toBe(3);
  });

  it('deletes a manual entry and updates totals', async () => {
    const entry = await firstValueFrom(service.addEntry({
      mecanicoId: 9,
      mecanicoNombre: 'Pedro Díaz',
      descripcion: 'Diagnóstico',
      horas: 2,
      fecha: '2026-01-05'
    }));

    await firstValueFrom(service.deleteEntry(entry.id));

    const records = await firstValueFrom(service.getRecords());
    const summary = await firstValueFrom(service.getSummary());
    expect(records.some(record => record.id === `manual-${entry.id}`)).toBe(false);
    expect(summary.some(item => item.mecanicoId === 9)).toBe(false);
  });
});
