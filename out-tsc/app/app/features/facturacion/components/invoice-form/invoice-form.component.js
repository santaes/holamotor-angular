import { Component } from '@angular/core';
import * as QRCode from 'qrcode';
import { ReactiveFormsModule } from '@angular/forms';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { QuickCustomerDialogComponent } from '../../../../core/components/quick-customer-dialog/quick-customer-dialog.component';
import { InvoiceItemDialogComponent } from '../invoice-item-dialog/invoice-item-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "../../../../core/services/storage.service";
import * as i3 from "@angular/material/dialog";
import * as i4 from "../../../../core/services/settings.service";
import * as i5 from "@angular/router";
import * as i6 from "../../services/billing.service";
import * as i7 from "../../../../core/services/verifactu.service";
import * as i8 from "@angular/material/snack-bar";
import * as i9 from "@angular/platform-browser";
import * as i10 from "@angular/common";
import * as i11 from "@angular/material/card";
import * as i12 from "@angular/material/icon";
import * as i13 from "@angular/material/input";
import * as i14 from "@angular/material/select";
import * as i15 from "@angular/material/datepicker";
import * as i16 from "@angular/material/button";
function InvoiceFormComponent_mat_form_field_62_mat_option_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 63);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", c_r2.nombre, " ", c_r2.apellido, " \u00B7 ", c_r2.telefono);
} }
function InvoiceFormComponent_mat_form_field_62_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-form-field", 10)(1, "mat-label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-select", 62)(5, "mat-option", 63);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(8, InvoiceFormComponent_mat_form_field_62_mat_option_8_Template, 2, 4, "mat-option", 64);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "mat-icon", 41);
    i0.ɵɵtext(10, "person");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 4, "Cliente"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", null);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 6, "\u2014 Sin cliente registrado \u2014"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngForOf", ctx_r2.customers);
} }
function InvoiceFormComponent_p_224_span_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 66);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Sesi\u00F3n activa"));
} }
function InvoiceFormComponent_p_224_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelement(2, "br");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵpipe(5, "date");
    i0.ɵɵtemplate(6, InvoiceFormComponent_p_224_span_6_Template, 3, 3, "span", 65);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.certificateInfo.subject);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2(" ", i0.ɵɵpipeBind1(4, 4, "V\u00E1lido hasta:"), " ", i0.ɵɵpipeBind2(5, 6, ctx_r2.certificateInfo.validTo, "dd/MM/yyyy"), " ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r2.isCertificateLoadedInSession());
} }
function InvoiceFormComponent_p_225_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "No cargado"));
} }
function InvoiceFormComponent_button_233_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 67);
    i0.ɵɵlistener("click", function InvoiceFormComponent_button_233_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.clearCertificate()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "delete");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Quitar"), " ");
} }
function InvoiceFormComponent_div_234_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 68)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(4, "img", 69);
    i0.ɵɵelementStart(5, "p", 70);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "C\u00F3digo QR VeriFactu"));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", ctx_r2.qrCodeImage, i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 5, "Escanea este c\u00F3digo para verificar la factura"));
} }
function InvoiceFormComponent_div_244_mat_card_1_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "mat-card", 73)(1, "div", 74)(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div", 75)(5, "span");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "span");
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "span");
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "t");
    i0.ɵɵpipe(15, "money");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "span", 76);
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "t");
    i0.ɵɵpipe(19, "money");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "button", 77);
    i0.ɵɵlistener("click", function InvoiceFormComponent_div_244_mat_card_1_Template_button_click_20_listener() { const i_r7 = i0.ɵɵrestoreView(_r6).index; const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.removeItem(i_r7)); });
    i0.ɵɵelementStart(21, "mat-icon");
    i0.ɵɵtext(22, "delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r8.descripcion);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(7, 9, "Tipo:"), " ", i0.ɵɵpipeBind1(8, 11, item_r8.tipo));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(11, 13, "Cantidad:"), " ", item_r8.cantidad);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(14, 15, "Precio Unitario:"), " ", i0.ɵɵpipeBind1(15, 17, item_r8.precioUnitario));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(18, 19, "Subtotal:"), " ", i0.ɵɵpipeBind1(19, 21, item_r8.subtotal));
} }
function InvoiceFormComponent_div_244_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 71);
    i0.ɵɵtemplate(1, InvoiceFormComponent_div_244_mat_card_1_Template, 23, 23, "mat-card", 72);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r2.items);
} }
function InvoiceFormComponent_div_245_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 78)(1, "mat-icon");
    i0.ɵɵtext(2, "list");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay posiciones agregadas"));
} }
export class InvoiceFormComponent {
    fb;
    storage;
    dialog;
    settingsService;
    router;
    route;
    billingService;
    verifactuService;
    snackBar;
    cdr;
    sanitizer;
    invoiceForm;
    isEditMode = false;
    invoiceId = null;
    pageTitle = 'Nueva Factura';
    isSendingToVerifactu = false;
    certificateInfo = null;
    qrCode = '';
    qrCodeImage = null;
    isSandboxMode = false;
    constructor(fb, storage, dialog, settingsService, router, route, billingService, verifactuService, snackBar, cdr, sanitizer) {
        this.fb = fb;
        this.storage = storage;
        this.dialog = dialog;
        this.settingsService = settingsService;
        this.router = router;
        this.route = route;
        this.billingService = billingService;
        this.verifactuService = verifactuService;
        this.snackBar = snackBar;
        this.cdr = cdr;
        this.sanitizer = sanitizer;
        this.invoiceForm = this.createForm();
        this.setupCustomerPicker();
        this.setupTotals();
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.invoiceId = +id;
            this.isEditMode = true;
            this.pageTitle = 'Editar Factura';
            this.loadInvoice(this.invoiceId);
        }
        this.checkCertificateStatus();
    }
    customers = [];
    vehicles = [];
    items = [];
    setupCustomerPicker() {
        this.customers = this.storage.getItem('customers') || [];
        this.storage.changes$.pipe(takeUntilDestroyed()).subscribe(key => {
            if (key === 'customers') {
                this.customers = this.storage.getItem('customers') || [];
                const selected = this.customers.find(c => c.id === +this.invoiceForm.get('clienteId')?.value);
                this.vehicles = selected?.vehiculos || [];
            }
        });
        this.invoiceForm.get('clienteId')?.valueChanges.subscribe(id => {
            const customer = this.customers.find(c => c.id === +id);
            this.vehicles = customer?.vehiculos || [];
            if (customer) {
                this.invoiceForm.patchValue({
                    clienteNombre: `${customer.nombre} ${customer.apellido || ''}`.trim(),
                    clienteNif: customer.nif || customer.documento || '',
                    clienteDireccion: customer.direccion || '',
                    clienteCiudad: customer.ciudad || '',
                    clienteCodigoPostal: customer.codigoPostal || '',
                    clienteTelefono: customer.telefono || '',
                    clienteEmail: customer.email || ''
                }, { emitEvent: false });
            }
        });
    }
    /** Tax from Configuración and total are calculated automatically. */
    setupTotals() {
        const f = this.invoiceForm;
        const num = (name) => Number(f.get(name)?.value) || 0;
        // When subtotal changes, calculate IVA and total
        f.get('subtotal')?.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
            const taxRate = this.settingsService.value.taxRate;
            const subtotal = num('subtotal');
            const impuestos = Math.round(subtotal * taxRate) / 100;
            const descuento = num('descuento');
            const total = subtotal + impuestos - descuento;
            f.get('impuestos')?.setValue(impuestos, { emitEvent: false });
            f.get('total')?.setValue(Math.max(0, Math.round(total * 100) / 100), { emitEvent: false });
        });
        // When IVA changes, recalculate total
        f.get('impuestos')?.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
            const subtotal = num('subtotal');
            const impuestos = num('impuestos');
            const descuento = num('descuento');
            const total = subtotal + impuestos - descuento;
            f.get('total')?.setValue(Math.max(0, Math.round(total * 100) / 100), { emitEvent: false });
        });
        // When total changes, calculate subtotal and IVA backwards
        f.get('total')?.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
            const taxRate = this.settingsService.value.taxRate;
            const total = num('total');
            const discount = num('descuento');
            // Formula: total = subtotal + (subtotal * taxRate/100) - discount
            // Rearranged: subtotal = (total + discount) / (1 + taxRate/100)
            const subtotal = (total + discount) / (1 + taxRate / 100);
            f.get('subtotal')?.setValue(Math.max(0, Math.round(subtotal * 100) / 100), { emitEvent: false });
            f.get('impuestos')?.setValue(Math.round(num('subtotal') * taxRate) / 100, { emitEvent: false });
        });
        // When discount changes, recalculate total
        f.get('descuento')?.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
            const subtotal = num('subtotal');
            const impuestos = num('impuestos');
            const descuento = num('descuento');
            const total = subtotal + impuestos - descuento;
            f.get('total')?.setValue(Math.max(0, Math.round(total * 100) / 100), { emitEvent: false });
        });
        // When tax rate changes in settings, recalculate all
        this.settingsService.settings$.pipe(takeUntilDestroyed()).subscribe(() => {
            this.recalculateTotals();
        });
    }
    addCustomer() {
        this.dialog
            .open(QuickCustomerDialogComponent, { width: '560px', maxWidth: '95vw' })
            .afterClosed()
            .subscribe(customer => {
            if (!customer) {
                return;
            }
            this.customers = this.storage.getItem('customers') || [];
            this.invoiceForm.patchValue({ clienteId: customer.id });
            this.snackBar.open(t('Cliente creado y seleccionado'), t('Cerrar'), { duration: 3000 });
        });
    }
    createForm() {
        return this.fb.group({
            numeroFactura: ['', [Validators.required]],
            clienteId: [''],
            clienteNombre: ['', [Validators.required]],
            clienteNif: [''],
            clienteDireccion: [''],
            clienteCiudad: [''],
            clienteCodigoPostal: [''],
            clienteTelefono: [''],
            clienteEmail: [''],
            ordenReparacionId: [''],
            numeroOrden: [''],
            fechaEmision: [new Date(), [Validators.required]],
            fechaVencimiento: ['', [Validators.required]],
            fechaPago: [''],
            estado: ['Borrador', [Validators.required]],
            subtotal: [0, [Validators.required, Validators.min(0)]],
            impuestos: [0, [Validators.required, Validators.min(0)]],
            descuento: [0, [Validators.required, Validators.min(0)]],
            total: [0, [Validators.required, Validators.min(0)]],
            metodoPago: [''],
            notas: ['']
        });
    }
    loadInvoice(id) {
        this.billingService.getInvoiceById(id).subscribe({
            next: (invoice) => {
                this.invoiceForm.patchValue(invoice);
                // Create new array reference to trigger change detection
                this.items = [...(invoice.items || [])];
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('Error loading invoice:', error);
                this.snackBar.open(t('Error al cargar factura'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    onSubmit() {
        this.saveInvoice(false);
    }
    printInvoice() {
        if (!this.invoiceForm.valid) {
            this.invoiceForm.markAllAsTouched();
            this.snackBar.open(t('Completa los datos de la factura para imprimirla'), t('Cerrar'), { duration: 3000 });
            return;
        }
        this.saveInvoice(true);
    }
    saveInvoice(printAfter) {
        if (this.invoiceForm.valid) {
            const formValue = this.invoiceForm.value;
            const invoice = {
                ...formValue,
                clienteId: formValue.clienteId ? +formValue.clienteId : 0,
                fechaEmision: new Date(formValue.fechaEmision),
                fechaVencimiento: new Date(formValue.fechaVencimiento),
                fechaPago: formValue.fechaPago ? new Date(formValue.fechaPago) : undefined,
                items: this.items,
                pagos: this.createPaymentsFromForm(formValue)
            };
            const onSaved = (saved) => {
                this.snackBar.open(printAfter
                    ? t('Factura guardada. Abriendo impresión...')
                    : t(this.isEditMode ? 'Factura actualizada exitosamente' : 'Factura creada exitosamente'), t('Cerrar'), { duration: 3000 });
                if (printAfter && saved?.id) {
                    this.router.navigate(['/facturacion', saved.id], { queryParams: { print: true } });
                }
                else {
                    this.router.navigate(['/facturacion']);
                }
            };
            if (this.isEditMode && this.invoiceId) {
                this.billingService.updateInvoice(this.invoiceId, invoice).subscribe({
                    next: (saved) => onSaved(saved),
                    error: (error) => {
                        console.error('Error updating invoice:', error);
                        this.snackBar.open(t('Error al actualizar factura'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
            else {
                this.billingService.createInvoice(invoice).subscribe({
                    next: (saved) => onSaved(saved),
                    error: (error) => {
                        console.error('Error creating invoice:', error);
                        this.snackBar.open(t('Error al crear factura'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        }
    }
    sendToVerifactu() {
        if (!this.verifactuService.isConfigured()) {
            this.snackBar.open(t('VeriFactu no está configurado. Carga tu certificado digital y configura tu NIF/CIF.'), t('Cerrar'), { duration: 5000 });
            return;
        }
        if (!this.invoiceForm.valid) {
            this.snackBar.open(t('Por favor completa la factura antes de enviarla a VeriFactu'), t('Cerrar'), { duration: 3000 });
            return;
        }
        const settings = this.settingsService.value;
        if (!settings.taxId) {
            this.snackBar.open(t('Configura tu NIF/CIF en Configuración antes de enviar a VeriFactu'), t('Cerrar'), { duration: 5000 });
            return;
        }
        this.isSendingToVerifactu = true;
        const formValue = this.invoiceForm.value;
        const invoice = {
            ...formValue,
            fechaEmision: new Date(formValue.fechaEmision),
            fechaVencimiento: new Date(formValue.fechaVencimiento),
            fechaPago: formValue.fechaPago ? new Date(formValue.fechaPago) : undefined,
            items: this.items,
            pagos: this.createPaymentsFromForm(formValue)
        };
        // Prepare AEAT-compliant request
        const aeatRequest = {
            serie: invoice.numeroFactura.split('-')[0] || 'A',
            numero: invoice.numeroFactura.split('-')[1] || invoice.numeroFactura,
            fecha_expedicion: invoice.fechaEmision.toISOString().split('T')[0],
            fecha_operacion: invoice.fechaEmision.toISOString().split('T')[0],
            emisor: {
                nif: settings.taxId,
                nombre: settings.workshopName || 'Taller',
                nombre_comercial: settings.workshopName || 'Taller'
            },
            receptor: {
                nif: invoice.clienteNif || this.getCustomerNIF(invoice.clienteId),
                nombre: invoice.clienteNombre,
                direccion: invoice.clienteDireccion || this.getCustomerAddress(invoice.clienteId),
                provincia: invoice.clienteCiudad || this.getCustomerProvince(invoice.clienteId),
                pais: 'ES',
                codigo_postal: invoice.clienteCodigoPostal || this.getCustomerPostalCode(invoice.clienteId)
            },
            lineas: invoice.items.map(item => ({
                concepto: item.descripcion,
                cantidad: item.cantidad,
                precio: item.precioUnitario,
                tipo_iva: this.getIVAType(item.tipoIVA),
                descuento: item.descuento || 0
            })),
            tipo_factura: 'F1',
            clave_regimen_iva: 'S1',
            importe_total: invoice.total,
            fecha_vencimiento: invoice.fechaVencimiento.toISOString().split('T')[0],
            descripcion: invoice.notas || 'Servicios de taller'
        };
        this.verifactuService.createInvoice(aeatRequest).subscribe({
            next: (response) => {
                this.isSendingToVerifactu = false;
                if (response.status === 'success' || response.id) {
                    this.snackBar.open(t('Factura enviada a AEAT exitosamente. ID: ') + (response.id || 'N/A'), t('Cerrar'), { duration: 5000 });
                    // Generate QR code
                    if (response.qr_code) {
                        this.qrCode = response.qr_code;
                        this.generateQRCodeImage(response.qr_code).then(qrImage => {
                            this.qrCodeImage = qrImage;
                            this.cdr.detectChanges();
                        });
                    }
                    console.log('AEAT VeriFactu response:', response);
                    this.cdr.detectChanges();
                }
                else {
                    this.snackBar.open(t('Factura rechazada: ') + (response.mensaje || 'Error desconocido'), t('Cerrar'), { duration: 5000 });
                }
            },
            error: (error) => {
                this.isSendingToVerifactu = false;
                console.error('Error sending to AEAT VeriFactu:', error);
                this.snackBar.open(t('Error al enviar factura a AEAT VeriFactu'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    checkCertificateStatus() {
        setTimeout(() => {
            this.certificateInfo = this.verifactuService.getCertificateInfo();
            this.isSandboxMode = this.verifactuService.isSandboxMode();
            this.cdr.detectChanges();
        });
    }
    isCertificateLoadedInSession() {
        return this.verifactuService.isSessionLoaded();
    }
    clearCertificate() {
        this.verifactuService.clearCertificate();
        this.certificateInfo = null;
        this.snackBar.open(t('Certificado eliminado de la sesión'), t('Cerrar'), { duration: 3000 });
        this.cdr.detectChanges();
    }
    async generateQRCodeImage(data) {
        try {
            // Decode the base64 data
            const qrData = atob(data);
            // Generate QR code as data URL
            const qrCodeDataUrl = await QRCode.toDataURL(qrData, {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
            return this.sanitizer.bypassSecurityTrustResourceUrl(qrCodeDataUrl);
        }
        catch (error) {
            console.error('Error generating QR code:', error);
            // Fallback to external API if local generation fails
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(data)}`;
            return this.sanitizer.bypassSecurityTrustResourceUrl(qrUrl);
        }
    }
    async onCertificateUpload(event) {
        const file = event.target.files[0];
        if (!file)
            return;
        const password = prompt(t('Introduce la contraseña del certificado:'));
        if (!password)
            return;
        try {
            const info = await this.verifactuService.loadCertificate(file, password);
            this.certificateInfo = info;
            this.snackBar.open(t('Certificado cargado exitosamente'), t('Cerrar'), { duration: 3000 });
            this.cdr.detectChanges();
        }
        catch (error) {
            console.error('Error loading certificate:', error);
            this.snackBar.open(t('Error al cargar certificado: ') + (error instanceof Error ? error.message : 'Unknown error'), t('Cerrar'), { duration: 5000 });
        }
    }
    createPaymentsFromForm(formValue) {
        // If invoice is paid, create a payment record
        if (formValue.estado === 'Pagada' && formValue.total > 0) {
            const paymentMethod = formValue.metodoPago || 'Efectivo';
            const validMethods = ['Efectivo', 'Tarjeta', 'Transferencia', 'Cheque'];
            const metodo = validMethods.includes(paymentMethod) ? paymentMethod : 'Efectivo';
            return [{
                    id: 1,
                    monto: formValue.total,
                    metodo: metodo,
                    fecha: formValue.fechaPago ? new Date(formValue.fechaPago) : new Date(),
                    referencia: `Pago factura ${formValue.numeroFactura}`,
                    notas: 'Pago automático al marcar como pagada'
                }];
        }
        return [];
    }
    getCustomerNIF(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        return customer?.nif || customer?.documento || '00000000X';
    }
    getCustomerAddress(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        return customer?.direccion || '';
    }
    getCustomerProvince(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        return customer?.ciudad || '';
    }
    getCustomerPostalCode(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        return customer?.codigoPostal || '';
    }
    getIVAType(tipoIVA) {
        const ivaMap = {
            '4': '4',
            '10': '10',
            '21': '21'
        };
        return ivaMap[tipoIVA || '21'] || '21';
    }
    cancel() {
        this.router.navigate(['/facturacion']);
    }
    getErrorMessage(field) {
        const control = this.invoiceForm.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('min')) {
            return t('Valor mínimo es 0');
        }
        return '';
    }
    addItem() {
        const dialogRef = this.dialog.open(InvoiceItemDialogComponent, {
            width: '560px',
            maxWidth: '95vw'
        });
        dialogRef.afterClosed().subscribe((item) => {
            if (item) {
                const newItem = {
                    ...item,
                    id: this.items.length > 0 ? Math.max(...this.items.map(i => i.id || 0)) + 1 : 1,
                    subtotal: item.cantidad * item.precioUnitario
                };
                // Create new array reference to trigger change detection
                this.items = [...this.items, newItem];
                this.recalculateTotals();
                this.snackBar.open(t('Posición agregada'), t('Cerrar'), { duration: 2000 });
                this.cdr.detectChanges();
            }
        });
    }
    removeItem(index) {
        // Create new array reference to trigger change detection
        this.items = this.items.filter((_, i) => i !== index);
        this.recalculateTotals();
        this.snackBar.open(t('Posición eliminada'), t('Cerrar'), { duration: 2000 });
        this.cdr.detectChanges();
    }
    recalculateTotals() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.subtotal || 0), 0);
        const taxRate = this.settingsService.value.taxRate;
        const impuestos = Math.round(subtotal * taxRate) / 100;
        const descuento = Number(this.invoiceForm.get('descuento')?.value) || 0;
        const total = subtotal + impuestos - descuento;
        this.invoiceForm.patchValue({
            subtotal: Math.round(subtotal * 100) / 100,
            impuestos: Math.round(impuestos * 100) / 100,
            total: Math.round(total * 100) / 100
        }, { emitEvent: false });
    }
    static ɵfac = function InvoiceFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InvoiceFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.StorageService), i0.ɵɵdirectiveInject(i3.MatDialog), i0.ɵɵdirectiveInject(i4.SettingsService), i0.ɵɵdirectiveInject(i5.Router), i0.ɵɵdirectiveInject(i5.ActivatedRoute), i0.ɵɵdirectiveInject(i6.BillingService), i0.ɵɵdirectiveInject(i7.VerifactuService), i0.ɵɵdirectiveInject(i8.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(i9.DomSanitizer)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InvoiceFormComponent, selectors: [["app-invoice-form"]], decls: 266, vars: 180, consts: [["fechaEmisionPicker", ""], ["fechaVencimientoPicker", ""], ["fechaPagoPicker", ""], ["certInput", ""], [1, "invoice-form-container"], [1, "header-section"], ["mat-button", "", "type", "button", 3, "click"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "numeroFactura", "required", ""], ["matInput", "", "formControlName", "fechaEmision", "required", "", 3, "matDatepicker"], ["matSuffix", "", 3, "for"], ["matInput", "", "formControlName", "fechaVencimiento", "required", "", 3, "matDatepicker"], ["matInput", "", "formControlName", "fechaPago", 3, "matDatepicker"], ["type", "button", "mat-stroked-button", "", "color", "primary", 1, "h2-action", 3, "click"], ["appearance", "outline", 4, "ngIf"], ["matInput", "", "formControlName", "clienteNombre", "required", ""], ["matInput", "", "formControlName", "clienteNif"], ["matInput", "", "formControlName", "clienteTelefono"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "clienteDireccion"], ["matInput", "", "formControlName", "clienteCiudad"], ["matInput", "", "formControlName", "clienteCodigoPostal"], ["matInput", "", "formControlName", "clienteEmail", "type", "email"], ["matInput", "", "formControlName", "ordenReparacionId", "type", "number"], ["matInput", "", "formControlName", "numeroOrden"], ["formControlName", "estado"], ["value", "Borrador"], ["value", "Enviada"], ["value", "Pagada"], ["value", "Vencida"], ["value", "Cancelada"], ["formControlName", "metodoPago"], ["value", ""], ["value", "Efectivo"], ["value", "Tarjeta"], ["value", "Transferencia"], ["value", "Cheque"], ["matInput", "", "formControlName", "subtotal", "type", "number", "min", "0", "required", ""], ["matPrefix", ""], ["matInput", "", "formControlName", "impuestos", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "descuento", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "total", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "notas", "rows", "3"], [1, "verifactu-section"], [1, "mode-indicator"], [1, "certificate-status"], [1, "cert-info"], [4, "ngIf"], ["type", "file", "accept", ".p12,.pfx", 2, "display", "none", 3, "change"], ["mat-stroked-button", "", "color", "primary", "type", "button", 3, "click"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click", 4, "ngIf"], ["class", "qr-code-section", 4, "ngIf"], [1, "items-section"], ["mat-raised-button", "", "color", "primary", "type", "button", 3, "click"], ["class", "items-list", 4, "ngIf"], ["class", "no-items", 4, "ngIf"], ["align", "end"], ["mat-stroked-button", "", "color", "accent", "type", "button", 3, "click", "disabled"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["formControlName", "clienteId"], [3, "value"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "session-badge", 4, "ngIf"], [1, "session-badge"], ["mat-stroked-button", "", "color", "warn", "type", "button", 3, "click"], [1, "qr-code-section"], ["alt", "QR Code", 1, "qr-code", 3, "src"], [1, "qr-info"], [1, "items-list"], ["class", "item-card", 4, "ngFor", "ngForOf"], [1, "item-card"], [1, "item-info"], [1, "item-details"], [1, "item-subtotal"], ["mat-icon-button", "", "color", "warn", "type", "button", 3, "click"], [1, "no-items"]], template: function InvoiceFormComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 4)(1, "div", 5)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 6);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_5_listener() { return ctx.cancel(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "arrow_back");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "mat-card", 7)(11, "form", 8);
            i0.ɵɵlistener("ngSubmit", function InvoiceFormComponent_Template_form_ngSubmit_11_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(12, "mat-card-content")(13, "h2");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 9)(17, "mat-form-field", 10)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(21, "input", 11);
            i0.ɵɵelementStart(22, "mat-error");
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "mat-form-field", 10)(25, "mat-label");
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(28, "input", 12)(29, "mat-datepicker-toggle", 13)(30, "mat-datepicker", null, 0);
            i0.ɵɵelementStart(32, "mat-error");
            i0.ɵɵtext(33);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(34, "div", 9)(35, "mat-form-field", 10)(36, "mat-label");
            i0.ɵɵtext(37);
            i0.ɵɵpipe(38, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(39, "input", 14)(40, "mat-datepicker-toggle", 13)(41, "mat-datepicker", null, 1);
            i0.ɵɵelementStart(43, "mat-error");
            i0.ɵɵtext(44);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "mat-form-field", 10)(46, "mat-label");
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(49, "input", 15)(50, "mat-datepicker-toggle", 13)(51, "mat-datepicker", null, 2);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(53, "h2");
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "t");
            i0.ɵɵelementStart(56, "button", 16);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_56_listener() { return ctx.addCustomer(); });
            i0.ɵɵelementStart(57, "mat-icon");
            i0.ɵɵtext(58, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(59);
            i0.ɵɵpipe(60, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(61, "div", 9);
            i0.ɵɵtemplate(62, InvoiceFormComponent_mat_form_field_62_Template, 11, 8, "mat-form-field", 17);
            i0.ɵɵelementStart(63, "mat-form-field", 10)(64, "mat-label");
            i0.ɵɵtext(65);
            i0.ɵɵpipe(66, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(67, "input", 18);
            i0.ɵɵelementStart(68, "mat-error");
            i0.ɵɵtext(69);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(70, "h2");
            i0.ɵɵtext(71);
            i0.ɵɵpipe(72, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "div", 9)(74, "mat-form-field", 10)(75, "mat-label");
            i0.ɵɵtext(76);
            i0.ɵɵpipe(77, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(78, "input", 19);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(79, "mat-form-field", 10)(80, "mat-label");
            i0.ɵɵtext(81);
            i0.ɵɵpipe(82, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(83, "input", 20);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(84, "div", 9)(85, "mat-form-field", 21)(86, "mat-label");
            i0.ɵɵtext(87);
            i0.ɵɵpipe(88, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(89, "input", 22);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(90, "div", 9)(91, "mat-form-field", 10)(92, "mat-label");
            i0.ɵɵtext(93);
            i0.ɵɵpipe(94, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(95, "input", 23);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(96, "mat-form-field", 10)(97, "mat-label");
            i0.ɵɵtext(98);
            i0.ɵɵpipe(99, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(100, "input", 24);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(101, "mat-form-field", 10)(102, "mat-label");
            i0.ɵɵtext(103);
            i0.ɵɵpipe(104, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(105, "input", 25);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(106, "div", 9)(107, "mat-form-field", 10)(108, "mat-label");
            i0.ɵɵtext(109);
            i0.ɵɵpipe(110, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(111, "input", 26);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(112, "mat-form-field", 10)(113, "mat-label");
            i0.ɵɵtext(114);
            i0.ɵɵpipe(115, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(116, "input", 27);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(117, "h2");
            i0.ɵɵtext(118);
            i0.ɵɵpipe(119, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "div", 9)(121, "mat-form-field", 10)(122, "mat-label");
            i0.ɵɵtext(123);
            i0.ɵɵpipe(124, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(125, "mat-select", 28)(126, "mat-option", 29);
            i0.ɵɵtext(127);
            i0.ɵɵpipe(128, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(129, "mat-option", 30);
            i0.ɵɵtext(130);
            i0.ɵɵpipe(131, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(132, "mat-option", 31);
            i0.ɵɵtext(133);
            i0.ɵɵpipe(134, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(135, "mat-option", 32);
            i0.ɵɵtext(136);
            i0.ɵɵpipe(137, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(138, "mat-option", 33);
            i0.ɵɵtext(139);
            i0.ɵɵpipe(140, "t");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(141, "mat-form-field", 10)(142, "mat-label");
            i0.ɵɵtext(143);
            i0.ɵɵpipe(144, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(145, "mat-select", 34)(146, "mat-option", 35);
            i0.ɵɵtext(147);
            i0.ɵɵpipe(148, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(149, "mat-option", 36);
            i0.ɵɵtext(150);
            i0.ɵɵpipe(151, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(152, "mat-option", 37);
            i0.ɵɵtext(153);
            i0.ɵɵpipe(154, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(155, "mat-option", 38);
            i0.ɵɵtext(156);
            i0.ɵɵpipe(157, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(158, "mat-option", 39);
            i0.ɵɵtext(159);
            i0.ɵɵpipe(160, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(161, "h2");
            i0.ɵɵtext(162);
            i0.ɵɵpipe(163, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(164, "div", 9)(165, "mat-form-field", 10)(166, "mat-label");
            i0.ɵɵtext(167);
            i0.ɵɵpipe(168, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(169, "input", 40);
            i0.ɵɵelementStart(170, "span", 41);
            i0.ɵɵtext(171, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(172, "mat-error");
            i0.ɵɵtext(173);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(174, "mat-form-field", 10)(175, "mat-label");
            i0.ɵɵtext(176);
            i0.ɵɵpipe(177, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(178, "input", 42);
            i0.ɵɵelementStart(179, "span", 41);
            i0.ɵɵtext(180, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(181, "mat-error");
            i0.ɵɵtext(182);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(183, "mat-form-field", 10)(184, "mat-label");
            i0.ɵɵtext(185);
            i0.ɵɵpipe(186, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(187, "input", 43);
            i0.ɵɵelementStart(188, "span", 41);
            i0.ɵɵtext(189, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(190, "mat-error");
            i0.ɵɵtext(191);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(192, "mat-form-field", 10)(193, "mat-label");
            i0.ɵɵtext(194);
            i0.ɵɵpipe(195, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(196, "input", 44);
            i0.ɵɵelementStart(197, "span", 41);
            i0.ɵɵtext(198, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(199, "mat-error");
            i0.ɵɵtext(200);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(201, "mat-form-field", 21)(202, "mat-label");
            i0.ɵɵtext(203);
            i0.ɵɵpipe(204, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(205, "textarea", 45);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(206, "h2");
            i0.ɵɵtext(207);
            i0.ɵɵpipe(208, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(209, "div", 46)(210, "div", 47)(211, "mat-icon");
            i0.ɵɵtext(212);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(213, "span");
            i0.ɵɵtext(214);
            i0.ɵɵpipe(215, "t");
            i0.ɵɵpipe(216, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(217, "div", 48)(218, "mat-icon");
            i0.ɵɵtext(219);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(220, "div", 49)(221, "strong");
            i0.ɵɵtext(222);
            i0.ɵɵpipe(223, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(224, InvoiceFormComponent_p_224_Template, 7, 9, "p", 50)(225, InvoiceFormComponent_p_225_Template, 3, 3, "p", 50);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(226, "input", 51, 3);
            i0.ɵɵlistener("change", function InvoiceFormComponent_Template_input_change_226_listener($event) { return ctx.onCertificateUpload($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(228, "button", 52);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_228_listener() { i0.ɵɵrestoreView(_r1); const certInput_r4 = i0.ɵɵreference(227); return i0.ɵɵresetView(certInput_r4.click()); });
            i0.ɵɵelementStart(229, "mat-icon");
            i0.ɵɵtext(230, "upload");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(231);
            i0.ɵɵpipe(232, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(233, InvoiceFormComponent_button_233_Template, 5, 3, "button", 53);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(234, InvoiceFormComponent_div_234_Template, 8, 7, "div", 54);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(235, "h2");
            i0.ɵɵtext(236);
            i0.ɵɵpipe(237, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(238, "div", 55)(239, "button", 56);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_239_listener() { return ctx.addItem(); });
            i0.ɵɵelementStart(240, "mat-icon");
            i0.ɵɵtext(241, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(242);
            i0.ɵɵpipe(243, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(244, InvoiceFormComponent_div_244_Template, 2, 1, "div", 57)(245, InvoiceFormComponent_div_245_Template, 6, 3, "div", 58);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(246, "mat-card-actions", 59)(247, "button", 6);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_247_listener() { return ctx.cancel(); });
            i0.ɵɵtext(248);
            i0.ɵɵpipe(249, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(250, "button", 52);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_250_listener() { return ctx.printInvoice(); });
            i0.ɵɵelementStart(251, "mat-icon");
            i0.ɵɵtext(252, "print");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(253);
            i0.ɵɵpipe(254, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(255, "button", 60);
            i0.ɵɵlistener("click", function InvoiceFormComponent_Template_button_click_255_listener() { return ctx.sendToVerifactu(); });
            i0.ɵɵelementStart(256, "mat-icon");
            i0.ɵɵtext(257, "receipt_long");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(258);
            i0.ɵɵpipe(259, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(260, "button", 61)(261, "mat-icon");
            i0.ɵɵtext(262, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(263);
            i0.ɵɵpipe(264, "t");
            i0.ɵɵpipe(265, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            const fechaEmisionPicker_r9 = i0.ɵɵreference(31);
            const fechaVencimientoPicker_r10 = i0.ɵɵreference(42);
            const fechaPagoPicker_r11 = i0.ɵɵreference(52);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 80, ctx.pageTitle));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 82, "Volver"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.invoiceForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 84, "Informaci\u00F3n de la Factura"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 86, "N\u00FAmero de Factura"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("numeroFactura"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 88, "Fecha de Emisi\u00F3n"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaEmisionPicker_r9);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaEmisionPicker_r9);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("fechaEmision"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(38, 90, "Fecha de Vencimiento"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaVencimientoPicker_r10);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaVencimientoPicker_r10);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("fechaVencimiento"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 92, "Fecha de Pago"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matDatepicker", fechaPagoPicker_r11);
            i0.ɵɵadvance();
            i0.ɵɵproperty("for", fechaPagoPicker_r11);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(55, 94, "Cliente y Orden"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(60, 96, "Nuevo cliente"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.customers.length);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(66, 98, "Nombre Cliente"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("clienteNombre"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(72, 100, "Datos de Facturaci\u00F3n"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(77, 102, "NIF / DNI"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(82, 104, "Tel\u00E9fono"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(88, 106, "Direcci\u00F3n"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(94, 108, "Ciudad"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(99, 110, "C\u00F3digo Postal"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(104, 112, "Email"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(110, 114, "ID Orden de Reparaci\u00F3n"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(115, 116, "N\u00FAmero de Orden"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(119, 118, "Estado y M\u00E9todo de Pago"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(124, 120, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(128, 122, "Borrador"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(131, 124, "Enviada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(134, 126, "Pagada"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(137, 128, "Vencida"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(140, 130, "Cancelada"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(144, 132, "M\u00E9todo de Pago"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(148, 134, "Seleccionar"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(151, 136, "Efectivo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(154, 138, "Tarjeta"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(157, 140, "Transferencia"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(160, 142, "Cheque"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(163, 144, "Montos"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(168, 146, "Subtotal"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("subtotal"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(177, 148, "Impuestos"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("impuestos"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(186, 150, "Descuento"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("descuento"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(195, 152, "Total"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("total"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(204, 154, "Notas"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(208, 156, "VeriFactu / AEAT"));
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("sandbox", ctx.isSandboxMode)("production", !ctx.isSandboxMode);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.isSandboxMode ? "science" : "verified");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.isSandboxMode ? i0.ɵɵpipeBind1(215, 158, "Modo Sandbox (Pruebas)") : i0.ɵɵpipeBind1(216, 160, "Modo Producci\u00F3n (AEAT)"));
            i0.ɵɵadvance(4);
            i0.ɵɵclassProp("loaded", ctx.certificateInfo);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.certificateInfo ? "verified_user" : "security");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(223, 162, "Certificado Digital"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.certificateInfo);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.certificateInfo);
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(232, 164, "Cargar Certificado"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.certificateInfo);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.qrCodeImage);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(237, 166, "Posiciones"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(243, 168, "Agregar Posici\u00F3n"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.items.length > 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.items.length === 0);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(249, 170, "Cancelar"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(254, 172, "Guardar e Imprimir"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.isSendingToVerifactu);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(259, 174, "Enviar a AEAT"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.invoiceForm.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode ? i0.ɵɵpipeBind1(264, 176, "Actualizar") : i0.ɵɵpipeBind1(265, 178, "Guardar"), " ");
        } }, dependencies: [CommonModule, i10.NgForOf, i10.NgIf, MatCardModule, i11.MatCard, i11.MatCardActions, i11.MatCardContent, MatIconModule, i12.MatIcon, MatFormFieldModule, i13.MatFormField, i13.MatLabel, i13.MatError, i13.MatPrefix, i13.MatSuffix, MatInputModule, i13.MatInput, MatSelectModule, i14.MatSelect, i14.MatOption, MatDatepickerModule, i15.MatDatepicker, i15.MatDatepickerInput, i15.MatDatepickerToggle, MatNativeDateModule,
            MatButtonModule, i16.MatButton, i16.MatIconButton, MatCheckboxModule,
            ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, i10.DatePipe, TranslatePipe,
            MoneyPipe], styles: [".items-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n}\r\n\r\n.items-list[_ngcontent-%COMP%] {\r\n  margin-top: 15px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n}\r\n\r\n.item-card[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 15px;\r\n}\r\n\r\n.item-info[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.item-details[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 15px;\r\n  margin-top: 5px;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.item-subtotal[_ngcontent-%COMP%] {\r\n  font-weight: 500;\r\n  color: var(--hm-text);\r\n}\r\n\r\n.no-items[_ngcontent-%COMP%] {\r\n  margin-top: 15px;\r\n  text-align: center;\r\n  color: var(--hm-text-2);\r\n  padding: 20px;\r\n}\r\n\r\n.no-items[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 48px;\r\n  height: 48px;\r\n  width: 48px;\r\n}\r\n\r\n.verifactu-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n  padding: 20px;\r\n  background: var(--hm-surface);\r\n  border: 1px solid var(--hm-border);\r\n  border-radius: var(--hm-radius);\r\n}\r\n\r\n.certificate-status[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n  padding: 15px;\r\n  background: var(--hm-primary-soft);\r\n  border-radius: var(--hm-radius-sm);\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.certificate-status[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 32px;\r\n  height: 32px;\r\n  width: 32px;\r\n  color: var(--hm-text-3);\r\n}\r\n\r\n.certificate-status[_ngcontent-%COMP%]   mat-icon.loaded[_ngcontent-%COMP%] {\r\n  color: var(--hm-success);\r\n}\r\n\r\n.cert-info[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n}\r\n\r\n.cert-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\r\n  display: block;\r\n  margin-bottom: 5px;\r\n  color: var(--hm-text);\r\n}\r\n\r\n.cert-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.qr-code-section[_ngcontent-%COMP%] {\r\n  text-align: center;\r\n  padding: 20px;\r\n  background: var(--hm-surface);\r\n  border: 1px solid var(--hm-border);\r\n  border-radius: var(--hm-radius);\r\n}\r\n\r\n.qr-code[_ngcontent-%COMP%] {\r\n  max-width: 200px;\r\n  height: auto;\r\n  margin: 15px 0;\r\n}\r\n\r\n.qr-info[_ngcontent-%COMP%] {\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n  margin: 0;\r\n}\r\n\r\n.mode-indicator[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 12px 15px;\r\n  border-radius: var(--hm-radius-sm);\r\n  margin-bottom: 15px;\r\n  font-weight: 500;\r\n}\r\n\r\n.mode-indicator[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  font-size: 24px;\r\n  height: 24px;\r\n  width: 24px;\r\n}\r\n\r\n.mode-indicator.sandbox[_ngcontent-%COMP%] {\r\n  background: var(--hm-warning);\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.sandbox[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.production[_ngcontent-%COMP%] {\r\n  background: var(--hm-success);\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.production[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  color: white;\r\n}\r\n\r\n.session-badge[_ngcontent-%COMP%] {\r\n  display: inline-block;\r\n  background: var(--hm-success);\r\n  color: white;\r\n  padding: 2px 8px;\r\n  border-radius: 12px;\r\n  font-size: 0.8em;\r\n  margin-left: 8px;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InvoiceFormComponent, [{
        type: Component,
        args: [{ selector: 'app-invoice-form', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatDatepickerModule,
                    MatNativeDateModule,
                    MatButtonModule,
                    MatCheckboxModule,
                    TranslatePipe,
                    MoneyPipe,
                    ReactiveFormsModule], template: "<div class=\"invoice-form-container\">\n  <div class=\"header-section\">\n    <h1>{{ pageTitle | t }}</h1>\n    <button mat-button type=\"button\" (click)=\"cancel()\">\n      <mat-icon>arrow_back</mat-icon>\n      {{ 'Volver' | t }}\n    </button>\n  </div>\n\n  <mat-card class=\"form-card\">\n    <form [formGroup]=\"invoiceForm\" (ngSubmit)=\"onSubmit()\">\n      <mat-card-content>\n        <h2>{{ 'Informaci\u00F3n de la Factura' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'N\u00FAmero de Factura' | t }}</mat-label>\n            <input matInput formControlName=\"numeroFactura\" required>\n            <mat-error>{{ getErrorMessage('numeroFactura') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha de Emisi\u00F3n' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaEmisionPicker\" formControlName=\"fechaEmision\" required>\n            <mat-datepicker-toggle matSuffix [for]=\"fechaEmisionPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaEmisionPicker></mat-datepicker>\n            <mat-error>{{ getErrorMessage('fechaEmision') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha de Vencimiento' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaVencimientoPicker\" formControlName=\"fechaVencimiento\" required>\n            <mat-datepicker-toggle matSuffix [for]=\"fechaVencimientoPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaVencimientoPicker></mat-datepicker>\n            <mat-error>{{ getErrorMessage('fechaVencimiento') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Fecha de Pago' | t }}</mat-label>\n            <input matInput [matDatepicker]=\"fechaPagoPicker\" formControlName=\"fechaPago\">\n            <mat-datepicker-toggle matSuffix [for]=\"fechaPagoPicker\"></mat-datepicker-toggle>\n            <mat-datepicker #fechaPagoPicker></mat-datepicker>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Cliente y Orden' | t }}<button type=\"button\" mat-stroked-button color=\"primary\" class=\"h2-action\" (click)=\"addCustomer()\"><mat-icon>person_add</mat-icon> {{ 'Nuevo cliente' | t }}</button></h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" *ngIf=\"customers.length\">\n            <mat-label>{{ 'Cliente' | t }}</mat-label>\n            <mat-select formControlName=\"clienteId\">\n              <mat-option [value]=\"null\">{{ '\u2014 Sin cliente registrado \u2014' | t }}</mat-option>\n              <mat-option *ngFor=\"let c of customers\" [value]=\"c.id\">{{ c.nombre }} {{ c.apellido }} \u00B7 {{ c.telefono }}</mat-option>\n            </mat-select>\n            <mat-icon matPrefix>person</mat-icon>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Nombre Cliente' | t }}</mat-label>\n            <input matInput formControlName=\"clienteNombre\" required>\n            <mat-error>{{ getErrorMessage('clienteNombre') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Datos de Facturaci\u00F3n' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'NIF / DNI' | t }}</mat-label>\n            <input matInput formControlName=\"clienteNif\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Tel\u00E9fono' | t }}</mat-label>\n            <input matInput formControlName=\"clienteTelefono\">\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>{{ 'Direcci\u00F3n' | t }}</mat-label>\n            <input matInput formControlName=\"clienteDireccion\">\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Ciudad' | t }}</mat-label>\n            <input matInput formControlName=\"clienteCiudad\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'C\u00F3digo Postal' | t }}</mat-label>\n            <input matInput formControlName=\"clienteCodigoPostal\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Email' | t }}</mat-label>\n            <input matInput formControlName=\"clienteEmail\" type=\"email\">\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Orden de Reparaci\u00F3n' | t }}</mat-label>\n            <input matInput formControlName=\"ordenReparacionId\" type=\"number\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'N\u00FAmero de Orden' | t }}</mat-label>\n            <input matInput formControlName=\"numeroOrden\">\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Estado y M\u00E9todo de Pago' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Estado' | t }}</mat-label>\n            <mat-select formControlName=\"estado\">\n              <mat-option value=\"Borrador\">{{ 'Borrador' | t }}</mat-option>\n              <mat-option value=\"Enviada\">{{ 'Enviada' | t }}</mat-option>\n              <mat-option value=\"Pagada\">{{ 'Pagada' | t }}</mat-option>\n              <mat-option value=\"Vencida\">{{ 'Vencida' | t }}</mat-option>\n              <mat-option value=\"Cancelada\">{{ 'Cancelada' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'M\u00E9todo de Pago' | t }}</mat-label>\n            <mat-select formControlName=\"metodoPago\">\n              <mat-option value=\"\">{{ 'Seleccionar' | t }}</mat-option>\n              <mat-option value=\"Efectivo\">{{ 'Efectivo' | t }}</mat-option>\n              <mat-option value=\"Tarjeta\">{{ 'Tarjeta' | t }}</mat-option>\n              <mat-option value=\"Transferencia\">{{ 'Transferencia' | t }}</mat-option>\n              <mat-option value=\"Cheque\">{{ 'Cheque' | t }}</mat-option>\n            </mat-select>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Montos' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Subtotal' | t }}</mat-label>\n            <input matInput formControlName=\"subtotal\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('subtotal') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Impuestos' | t }}</mat-label>\n            <input matInput formControlName=\"impuestos\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('impuestos') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Descuento' | t }}</mat-label>\n            <input matInput formControlName=\"descuento\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('descuento') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Total' | t }}</mat-label>\n            <input matInput formControlName=\"total\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('total') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Notas' | t }}</mat-label>\n          <textarea matInput formControlName=\"notas\" rows=\"3\"></textarea>\n        </mat-form-field>\n\n        <h2>{{ 'VeriFactu / AEAT' | t }}</h2>\n        <div class=\"verifactu-section\">\n          <div class=\"mode-indicator\" [class.sandbox]=\"isSandboxMode\" [class.production]=\"!isSandboxMode\">\n            <mat-icon>{{ isSandboxMode ? 'science' : 'verified' }}</mat-icon>\n            <span>{{ isSandboxMode ? ('Modo Sandbox (Pruebas)' | t) : ('Modo Producci\u00F3n (AEAT)' | t) }}</span>\n          </div>\n          \n          <div class=\"certificate-status\">\n            <mat-icon [class.loaded]=\"certificateInfo\">{{ certificateInfo ? 'verified_user' : 'security' }}</mat-icon>\n            <div class=\"cert-info\">\n              <strong>{{ 'Certificado Digital' | t }}</strong>\n              <p *ngIf=\"certificateInfo\">\n                {{ certificateInfo.subject }}<br>\n                {{ 'V\u00E1lido hasta:' | t }} {{ certificateInfo.validTo | date:'dd/MM/yyyy' }}\n                <span *ngIf=\"isCertificateLoadedInSession()\" class=\"session-badge\">{{ 'Sesi\u00F3n activa' | t }}</span>\n              </p>\n              <p *ngIf=\"!certificateInfo\">{{ 'No cargado' | t }}</p>\n            </div>\n            <input type=\"file\" #certInput accept=\".p12,.pfx\" style=\"display: none\" (change)=\"onCertificateUpload($event)\">\n            <button mat-stroked-button color=\"primary\" type=\"button\" (click)=\"certInput.click()\">\n              <mat-icon>upload</mat-icon>\n              {{ 'Cargar Certificado' | t }}\n            </button>\n            <button mat-stroked-button color=\"warn\" type=\"button\" *ngIf=\"certificateInfo\" (click)=\"clearCertificate()\">\n              <mat-icon>delete</mat-icon>\n              {{ 'Quitar' | t }}\n            </button>\n          </div>\n          \n          <div class=\"qr-code-section\" *ngIf=\"qrCodeImage\">\n            <h3>{{ 'C\u00F3digo QR VeriFactu' | t }}</h3>\n            <img [src]=\"qrCodeImage\" alt=\"QR Code\" class=\"qr-code\">\n            <p class=\"qr-info\">{{ 'Escanea este c\u00F3digo para verificar la factura' | t }}</p>\n          </div>\n        </div>\n\n        <h2>{{ 'Posiciones' | t }}</h2>\n        <div class=\"items-section\">\n          <button mat-raised-button color=\"primary\" type=\"button\" (click)=\"addItem()\">\n            <mat-icon>add</mat-icon>\n            {{ 'Agregar Posici\u00F3n' | t }}\n          </button>\n          <div class=\"items-list\" *ngIf=\"items.length > 0\">\n            <mat-card class=\"item-card\" *ngFor=\"let item of items; let i = index\">\n              <div class=\"item-info\">\n                <strong>{{ item.descripcion }}</strong>\n                <div class=\"item-details\">\n                  <span>{{ 'Tipo:' | t }} {{ item.tipo | t }}</span>\n                  <span>{{ 'Cantidad:' | t }} {{ item.cantidad }}</span>\n                  <span>{{ 'Precio Unitario:' | t }} {{ item.precioUnitario | money }}</span>\n                  <span class=\"item-subtotal\">{{ 'Subtotal:' | t }} {{ item.subtotal | money }}</span>\n                </div>\n              </div>\n              <button mat-icon-button color=\"warn\" type=\"button\" (click)=\"removeItem(i)\">\n                <mat-icon>delete</mat-icon>\n              </button>\n            </mat-card>\n          </div>\n          <div class=\"no-items\" *ngIf=\"items.length === 0\">\n            <mat-icon>list</mat-icon>\n            <p>{{ 'No hay posiciones agregadas' | t }}</p>\n          </div>\n        </div>\n      </mat-card-content>\n\n      <mat-card-actions align=\"end\">\n        <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n        <button mat-stroked-button color=\"primary\" type=\"button\" (click)=\"printInvoice()\">\n          <mat-icon>print</mat-icon>\n          {{ 'Guardar e Imprimir' | t }}\n        </button>\n        <button mat-stroked-button color=\"accent\" type=\"button\" (click)=\"sendToVerifactu()\" [disabled]=\"isSendingToVerifactu\">\n          <mat-icon>receipt_long</mat-icon>\n          {{ 'Enviar a AEAT' | t }}\n        </button>\n        <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"invoiceForm.invalid\">\n          <mat-icon>save</mat-icon>\n          {{ isEditMode ? ('Actualizar' | t) : ('Guardar' | t) }}\n        </button>\n      </mat-card-actions>\n    </form>\n  </mat-card>\n</div>\n", styles: [".items-section {\r\n  margin-top: 20px;\r\n}\r\n\r\n.items-list {\r\n  margin-top: 15px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n}\r\n\r\n.item-card {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 15px;\r\n}\r\n\r\n.item-info {\r\n  flex: 1;\r\n}\r\n\r\n.item-details {\r\n  display: flex;\r\n  gap: 15px;\r\n  margin-top: 5px;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.item-subtotal {\r\n  font-weight: 500;\r\n  color: var(--hm-text);\r\n}\r\n\r\n.no-items {\r\n  margin-top: 15px;\r\n  text-align: center;\r\n  color: var(--hm-text-2);\r\n  padding: 20px;\r\n}\r\n\r\n.no-items mat-icon {\r\n  font-size: 48px;\r\n  height: 48px;\r\n  width: 48px;\r\n}\r\n\r\n.verifactu-section {\r\n  margin-top: 20px;\r\n  padding: 20px;\r\n  background: var(--hm-surface);\r\n  border: 1px solid var(--hm-border);\r\n  border-radius: var(--hm-radius);\r\n}\r\n\r\n.certificate-status {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n  padding: 15px;\r\n  background: var(--hm-primary-soft);\r\n  border-radius: var(--hm-radius-sm);\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.certificate-status mat-icon {\r\n  font-size: 32px;\r\n  height: 32px;\r\n  width: 32px;\r\n  color: var(--hm-text-3);\r\n}\r\n\r\n.certificate-status mat-icon.loaded {\r\n  color: var(--hm-success);\r\n}\r\n\r\n.cert-info {\r\n  flex: 1;\r\n}\r\n\r\n.cert-info strong {\r\n  display: block;\r\n  margin-bottom: 5px;\r\n  color: var(--hm-text);\r\n}\r\n\r\n.cert-info p {\r\n  margin: 0;\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n}\r\n\r\n.qr-code-section {\r\n  text-align: center;\r\n  padding: 20px;\r\n  background: var(--hm-surface);\r\n  border: 1px solid var(--hm-border);\r\n  border-radius: var(--hm-radius);\r\n}\r\n\r\n.qr-code {\r\n  max-width: 200px;\r\n  height: auto;\r\n  margin: 15px 0;\r\n}\r\n\r\n.qr-info {\r\n  font-size: 0.9em;\r\n  color: var(--hm-text-2);\r\n  margin: 0;\r\n}\r\n\r\n.mode-indicator {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 12px 15px;\r\n  border-radius: var(--hm-radius-sm);\r\n  margin-bottom: 15px;\r\n  font-weight: 500;\r\n}\r\n\r\n.mode-indicator mat-icon {\r\n  font-size: 24px;\r\n  height: 24px;\r\n  width: 24px;\r\n}\r\n\r\n.mode-indicator.sandbox {\r\n  background: var(--hm-warning);\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.sandbox mat-icon {\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.production {\r\n  background: var(--hm-success);\r\n  color: white;\r\n}\r\n\r\n.mode-indicator.production mat-icon {\r\n  color: white;\r\n}\r\n\r\n.session-badge {\r\n  display: inline-block;\r\n  background: var(--hm-success);\r\n  color: white;\r\n  padding: 2px 8px;\r\n  border-radius: 12px;\r\n  font-size: 0.8em;\r\n  margin-left: 8px;\r\n}\r\n"] }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.StorageService }, { type: i3.MatDialog }, { type: i4.SettingsService }, { type: i5.Router }, { type: i5.ActivatedRoute }, { type: i6.BillingService }, { type: i7.VerifactuService }, { type: i8.MatSnackBar }, { type: i0.ChangeDetectorRef }, { type: i9.DomSanitizer }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InvoiceFormComponent, { className: "InvoiceFormComponent", filePath: "app/features/facturacion/components/invoice-form/invoice-form.component.ts", lineNumber: 51 }); })();
//# sourceMappingURL=invoice-form.component.js.map