import { QuoteListComponent } from './quote-list.component';
import { Quote } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

describe('QuoteListComponent', () => {
  let component: QuoteListComponent;
  let mockBillingService: jest.Mocked<Pick<BillingService, 'getQuotes' | 'deleteQuote'>>;
  let mockRouter: { navigate: jest.Mock };
  let mockSnackBar: { open: jest.Mock };

  const makeQuote = (id: number, fechaEmision: string, overrides: Partial<Quote> = {}): Quote => ({
    id,
    numeroCotizacion: `COT-2026-${String(id).padStart(3, '0')}`,
    clienteNombre: 'Cliente',
    fechaEmision: new Date(fechaEmision),
    fechaValidoHasta: new Date('2026-12-31'),
    estado: 'Borrador',
    subtotal: 100,
    impuestos: 21,
    descuento: 0,
    total: 121,
    items: [],
    ...overrides
  });

  const sampleQuotes = [
    makeQuote(1, '2026-01-10'),
    makeQuote(2, '2026-03-15'),
    makeQuote(3, '2026-02-01')
  ];

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockBillingService = {
      getQuotes: jest.fn().mockReturnValue(of(sampleQuotes)),
      deleteQuote: jest.fn().mockReturnValue(of(void 0))
    };
    mockRouter = { navigate: jest.fn() };
    mockSnackBar = { open: jest.fn() };

    component = new QuoteListComponent(
      mockBillingService as unknown as BillingService,
      mockRouter as unknown as Router,
      mockSnackBar as unknown as MatSnackBar
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('loadQuotes', () => {
    it('should load quotes and clear loading flag', () => {
      component.loadQuotes();
      expect(mockBillingService.getQuotes).toHaveBeenCalled();
      expect(component.quotes).toEqual(sampleQuotes);
      expect(component.isLoading).toBe(false);
    });

    it('should show an error snackbar when loading fails', () => {
      mockBillingService.getQuotes.mockReturnValue(throwError(() => new Error('fail')));
      component.loadQuotes();
      expect(component.isLoading).toBe(false);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('displayedQuotes', () => {
    beforeEach(() => {
      component.quotes = sampleQuotes;
    });

    it('should sort quotes newest first by default', () => {
      expect(component.displayedQuotes.map(q => q.id)).toEqual([2, 3, 1]);
    });

    it('should not mutate the original quotes array', () => {
      const original = [...component.quotes];
      component.displayedQuotes;
      expect(component.quotes).toEqual(original);
    });

    it('should filter by numeroCotizacion', () => {
      component.searchText = 'COT-2026-003';
      expect(component.displayedQuotes.map(q => q.id)).toEqual([3]);
    });

    it('should filter by clienteNombre case-insensitively', () => {
      component.quotes = [
        makeQuote(1, '2026-01-10', { clienteNombre: 'Maria Garcia' }),
        makeQuote(2, '2026-01-11', { clienteNombre: 'John Smith' })
      ];
      component.searchText = 'maria';
      expect(component.displayedQuotes.map(q => q.id)).toEqual([1]);
    });

    it('should filter by vehiculoInfo', () => {
      component.quotes = [
        makeQuote(1, '2026-01-10', { vehiculoInfo: 'Seat Leon 2020' }),
        makeQuote(2, '2026-01-11', { vehiculoInfo: 'Ford Focus' })
      ];
      component.searchText = 'focus';
      expect(component.displayedQuotes.map(q => q.id)).toEqual([2]);
    });

    it('should return all quotes when search is blank', () => {
      component.searchText = '   ';
      expect(component.displayedQuotes.length).toBe(3);
    });

    it('should sort by total ascending and descending', () => {
      component.quotes = [
        makeQuote(1, '2026-01-10', { total: 300 }),
        makeQuote(2, '2026-01-11', { total: 100 }),
        makeQuote(3, '2026-01-12', { total: 200 })
      ];
      component.setSortField('total');
      expect(component.displayedQuotes.map(q => q.total)).toEqual([300, 200, 100]);
      component.toggleSortDirection();
      expect(component.displayedQuotes.map(q => q.total)).toEqual([100, 200, 300]);
    });

    it('should sort by numeroCotizacion ascending by default', () => {
      component.setSortField('numeroCotizacion');
      expect(component.sortDirection).toBe('asc');
      expect(component.displayedQuotes.map(q => q.numeroCotizacion)).toEqual([
        'COT-2026-001', 'COT-2026-002', 'COT-2026-003'
      ]);
    });

    it('setSortField should toggle direction when the same field is picked', () => {
      component.setSortField('total');
      expect(component.sortDirection).toBe('desc');
      component.setSortField('total');
      expect(component.sortDirection).toBe('asc');
    });
  });

  describe('navigation', () => {
    it('createQuote should navigate to new quote', () => {
      component.createQuote();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones/new']);
    });

    it('viewQuote should navigate to quote detail', () => {
      component.viewQuote(5);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones', 5]);
    });

    it('printQuote should navigate with print param', () => {
      component.printQuote(5);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones', 5], { queryParams: { print: true } });
    });

    it('editQuote should navigate to quote edit', () => {
      component.editQuote(7);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones', 7, 'edit']);
    });

    it('navigation methods should ignore undefined ids', () => {
      component.viewQuote(undefined);
      component.printQuote(undefined);
      component.editQuote(undefined);
      expect(mockRouter.navigate).not.toHaveBeenCalled();
    });
  });

  describe('deleteQuote', () => {
    it('should delete the quote when confirmed', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      component.deleteQuote(sampleQuotes[0]);
      expect(mockBillingService.deleteQuote).toHaveBeenCalledWith(1);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('should not delete when user cancels', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(false);
      component.deleteQuote(sampleQuotes[0]);
      expect(mockBillingService.deleteQuote).not.toHaveBeenCalled();
    });

    it('should not delete a quote without id', () => {
      const quote = makeQuote(1, '2026-01-10');
      delete quote.id;
      component.deleteQuote(quote);
      expect(mockBillingService.deleteQuote).not.toHaveBeenCalled();
    });

    it('should show an error snackbar when deletion fails', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      mockBillingService.deleteQuote.mockReturnValue(throwError(() => new Error('fail')));
      component.deleteQuote(sampleQuotes[0]);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('getEstadoColor', () => {
    it.each([
      ['Borrador', '#9e9e9e'],
      ['Enviada', '#2196f3'],
      ['Aceptada', '#4caf50'],
      ['Rechazada', '#f44336'],
      ['Expirada', '#ff9800'],
      ['Desconocido', '#999']
    ])('getEstadoColor(%s) should return %s', (estado, expected) => {
      expect(component.getEstadoColor(estado)).toBe(expected);
    });
  });
});
