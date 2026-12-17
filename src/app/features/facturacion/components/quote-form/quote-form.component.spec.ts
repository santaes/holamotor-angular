import { QuoteFormComponent } from './quote-form.component';
import { Quote, QuoteItem } from '../../models/billing.model';
import { BillingService } from '../../services/billing.service';
import { StorageService } from '../../../../core/services/storage.service';
import { SettingsService } from '../../../../core/services/settings.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder } from '@angular/forms';
import { of, Subject, throwError } from 'rxjs';
import { Customer } from '../../../cliente/models/customer.model';

describe('QuoteFormComponent', () => {
  let component: QuoteFormComponent;
  let mockStorage: { getItem: jest.Mock; changes$: Subject<string> };
  let mockDialog: { open: jest.Mock };
  let mockSettings: { value: { taxRate: number } };
  let mockRouter: { navigate: jest.Mock };
  let mockBillingService: jest.Mocked<Pick<BillingService, 'getQuoteById' | 'createQuote' | 'updateQuote'>>;
  let mockSnackBar: { open: jest.Mock };
  let routeId: string | null;

  const customers: Customer[] = [
    {
      id: 1,
      nombre: 'Maria',
      apellido: 'Garcia',
      email: 'maria@test.com',
      telefono: '600111222',
      direccion: '',
      ciudad: '',
      codigoPostal: '',
      fechaRegistro: new Date(),
      lealtadPuntos: 0,
      nivelLealtad: 'Bronce',
      estado: 'Activo',
      vehiculos: [
        { id: 10, marca: 'Renault', modelo: 'Megane', anio: 2017, placa: '1234 ABC', color: '', kilometraje: 80000, clienteId: 1 }
      ]
    }
  ];

  const createComponent = (id: string | null = null) => {
    routeId = id;
    return new QuoteFormComponent(
      new FormBuilder(),
      mockStorage as unknown as StorageService,
      mockDialog as unknown as MatDialog,
      mockSettings as unknown as SettingsService,
      mockRouter as unknown as Router,
      { snapshot: { paramMap: { get: () => routeId } } } as unknown as ActivatedRoute,
      mockBillingService as unknown as BillingService,
      mockSnackBar as unknown as MatSnackBar
    );
  };

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockStorage = {
      getItem: jest.fn((key: string) => (key === 'customers' ? customers : null)),
      changes$: new Subject<string>()
    };
    mockDialog = { open: jest.fn() };
    mockSettings = { value: { taxRate: 21 } };
    mockRouter = { navigate: jest.fn() };
    mockBillingService = {
      getQuoteById: jest.fn(),
      createQuote: jest.fn().mockImplementation((q: Quote) => of({ ...q, id: 1, numeroCotizacion: 'COT-2026-001' })),
      updateQuote: jest.fn().mockImplementation((id: number, q: Quote) => of({ ...q, id }))
    };
    mockSnackBar = { open: jest.fn() };
    component = createComponent();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('form defaults', () => {
    it('should create a valid form with default values', () => {
      expect(component.quoteForm.valid).toBe(true);
      expect(component.quoteForm.get('estado')?.value).toBe('Borrador');
      expect(component.quoteForm.get('descuento')?.value).toBe(0);
      expect(component.items).toEqual([]);
      expect(component.subtotal).toBe(0);
      expect(component.total).toBe(0);
    });

    it('should default validity date to ~15 days ahead', () => {
      const validUntil = new Date(component.quoteForm.get('fechaValidoHasta')?.value).getTime();
      const expected = Date.now() + 15 * 24 * 60 * 60 * 1000;
      expect(Math.abs(validUntil - expected)).toBeLessThan(60 * 1000);
    });
  });

  describe('totals', () => {
    it('should calculate subtotal, taxes and total from items', () => {
      component.items = [
        { id: 1, descripcion: 'Servicio', cantidad: 2, precioUnitario: 50, subtotal: 100, tipo: 'Servicio' }
      ];
      component.recalculateTotals();
      expect(component.subtotal).toBe(100);
      expect(component.impuestos).toBe(21);
      expect(component.total).toBe(121);
    });

    it('should apply discount to the total', () => {
      component.items = [
        { id: 1, descripcion: 'Servicio', cantidad: 1, precioUnitario: 100, subtotal: 100, tipo: 'Servicio' }
      ];
      component.quoteForm.get('descuento')?.setValue(20);
      component.recalculateTotals();
      expect(component.subtotal).toBe(100);
      expect(component.impuestos).toBe(21);
      expect(component.total).toBe(101);
    });
  });

  describe('items', () => {
    it('addItem should append the item from the dialog and recalculate', () => {
      mockDialog.open.mockReturnValue({
        afterClosed: () => of({ descripcion: 'Cambio de aceite', cantidad: 1, precioUnitario: 40, tipo: 'Servicio' })
      });
      component.addItem();
      expect(component.items.length).toBe(1);
      expect(component.items[0].subtotal).toBe(40);
      expect(component.subtotal).toBe(40);
      expect(component.total).toBe(48.4);
    });

    it('editItem should open the dialog prefilled and replace the item on save', () => {
      component.items = [
        { id: 1, descripcion: 'Rotula suspensión', cantidad: 2, precioUnitario: 0, subtotal: 0, tipo: 'Parte' },
        { id: 2, descripcion: 'Brazo oscilante', cantidad: 2, precioUnitario: 10, subtotal: 20, tipo: 'Parte' }
      ];
      const original = component.items[0];
      mockDialog.open.mockReturnValue({
        afterClosed: () => of({ descripcion: 'Rotula suspensión', cantidad: 2, precioUnitario: 15.5, tipo: 'Parte' })
      });
      component.editItem(0);
      expect(mockDialog.open).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ data: original })
      );
      expect(component.items.length).toBe(2);
      expect(component.items[0].precioUnitario).toBe(15.5);
      expect(component.items[0].subtotal).toBe(31);
      expect(component.items[0].id).toBe(1);
      expect(component.items[1].descripcion).toBe('Brazo oscilante');
      expect(component.subtotal).toBe(51);
    });

    it('editItem should keep the item when the dialog is cancelled', () => {
      component.items = [
        { id: 1, descripcion: 'A', cantidad: 1, precioUnitario: 10, subtotal: 10, tipo: 'Servicio' }
      ];
      mockDialog.open.mockReturnValue({ afterClosed: () => of(undefined) });
      component.editItem(0);
      expect(component.items[0].precioUnitario).toBe(10);
    });

    it('removeItem should remove the item when confirmed', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(true);
      component.items = [
        { id: 1, descripcion: 'A', cantidad: 1, precioUnitario: 10, subtotal: 10, tipo: 'Servicio' }
      ];
      component.removeItem(0);
      expect(component.items.length).toBe(0);
      expect(component.subtotal).toBe(0);
    });

    it('removeItem should keep the item when cancelled', () => {
      jest.spyOn(window, 'confirm').mockReturnValue(false);
      component.items = [
        { id: 1, descripcion: 'A', cantidad: 1, precioUnitario: 10, subtotal: 10, tipo: 'Servicio' }
      ];
      component.removeItem(0);
      expect(component.items.length).toBe(1);
    });
  });

  describe('customer and vehicle pickers', () => {
    it('should fill client data and vehicles when a registered customer is selected', () => {
      component.quoteForm.get('clienteId')?.setValue(1);
      expect(component.quoteForm.get('clienteNombre')?.value).toBe('Maria Garcia');
      expect(component.quoteForm.get('clienteTelefono')?.value).toBe('600111222');
      expect(component.vehicles.length).toBe(1);
    });

    it('should fill vehicle info when a vehicle is selected', () => {
      component.quoteForm.get('clienteId')?.setValue(1);
      component.quoteForm.get('vehiculoId')?.setValue(10);
      expect(component.quoteForm.get('vehiculoInfo')?.value).toContain('Renault Megane 2017');
      expect(component.quoteForm.get('vehiculoInfo')?.value).toContain('1234 ABC');
    });

    it('vehicleLabel should format vehicle fields', () => {
      const v = customers[0].vehiculos![0];
      expect(component.vehicleLabel(v)).toBe('Renault Megane 2017 1234 ABC');
    });
  });

  describe('saveQuote', () => {
    it('should save a quote without client and without vehicle', () => {
      component.onSubmit();
      expect(mockBillingService.createQuote).toHaveBeenCalled();
      const saved = mockBillingService.createQuote.mock.calls[0][0];
      expect(saved.clienteId).toBeUndefined();
      expect(saved.clienteNombre).toBeUndefined();
      expect(saved.vehiculoId).toBeUndefined();
      expect(saved.vehiculoInfo).toBeUndefined();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/facturacion/cotizaciones']);
    });

    it('should save manual client and vehicle data', () => {
      component.quoteForm.patchValue({
        clienteNombre: 'Particular',
        clienteTelefono: '699000111',
        vehiculoInfo: 'Ford Focus 2015'
      });
      component.onSubmit();
      const saved = mockBillingService.createQuote.mock.calls[0][0];
      expect(saved.clienteNombre).toBe('Particular');
      expect(saved.clienteTelefono).toBe('699000111');
      expect(saved.vehiculoInfo).toBe('Ford Focus 2015');
    });

    it('printQuote should navigate to detail with print param', () => {
      component.printQuote();
      expect(mockRouter.navigate).toHaveBeenCalledWith(
        ['/facturacion/cotizaciones', 1],
        { queryParams: { print: true } }
      );
    });

    it('should show an error snackbar when saving fails', () => {
      mockBillingService.createQuote.mockReturnValue(throwError(() => new Error('fail')));
      component.onSubmit();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('edit mode', () => {
    it('should load the quote and populate the form', () => {
      const existing: Quote = {
        id: 5,
        numeroCotizacion: 'COT-2026-005',
        clienteNombre: 'Juan',
        fechaEmision: new Date('2026-01-01'),
        fechaValidoHasta: new Date('2026-02-01'),
        estado: 'Enviada',
        subtotal: 50,
        impuestos: 10.5,
        descuento: 5,
        total: 55.5,
        items: [{ id: 1, descripcion: 'Pastillas', cantidad: 1, precioUnitario: 50, subtotal: 50, tipo: 'Parte' }]
      };
      mockBillingService.getQuoteById.mockReturnValue(of(existing));
      const editComponent = createComponent('5');
      editComponent.ngOnInit();

      expect(mockBillingService.getQuoteById).toHaveBeenCalledWith(5);
      expect(editComponent.isEditMode).toBe(true);
      expect(editComponent.pageTitle).toBe('Editar Presupuesto');
      expect(editComponent.quoteNumber).toBe('COT-2026-005');
      expect(editComponent.items.length).toBe(1);
      expect(editComponent.quoteForm.get('estado')?.value).toBe('Enviada');
      expect(editComponent.subtotal).toBe(50);
      expect(editComponent.total).toBe(55.5);
    });
  });
});
