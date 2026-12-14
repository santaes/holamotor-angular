import { OrderListComponent } from './order-list.component';
import { RepairOrder } from '../../models/order.model';
import { OrderService } from '../../services/order.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let mockOrderService: jest.Mocked<Pick<OrderService, 'getOrders' | 'getOrdersByStatus' | 'deleteOrder' | 'updateOrderStatus'>>;
  let mockRouter: { navigate: jest.Mock };
  let mockSnackBar: { open: jest.Mock };

  const makeOrder = (id: number, fechaIngreso: string, overrides: Partial<RepairOrder> = {}): RepairOrder => ({
    id,
    numeroOrden: `ORD-${id}`,
    clienteId: 1,
    clienteNombre: 'Cliente',
    vehiculoId: 1,
    vehiculoInfo: 'Vehículo',
    fechaIngreso: new Date(fechaIngreso),
    estado: 'Pendiente',
    prioridad: 'Media',
    descripcionProblema: 'Problema',
    costoEstimado: 0,
    aprobadoPorCliente: false,
    labor: [],
    partesUsadas: [],
    version: 1,
    ...overrides
  });

  const sampleOrders = [
    makeOrder(1, '2026-01-10'),
    makeOrder(2, '2026-03-15'),
    makeOrder(3, '2026-02-01')
  ];

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockOrderService = {
      getOrders: jest.fn().mockReturnValue(of(sampleOrders)),
      getOrdersByStatus: jest.fn().mockReturnValue(of([sampleOrders[0]])),
      deleteOrder: jest.fn().mockReturnValue(of(void 0)),
      updateOrderStatus: jest.fn().mockReturnValue(of(sampleOrders[0]))
    };
    mockRouter = { navigate: jest.fn() };
    mockSnackBar = { open: jest.fn() };

    component = new OrderListComponent(
      mockOrderService as unknown as OrderService,
      mockRouter as unknown as Router,
      mockSnackBar as unknown as MatSnackBar
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('loadOrders', () => {
    it('should load orders and clear loading flag', () => {
      component.loadOrders();
      expect(mockOrderService.getOrders).toHaveBeenCalled();
      expect(component.orders).toEqual(sampleOrders);
      expect(component.isLoading).toBe(false);
    });

    it('should show an error snackbar when loading fails', () => {
      mockOrderService.getOrders.mockReturnValue(throwError(() => new Error('fail')));
      component.loadOrders();
      expect(component.isLoading).toBe(false);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('filterByStatus', () => {
    it('should set filterStatus and load filtered orders', () => {
      component.filterByStatus('Pendiente');
      expect(component.filterStatus).toBe('Pendiente');
      expect(mockOrderService.getOrdersByStatus).toHaveBeenCalledWith('Pendiente');
      expect(component.orders).toEqual([sampleOrders[0]]);
    });

    it('should reload all orders when status is empty', () => {
      component.filterByStatus('');
      expect(mockOrderService.getOrders).toHaveBeenCalled();
      expect(component.orders).toEqual(sampleOrders);
    });

    it('should handle filter errors gracefully', () => {
      mockOrderService.getOrdersByStatus.mockReturnValue(throwError(() => new Error('fail')));
      component.filterByStatus('Listo');
      expect(component.orders).toEqual([]);
    });
  });

  describe('navigation', () => {
    it('viewOrder should navigate to order detail', () => {
      component.viewOrder(5);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/ordenes', 5]);
    });

    it('editOrder should navigate to order edit', () => {
      component.editOrder(7);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/ordenes', 7, 'edit']);
    });

    it('createOrder should navigate to new order', () => {
      component.createOrder();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/ordenes/new']);
    });
  });

  describe('deleteOrder', () => {
    it('should delete the order when confirmed', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      component.deleteOrder(sampleOrders[0]);
      expect(mockOrderService.deleteOrder).toHaveBeenCalledWith(1);
      expect(mockSnackBar.open).toHaveBeenCalled();
      jest.restoreAllMocks();
    });

    it('should not delete when user cancels', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(false);
      component.deleteOrder(sampleOrders[0]);
      expect(mockOrderService.deleteOrder).not.toHaveBeenCalled();
      jest.restoreAllMocks();
    });

    it('should not delete an order without id', () => {
      const order = makeOrder(1, '2026-01-10');
      delete order.id;
      component.deleteOrder(order);
      expect(mockOrderService.deleteOrder).not.toHaveBeenCalled();
    });

    it('should show an error snackbar when deletion fails', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      mockOrderService.deleteOrder.mockReturnValue(throwError(() => new Error('fail')));
      component.deleteOrder(sampleOrders[0]);
      expect(mockSnackBar.open).toHaveBeenCalled();
      jest.restoreAllMocks();
    });
  });

  describe('updateStatus', () => {
    it('should update status and show success snackbar', () => {
      component.updateStatus(1, 'En Progreso');
      expect(mockOrderService.updateOrderStatus).toHaveBeenCalledWith(1, 'En Progreso');
      expect(mockSnackBar.open).toHaveBeenCalled();
      expect(mockOrderService.getOrders).toHaveBeenCalled();
    });

    it('should show an error snackbar when update fails', () => {
      mockOrderService.updateOrderStatus.mockReturnValue(throwError(() => new Error('fail')));
      component.updateStatus(1, 'Listo');
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('sorting', () => {
    beforeEach(() => {
      component.orders = sampleOrders;
    });

    it('should default to descending sort direction', () => {
      expect(component.sortDirection).toBe('desc');
    });

    it('should show the latest orders on top by default', () => {
      expect(component.displayedOrders.map(o => o.id)).toEqual([2, 3, 1]);
    });

    it('should toggle to ascending order', () => {
      component.toggleSortDirection();
      expect(component.sortDirection).toBe('asc');
      expect(component.displayedOrders.map(o => o.id)).toEqual([1, 3, 2]);
    });

    it('should toggle back to descending order', () => {
      component.toggleSortDirection();
      component.toggleSortDirection();
      expect(component.sortDirection).toBe('desc');
      expect(component.displayedOrders.map(o => o.id)).toEqual([2, 3, 1]);
    });

    it('should not mutate the original orders array', () => {
      const original = [...component.orders];
      component.displayedOrders;
      expect(component.orders).toEqual(original);
    });
  });

  describe('color helpers', () => {
    it.each([
      ['Pendiente', '#ff9800'],
      ['En Progreso', '#2196f3'],
      ['Esperando Partes', '#9c27b0'],
      ['Listo', '#4caf50'],
      ['Entregado', '#009688'],
      ['Cancelado', '#f44336'],
      ['Desconocido', '#999']
    ])('getEstadoColor(%s) should return %s', (estado, expected) => {
      expect(component.getEstadoColor(estado)).toBe(expected);
    });

    it.each([
      ['Baja', '#4caf50'],
      ['Media', '#ff9800'],
      ['Alta', '#f44336'],
      ['Urgente', '#d32f2f'],
      ['Desconocido', '#999']
    ])('getPrioridadColor(%s) should return %s', (prioridad, expected) => {
      expect(component.getPrioridadColor(prioridad)).toBe(expected);
    });
  });
});
