jest.mock('pdfjs-dist/legacy/build/pdf.mjs', () => ({
  GlobalWorkerOptions: { workerSrc: '' },
  getDocument: jest.fn()
}));

import { DiagnosisManagementComponent } from './diagnosis-management.component';
import { CarDiagnosis } from '../../models/diagnosis.model';
import { DiagnosisService } from '../../services/diagnosis.service';
import { CustomerService } from '../../services/customer.service';
import { StorageService } from '../../../../core/services/storage.service';
import { PdfService } from '../../../../core/services/pdf.service';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, throwError } from 'rxjs';

describe('DiagnosisManagementComponent', () => {
  let component: DiagnosisManagementComponent;
  let mockDiagnosisService: jest.Mocked<Pick<DiagnosisService, 'getDiagnoses' | 'createDiagnosis' | 'deleteDiagnosis'>>;
  let mockCustomerService: object;
  let mockStorageService: { getItem: jest.Mock };
  let mockPdfService: jest.Mocked<Pick<PdfService, 'uploadPdf' | 'translateText'>>;
  let mockDialog: object;
  let mockSnackBar: { open: jest.Mock };

  const makeDiagnosis = (id: number, overrides: Partial<CarDiagnosis> = {}): CarDiagnosis => ({
    id,
    fecha: new Date('2026-01-10'),
    titulo: `Diag ${id}`,
    pdfFilename: `diag-${id}.pdf`,
    pdfUrl: `/api/pdf/diag-${id}.pdf`,
    textoOriginal: '',
    idiomaOriginal: 'auto',
    ...overrides
  });

  const customers = [
    {
      id: 1,
      nombre: 'Juan',
      apellido: 'Pérez',
      vehiculos: [
        { id: 10, marca: 'Seat', modelo: 'Ibiza', anio: 2020, placa: '1234ABC' },
        { id: 11, marca: 'Ford', modelo: 'Focus', anio: 2018, placa: '5678DEF' }
      ]
    }
  ];

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockDiagnosisService = {
      getDiagnoses: jest.fn().mockReturnValue(of([makeDiagnosis(1), makeDiagnosis(2)])),
      createDiagnosis: jest.fn().mockImplementation((d: CarDiagnosis) => of({ ...d, id: 99 })),
      deleteDiagnosis: jest.fn().mockReturnValue(of(void 0))
    };
    mockCustomerService = {};
    mockStorageService = { getItem: jest.fn().mockReturnValue(customers) };
    mockPdfService = {
      uploadPdf: jest.fn().mockReturnValue(of({ filename: 'up.pdf', url: '/api/pdf/up.pdf' })),
      translateText: jest.fn().mockReturnValue(of({ translatedText: 'translated' }))
    };
    mockDialog = {};
    mockSnackBar = { open: jest.fn() };

    component = new DiagnosisManagementComponent(
      new FormBuilder(),
      mockDiagnosisService as unknown as DiagnosisService,
      mockCustomerService as unknown as CustomerService,
      mockStorageService as unknown as StorageService,
      mockPdfService as unknown as PdfService,
      mockDialog as unknown as MatDialog,
      mockSnackBar as unknown as MatSnackBar
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('ngOnInit / loading', () => {
    it('loads diagnoses, customers and sets up picker', () => {
      component.ngOnInit();
      expect(component.diagnoses.length).toBe(2);
      expect(component.isLoading).toBe(false);
      expect(component.customers).toEqual(customers);
    });

    it('shows error snackbar when diagnoses fail to load', () => {
      mockDiagnosisService.getDiagnoses.mockReturnValue(throwError(() => new Error('fail')));
      component.loadDiagnoses();
      expect(mockSnackBar.open).toHaveBeenCalled();
      expect(component.isLoading).toBe(false);
    });

    it('returns empty array when no customers stored', () => {
      mockStorageService.getItem.mockReturnValue(null);
      component.loadCustomers();
      expect(component.customers).toEqual([]);
    });
  });

  describe('form', () => {
    it('creates a form with required titulo', () => {
      const form = component.createForm();
      expect(form.valid).toBe(false);
      form.patchValue({ titulo: 'Diag' });
      expect(form.valid).toBe(true);
    });

    it('populates selectedVehicles when a customer is picked', () => {
      component.customers = customers;
      component.setupCustomerPicker();
      component.diagnosisForm.patchValue({ clienteId: '1' });
      expect(component.selectedVehicles.length).toBe(2);
      expect(component.diagnosisForm.get('vehiculoId')?.value).toBe('');
    });

    it('clears selectedVehicles when picking "Seleccionar" (empty)', () => {
      component.customers = customers;
      component.selectedVehicles = customers[0].vehiculos;
      component.setupCustomerPicker();
      component.diagnosisForm.patchValue({ clienteId: '' });
      expect(component.selectedVehicles).toEqual([]);
    });
  });

  describe('file selection', () => {
    const makeEvent = (file: File | null): Event => {
      const input = document.createElement('input');
      input.type = 'file';
      if (file) {
        Object.defineProperty(input, 'files', { value: [file] });
      }
      return { target: input } as unknown as Event;
    };

    it('accepts a PDF file', () => {
      const file = new File(['x'], 'diag.pdf', { type: 'application/pdf' });
      component.onFileSelected(makeEvent(file));
      expect(component.selectedFile).toBe(file);
    });

    it('rejects a non-PDF file with snackbar', () => {
      const file = new File(['x'], 'diag.png', { type: 'image/png' });
      component.onFileSelected(makeEvent(file));
      expect(component.selectedFile).toBeNull();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('does nothing when no file selected', () => {
      component.onFileSelected(makeEvent(null));
      expect(component.selectedFile).toBeNull();
    });

    it('triggerFileInput clicks the input when present', () => {
      const input = document.createElement('input');
      input.id = 'pdfInput';
      const clickSpy = jest.spyOn(input, 'click');
      document.body.appendChild(input);
      component.triggerFileInput();
      expect(clickSpy).toHaveBeenCalled();
      input.remove();
    });
  });

  describe('extractText', () => {
    it('returns early when no file is selected', async () => {
      component.selectedFile = null;
      await component.extractText();
      expect(component.isProcessing).toBe(false);
    });
  });

  describe('translateText', () => {
    it('translates extracted text with the form target language', () => {
      component.extractedText = 'hello';
      component.diagnosisForm.patchValue({ idiomaTraduccion: 'ru' });
      component.translateText();
      expect(mockPdfService.translateText).toHaveBeenCalledWith('hello', 'auto', 'ru');
      expect(component.translatedText).toBe('translated');
      expect(component.isTranslating).toBe(false);
    });

    it('does nothing without extracted text', () => {
      component.extractedText = '';
      component.translateText();
      expect(mockPdfService.translateText).not.toHaveBeenCalled();
    });

    it('shows error snackbar on translation failure', () => {
      component.extractedText = 'hello';
      mockPdfService.translateText.mockReturnValue(throwError(() => new Error('fail')));
      component.translateText();
      expect(mockSnackBar.open).toHaveBeenCalled();
      expect(component.isTranslating).toBe(false);
    });
  });

  describe('saveDiagnosis', () => {
    beforeEach(() => {
      component.customers = customers;
      component.ngOnInit();
      component.selectedFile = new File(['x'], 'diag.pdf', { type: 'application/pdf' });
      component.extractedText = 'ocr text';
      component.translatedText = 'translated';
    });

    it('warns and aborts when the form is invalid', async () => {
      await component.saveDiagnosis();
      expect(mockPdfService.uploadPdf).not.toHaveBeenCalled();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('uploads PDF and saves diagnosis with client and vehicle resolved', async () => {
      component.diagnosisForm.patchValue({
        titulo: 'Fallo motor',
        clienteId: '1',
        vehiculoId: '10',
        notas: 'nota',
        idiomaTraduccion: 'en'
      });
      await component.saveDiagnosis();

      expect(mockPdfService.uploadPdf).toHaveBeenCalled();
      expect(mockDiagnosisService.createDiagnosis).toHaveBeenCalled();
      const saved = mockDiagnosisService.createDiagnosis.mock.calls[0][0];
      expect(saved.titulo).toBe('Fallo motor');
      expect(saved.pdfFilename).toBe('up.pdf');
      expect(saved.clienteId).toBe(1);
      expect(saved.clienteNombre).toBe('Juan Pérez');
      expect(saved.vehiculoId).toBe(10);
      expect(saved.vehiculoInfo).toBe('Seat Ibiza (2020)');
      expect(saved.vehiculoPlaca).toBe('1234ABC');
      expect(saved.textoOriginal).toBe('ocr text');
      expect(saved.textoTraducido).toBe('translated');
      expect(saved.idiomaTraduccion).toBe('en');
      expect(saved.notas).toBe('nota');
    });

    it('saves without vehicle fields when no client is selected', async () => {
      component.diagnosisForm.patchValue({ titulo: 'Sin cliente', clienteId: '', vehiculoId: '10' });
      await component.saveDiagnosis();
      const saved = mockDiagnosisService.createDiagnosis.mock.calls[0][0];
      expect(saved.clienteId).toBeUndefined();
      expect(saved.vehiculoId).toBeUndefined();
      expect(saved.vehiculoPlaca).toBeUndefined();
    });

    it('omits translation fields when no translated text', async () => {
      component.translatedText = '';
      component.diagnosisForm.patchValue({ titulo: 'Solo OCR', clienteId: '' });
      await component.saveDiagnosis();
      const saved = mockDiagnosisService.createDiagnosis.mock.calls[0][0];
      expect(saved.textoTraducido).toBeUndefined();
      expect(saved.idiomaTraduccion).toBeUndefined();
    });

    it('shows error when upload fails', async () => {
      mockPdfService.uploadPdf.mockReturnValue(of(null as any));
      component.diagnosisForm.patchValue({ titulo: 'Diag', clienteId: '' });
      await component.saveDiagnosis();
      expect(mockDiagnosisService.createDiagnosis).not.toHaveBeenCalled();
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('shows error when createDiagnosis fails', async () => {
      mockDiagnosisService.createDiagnosis.mockReturnValue(throwError(() => new Error('fail')));
      component.diagnosisForm.patchValue({ titulo: 'Diag', clienteId: '' });
      await component.saveDiagnosis();
      expect(mockSnackBar.open).toHaveBeenCalled();
      expect(component.isUploading).toBe(false);
    });
  });

  describe('resetForm', () => {
    it('clears all form state', () => {
      component.selectedFile = new File(['x'], 'd.pdf', { type: 'application/pdf' });
      component.extractedText = 'text';
      component.translatedText = 'tr';
      component.progress = 50;
      component.selectedVehicles = customers[0].vehiculos;
      component.resetForm();
      expect(component.selectedFile).toBeNull();
      expect(component.extractedText).toBe('');
      expect(component.translatedText).toBe('');
      expect(component.progress).toBe(0);
      expect(component.selectedVehicles).toEqual([]);
      expect(component.diagnosisForm.get('titulo')?.value).toBeNull();
    });
  });

  describe('deleteDiagnosis', () => {
    it('deletes and reloads on success', () => {
      component.deleteDiagnosis(5);
      expect(mockDiagnosisService.deleteDiagnosis).toHaveBeenCalledWith(5);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });

    it('shows error on failure', () => {
      mockDiagnosisService.deleteDiagnosis.mockReturnValue(throwError(() => new Error('fail')));
      component.deleteDiagnosis(5);
      expect(mockSnackBar.open).toHaveBeenCalled();
    });
  });

  describe('printing', () => {
    it('printDiagnosis sets diagnosisToPrint and calls window.print', () => {
      jest.useFakeTimers();
      const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {});
      const d = makeDiagnosis(1);
      component.printDiagnosis(d);
      expect(component.diagnosisToPrint).toBe(d);
      jest.advanceTimersByTime(60);
      expect(printSpy).toHaveBeenCalled();
      jest.useRealTimers();
    });

    it('printTranslation builds a printable diagnosis from form state', () => {
      jest.useFakeTimers();
      jest.spyOn(window, 'print').mockImplementation(() => {});
      component.customers = customers;
      component.extractedText = 'orig';
      component.translatedText = 'trad';
      component.diagnosisForm.patchValue({ titulo: 'T', clienteId: '1', vehiculoId: '10', idiomaTraduccion: 'en', notas: 'n' });
      component.selectedVehicles = customers[0].vehiculos;
      component.printTranslation();
      expect(component.diagnosisToPrint?.titulo).toBe('T');
      expect(component.diagnosisToPrint?.clienteNombre).toBe('Juan Pérez');
      expect(component.diagnosisToPrint?.vehiculoInfo).toBe('Seat Ibiza (2020)');
      jest.useRealTimers();
    });

    it('printTranslation does nothing without translated text', () => {
      component.translatedText = '';
      component.printTranslation();
      expect(component.diagnosisToPrint).toBeNull();
    });

    it('onAfterPrint clears diagnosisToPrint', () => {
      component.diagnosisToPrint = makeDiagnosis(1);
      component.onAfterPrint();
      expect(component.diagnosisToPrint).toBeNull();
    });
  });

  describe('viewDiagnosis', () => {
    it('opens the PDF url in a new tab', () => {
      const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
      const d = makeDiagnosis(1);
      component.viewDiagnosis(d);
      expect(openSpy).toHaveBeenCalledWith(d.pdfUrl, '_blank');
    });

    it('does nothing when there is no pdfUrl', () => {
      const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
      component.viewDiagnosis(makeDiagnosis(1, { pdfUrl: '' }));
      expect(openSpy).not.toHaveBeenCalled();
    });
  });

  describe('expandable text', () => {
    it('hasExtractedText is true when original or translated text exists', () => {
      expect(component.hasExtractedText(makeDiagnosis(1, { textoOriginal: 'x' }))).toBe(true);
      expect(component.hasExtractedText(makeDiagnosis(1, { textoOriginal: '', textoTraducido: 'y' }))).toBe(true);
      expect(component.hasExtractedText(makeDiagnosis(1))).toBe(false);
    });

    it('toggleDiagnosisText expands and collapses', () => {
      const d = makeDiagnosis(7);
      component.toggleDiagnosisText(d);
      expect(component.expandedDiagnoses.has(7)).toBe(true);
      component.toggleDiagnosisText(d);
      expect(component.expandedDiagnoses.has(7)).toBe(false);
    });
  });
});
