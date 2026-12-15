import { QuoteDetailComponent } from './quote-detail.component';
import { Quote } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

describe('QuoteDetailComponent', () => {
  let component: QuoteDetailComponent;
  let mockBillingService: jest.Mocked<Pick<BillingService, 'getQuoteById' | 'convertQuoteToInvoice'>>;
  let mockRouter: { navigate: jest.Mock };
  let mockSnackBar: { open: jest.Mock };

  const sampleQuote: Quote = {
    id: 3,
    numeroCotizacion: 'COT-2026-003',
    clienteNombre: 'Laura Perez',
    clienteTelefono: '600 123 456',
    vehiculoInfo: 'Seat Leon 2020',
    fechaEmision: new Date('2026-01-10'),
    fechaValidoHasta: new Date('2026-01-25'),
    estado: 'Enviada',
    subtotal: 200,
    impuestos: 42,
    descuento: 0,
    total: 242,
    items: [
      { id: 1, descripcion: 'Pintura', cantidad: 1, precioUnitario: 200, subtotal: 200, tipo: 'Servicio' }
    ]
  };

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockBillingService = {
      getQuoteById: jest.fn().mockReturnValue(of(sampleQuote)),
      convertQuoteToInvoice: jest.fn().mockReturnValue(of({ id: 9, numeroFactura: 'FAC-2026-001' } as any))
    };
    mockRouter = { navigate: jest.fn() };
    mockSnackBar = { open: jest.fn() };

    component = new QuoteDetailComponent(
      { snapshot: { paramMap: { get: () => '3' }, queryParams: {} } } as unknown as ActivatedRoute,
      mockRouter as unknown as Router,
      mockBillingService as unknown as BillingService,
      mockSnackBar as unknown as MatSnackBar
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('loadQuote', () => {
    it('should load the quote from the route id', () => {
      component.ngOnInit();
      expect(mockBillingService.getQuoteById).toHaveBeenCalledWith(3);
      expect(component.quote).toEqual(sampleQuote);
      expect(component.isLoading).toBe(false);
    });

    it('should show an error snackbar when loading fails', () => {
      mockBillingService.getQuoteById.mockReturnValue(throwError(() => new Error('fail')));
      component.ngOnInit();
      expect(component.isLoading).toBe(false);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('sendWhatsApp', () => {
    beforeEach(() => {
      component.quote = sampleQuote;
    });

    it('should open wa.me with the client phone when available', () => {
      const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
      component.sendWhatsApp();
      expect(openSpy).toHaveBeenCalled();
      const url = openSpy.mock.calls[0][0] as string;
      expect(url).toContain('https://wa.me/600123456');
      expect(url).toContain('text=');
    });

    it('should copy to clipboard when no phone is available', async () => {
      const writeText = jest.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
      component.quote = { ...sampleQuote, clienteTelefono: undefined };
      component.sendWhatsApp();
      expect(writeText).toHaveBeenCalled();
      await Promise.resolve();
      await Promise.resolve();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('convertToInvoice', () => {
    it('should convert the quote and navigate to the invoice', () => {
      component.quote = sampleQuote;
      component.convertToInvoice();
      expect(mockBillingService.convertQuoteToInvoice).toHaveBeenCalledWith(3);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion', 9]);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('should show an error snackbar when conversion fails', () => {
      component.quote = sampleQuote;
      mockBillingService.convertQuoteToInvoice.mockReturnValue(throwError(() => new Error('fail')));
      component.convertToInvoice();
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
