jest.mock('pdfjs-dist/legacy/build/pdf.mjs', () => ({
  GlobalWorkerOptions: { workerSrc: '' },
  getDocument: jest.fn()
}));

import { CustomerDetailComponent } from './customer-detail.component';
import { CustomerService } from '../../services/customer.service';
import { BillingService } from '../../../facturacion/services/billing.service';
import { Quote } from '../../../facturacion/models/billing.model';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';

describe('CustomerDetailComponent', () => {
  let component: CustomerDetailComponent;
  let mockCustomerService: jest.Mocked<Pick<CustomerService, 'getCustomerById' | 'getCustomerVehicles' | 'getCommunications' | 'getDocuments'>>;
  let mockBillingService: jest.Mocked<Pick<BillingService, 'getQuotes'>>;
  let mockRouter: { navigate: jest.Mock };
  let mockSnackBar: { open: jest.Mock };
  let mockDialog: object;

  const customer = { id: 4, nombre: 'Ana', apellido: 'Lopez' } as any;

  const makeQuote = (id: number, clienteId: number | undefined, fechaEmision: string): Quote => ({
    id,
    numeroCotizacion: `COT-2026-${id}`,
    clienteId,
    fechaEmision: new Date(fechaEmision),
    fechaValidoHasta: new Date('2026-12-31'),
    estado: 'Enviada',
    subtotal: 100,
    impuestos: 21,
    descuento: 0,
    total: 121,
    items: []
  });

  const quotes = [
    makeQuote(1, 4, '2026-01-10'),
    makeQuote(2, 4, '2026-03-15'),
    makeQuote(3, 7, '2026-02-01'),
    makeQuote(4, undefined, '2026-04-01')
  ];

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockCustomerService = {
      getCustomerById: jest.fn().mockReturnValue(of(customer)),
      getCustomerVehicles: jest.fn().mockReturnValue(of([])),
      getCommunications: jest.fn().mockReturnValue(of([])),
      getDocuments: jest.fn().mockReturnValue(of([]))
    };
    mockBillingService = {
      getQuotes: jest.fn().mockReturnValue(of(quotes))
    };
    mockRouter = { navigate: jest.fn() };
    mockSnackBar = { open: jest.fn() };
    mockDialog = {};

    component = new CustomerDetailComponent(
      { snapshot: { paramMap: { get: () => '4' } } } as unknown as ActivatedRoute,
      mockRouter as unknown as Router,
      mockCustomerService as unknown as CustomerService,
      mockBillingService as unknown as BillingService,
      mockSnackBar as unknown as MatSnackBar,
      mockDialog as unknown as MatDialog
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('loadCustomer', () => {
    it('loads the customer and shows loading false', () => {
      component.ngOnInit();
      expect(mockCustomerService.getCustomerById).toHaveBeenCalledWith(4);
      expect(component.customer).toEqual(customer);
      expect(component.isLoading).toBe(false);
    });

    it('shows an error snackbar when the customer fails to load', () => {
      mockCustomerService.getCustomerById.mockReturnValue(throwError(() => new Error('fail')));
      component.ngOnInit();
      expect(component.isLoading).toBe(false);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('quotes', () => {
    it('loads only quotes belonging to the customer, newest first', () => {
      component.ngOnInit();
      expect(mockBillingService.getQuotes).toHaveBeenCalled();
      expect(component.quotes.map(q => q.id)).toEqual([2, 1]);
    });

    it('keeps the list empty when the quotes request fails', () => {
      mockBillingService.getQuotes.mockReturnValue(throwError(() => new Error('fail')));
      component.ngOnInit();
      expect(component.quotes).toEqual([]);
    });

    it('viewQuote navigates to the quote detail', () => {
      component.viewQuote(2);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones', 2]);
    });

    it('viewQuote ignores undefined ids', () => {
      component.viewQuote(undefined);
      expect(mockRouter.navigate).not.toHaveBeenCalled();
    });
  });

  describe('getQuoteEstadoColor', () => {
    it.each([
      ['Borrador', '#9e9e9e'],
      ['Enviada', '#2196f3'],
      ['Aceptada', '#4caf50'],
      ['Rechazada', '#f44336'],
      ['Expirada', '#ff9800'],
      ['Otro', '#999']
    ])('getQuoteEstadoColor(%s) should return %s', (estado, expected) => {
      expect(component.getQuoteEstadoColor(estado)).toBe(expected);
    });
  });
});
