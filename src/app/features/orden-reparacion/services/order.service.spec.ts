import { OrderService } from './order.service';
import { StorageService } from '../../../core/services/storage.service';
import { TransactionService } from '../../../core/services/transaction.service';
import { RepairOrder } from '../models/order.model';
import { Subject, firstValueFrom } from 'rxjs';

class MockStorageService {
  private data: Record<string, any> = {};
  readonly changes$ = new Subject<string>();
  readonly remoteChanges$ = new Subject<string>();

  getItem<T>(key: string): T | null {
    const val = this.data[key];
    return val !== undefined ? JSON.parse(JSON.stringify(val)) : null;
  }

  setItem<T>(key: string, value: T): void {
    this.data[key] = JSON.parse(JSON.stringify(value));
    this.changes$.next(key);
  }

  removeItem(key: string): void {
    delete this.data[key];
    this.changes$.next(key);
  }

  clear(): void {
    this.data = {};
  }
}

describe('OrderService', () => {
  let service: OrderService;
  let mockStorage: MockStorageService;
  let transactionService: TransactionService;

  beforeEach(() => {
    mockStorage = new MockStorageService();
    transactionService = new TransactionService();
    service = new OrderService(
      mockStorage as unknown as StorageService,
      transactionService
    );
  });

  const createSampleOrder = (): RepairOrder => ({
    numeroOrden: 'ORD-2026-001',
    clienteId: 10,
    clienteNombre: 'Sofia Hernandez',
    vehiculoId: 20,
    vehiculoInfo: 'Renault Megane 2017',
    fechaIngreso: new Date(),
    estado: 'En Progreso',
    prioridad: 'Media',
    descripcionProblema: 'Fallo intermitente en arranque',
    costoEstimado: 0,
    aprobadoPorCliente: false,
    labor: [],
    partesUsadas: [],
    version: 1
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should validate required fields when creating a repair order', async () => {
    const invalid = { clienteId: 0 } as any;
    await expect(firstValueFrom(service.createOrder(invalid))).rejects.toThrow(
      'Cliente, vehículo y descripción del problema son requeridos'
    );
  });

  it('should create and retrieve a repair order', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));

    expect(created.id).toBeDefined();
    expect(created.numeroOrden).toBe('ORD-2026-001');

    const found = await firstValueFrom(service.getOrderById(created.id!));
    expect(found.descripcionProblema).toBe('Fallo intermitente en arranque');
  });

  it('should transition through order statuses', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));

    const inProgress = await firstValueFrom(service.updateOrderStatus(created.id!, 'En Progreso'));
    expect(inProgress.estado).toBe('En Progreso');

    const waiting = await firstValueFrom(service.updateOrderStatus(created.id!, 'Esperando Partes'));
    expect(waiting.estado).toBe('Esperando Partes');

    const ready = await firstValueFrom(service.updateOrderStatus(created.id!, 'Listo'));
    expect(ready.estado).toBe('Listo');

    const delivered = await firstValueFrom(service.updateOrderStatus(created.id!, 'Entregado'));
    expect(delivered.estado).toBe('Entregado');
  });

  it('should preserve manually added labor and parts', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));
    const updated: RepairOrder = {
      ...created,
      labor: [{
        mecanicoId: 1,
        mecanicoNombre: 'Mecánico Principal',
        descripcion: 'Cambio de aceite',
        horas: 1.5,
        tarifaPorHora: 40,
        subtotal: 60,
        fecha: new Date()
      }],
      partesUsadas: [{
        parteId: 1,
        nombre: 'Filtro de aceite',
        cantidad: 2,
        precioUnitario: 10,
        subtotal: 20
      }]
    };

    const saved = await firstValueFrom(service.updateOrder(created.id!, updated));

    expect(saved.labor?.[0].descripcion).toBe('Cambio de aceite');
    expect(saved.partesUsadas?.[0].nombre).toBe('Filtro de aceite');
  });

  it('should support optimistic locking when updating an order', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));

    const updated = await firstValueFrom(
      service.updateOrder(created.id!, { ...created, prioridad: 'Alta' }, 1)
    );
    expect(updated.prioridad).toBe('Alta');
    expect(updated.version).toBe(2);

    // Stale version should reject
    await expect(
      firstValueFrom(service.updateOrder(created.id!, { ...updated, prioridad: 'Baja' }, 1))
    ).rejects.toThrow('La orden ha sido modificada por otro usuario');
  });

  it('should filter orders by mechanic', async () => {
    const first = { ...createSampleOrder(), mecanicoAsignado: 1 };
    const second = { ...createSampleOrder(), numeroOrden: 'ORD-2026-002', mecanicoAsignado: 2 };
    await firstValueFrom(service.createOrder(first));
    await firstValueFrom(service.createOrder(second));

    const orders = await firstValueFrom(service.getOrdersByMechanic(1));
    expect(orders).toHaveLength(1);
    expect(orders[0].mecanicoAsignado).toBe(1);
  });

  it('should approve an order in a valid state', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));

    const approved = await firstValueFrom(service.approveOrder(created.id!));
    expect(approved.aprobadoPorCliente).toBe(true);
    expect(approved.aprobadoPorClienteFecha).toBeDefined();
    expect(approved.estado).toBe('En Progreso');
  });

  it('should reject approval of a delivered order', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));
    await firstValueFrom(service.updateOrderStatus(created.id!, 'Entregado'));

    await expect(firstValueFrom(service.approveOrder(created.id!))).rejects.toThrow(
      'La orden debe estar en estado Pendiente o En Progreso para ser aprobada'
    );
  });

  it('should delete a repair order', async () => {
    const order = createSampleOrder();
    const created = await firstValueFrom(service.createOrder(order));

    await firstValueFrom(service.deleteOrder(created.id!));
    expect(() => service.getOrderById(created.id!)).toThrow('Order not found');
  });
});
