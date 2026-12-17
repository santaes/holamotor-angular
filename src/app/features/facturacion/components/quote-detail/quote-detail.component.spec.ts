import { QuoteDetailComponent } from './quote-detail.component';
import { InvoiceItem, Quote } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

describe('QuoteDetailComponent', () => {
  let component: QuoteDetailComponent;
  let mockBillingService: jest.Mocked<Pick<BillingService, 'getQuoteById' | 'updateQuote' | 'convertQuoteToInvoice'>>;
  let mockSettings: { value: { taxRate: number } };
  let mockDialog: { open: jest.Mock };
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
      updateQuote: jest.fn().mockImplementation((id: number, q: Quote) => of({ ...q, id })),
      convertQuoteToInvoice: jest.fn().mockReturnValue(of({ id: 9, numeroFactura: 'FAC-2026-001' } as any))
    };
    mockSettings = { value: { taxRate: 21 } };
    mockDialog = { open: jest.fn() };
    mockRouter = { navigate: jest.fn() };
    mockSnackBar = { open: jest.fn() };

    component = new QuoteDetailComponent(
      { snapshot: { paramMap: { get: () => '3' }, queryParams: {} } } as unknown as ActivatedRoute,
      mockRouter as unknown as Router,
      mockBillingService as unknown as BillingService,
      mockSettings as unknown as SettingsService,
      mockDialog as unknown as MatDialog,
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

  describe('items', () => {
    const dialogResult = (item: Partial<InvoiceItem> | undefined) => ({
      afterClosed: () => of(item as InvoiceItem)
    });

    beforeEach(() => {
      component.quote = { ...sampleQuote, items: [...sampleQuote.items!] };
    });

    it('addItem should append the item and persist recalculated totals', () => {
      mockDialog.open.mockReturnValue(dialogResult({ descripcion: 'Pastillas', cantidad: 1, precioUnitario: 50, tipo: 'Parte' }));
      component.addItem();
      expect(mockDialog.open).toHaveBeenCalled();
      const [id, saved] = mockBillingService.updateQuote.mock.calls[0];
      expect(id).toBe(3);
      expect(saved.items!.length).toBe(2);
      expect(saved.items![1].subtotal).toBe(50);
      // subtotal 250, IVA 21% = 52.5, total 302.5
      expect(saved.subtotal).toBe(250);
      expect(saved.impuestos).toBe(52.5);
      expect(saved.total).toBe(302.5);
    });

    it('addItem should do nothing without a quote id', () => {
      component.quote = { ...sampleQuote, id: undefined };
      component.addItem();
      expect(mockDialog.open).not.toHaveBeenCalled();
    });

    it('editItem should open the dialog prefilled and update the item', () => {
      const original = component.quote!.items![0];
      mockDialog.open.mockReturnValue(dialogResult({ descripcion: 'Pintura completa', cantidad: 2, precioUnitario: 120, tipo: 'Servicio' }));
      component.editItem(0);
      expect(mockDialog.open).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ data: original })
      );
      const [, saved] = mockBillingService.updateQuote.mock.calls[0];
      expect(saved.items![0].descripcion).toBe('Pintura completa');
      expect(saved.items![0].subtotal).toBe(240);
      expect(saved.items![0].id).toBe(1);
    });

    it('editItem should ignore an out-of-range index', () => {
      component.editItem(99);
      expect(mockDialog.open).not.toHaveBeenCalled();
    });

    it('removeItem should delete the item after confirmation', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      component.quote!.items!.push({ id: 2, descripcion: 'X', cantidad: 1, precioUnitario: 10, subtotal: 10, tipo: 'Parte' });
      component.removeItem(1);
      const [, saved] = mockBillingService.updateQuote.mock.calls[0];
      expect(saved.items!.length).toBe(1);
      expect(saved.subtotal).toBe(200);
    });

    it('removeItem should keep items when cancelled', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(false);
      component.removeItem(0);
      expect(mockBillingService.updateQuote).not.toHaveBeenCalled();
    });

    it('should reload the quote after saving items', () => {
      mockDialog.open.mockReturnValue(dialogResult({ descripcion: 'Y', cantidad: 1, precioUnitario: 5, tipo: 'Servicio' }));
      component.addItem();
      expect(mockBillingService.getQuoteById).toHaveBeenCalledWith(3);
    });

    it('should show an error snackbar when saving items fails', () => {
      mockBillingService.updateQuote.mockReturnValue(throwError(() => new Error('fail')));
      mockDialog.open.mockReturnValue(dialogResult({ descripcion: 'Y', cantidad: 1, precioUnitario: 5, tipo: 'Servicio' }));
      component.addItem();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('totals editing', () => {
    beforeEach(() => {
      component.quote = { ...sampleQuote };
    });

    it('startEditTotals should populate fields from the quote', () => {
      component.startEditTotals();
      expect(component.editingTotals).toBe(true);
      expect(component.editImpuestos).toBe(42);
      expect(component.editDescuento).toBe(0);
    });

    it('editTotal should compute subtotal + impuestos - descuento', () => {
      component.quote = { ...sampleQuote, subtotal: 200, impuestos: 42, descuento: 10, total: 232 };
      component.startEditTotals();
      component.editImpuestos = 50;
      component.editDescuento = 20;
      expect(component.editTotal).toBe(230);
    });

    it('editTotal should never go below zero', () => {
      component.startEditTotals();
      component.editImpuestos = 0;
      component.editDescuento = 9999;
      expect(component.editTotal).toBe(0);
    });

    it('cancelEditTotals should exit edit mode', () => {
      component.startEditTotals();
      component.cancelEditTotals();
      expect(component.editingTotals).toBe(false);
    });

    it('saveTotals should persist recalculated totals and reload', () => {
      component.startEditTotals();
      component.editImpuestos = 50;
      component.editDescuento = 20;
      component.saveTotals();
      const [id, saved] = mockBillingService.updateQuote.mock.calls[0];
      expect(id).toBe(3);
      expect(saved.impuestos).toBe(50);
      expect(saved.descuento).toBe(20);
      // subtotal 200 + 50 - 20 = 230
      expect(saved.total).toBe(230);
      expect(component.editingTotals).toBe(false);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('saveTotals should clamp negative discount to zero', () => {
      component.startEditTotals();
      component.editDescuento = -5;
      component.saveTotals();
      const [, saved] = mockBillingService.updateQuote.mock.calls[0];
      expect(saved.descuento).toBe(0);
    });

    it('saveTotals should do nothing without a quote id', () => {
      component.quote = { ...sampleQuote, id: undefined };
      component.saveTotals();
      expect(mockBillingService.updateQuote).not.toHaveBeenCalled();
    });

    it('saveTotals should show an error snackbar on failure', () => {
      mockBillingService.updateQuote.mockReturnValue(throwError(() => new Error('fail')));
      component.startEditTotals();
      component.saveTotals();
      expect(mockSnackBar.open).toHaveBeenCalled();
      expect(component.editingTotals).toBe(true);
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
