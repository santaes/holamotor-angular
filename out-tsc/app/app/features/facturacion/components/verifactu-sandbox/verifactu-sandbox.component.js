import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import * as i0 from "@angular/core";
import * as i1 from "../../../../core/services/verifactu.service";
import * as i2 from "../../../../core/services/settings.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/forms";
import * as i6 from "@angular/material/card";
import * as i7 from "@angular/material/button";
import * as i8 from "@angular/material/icon";
import * as i9 from "@angular/material/input";
import * as i10 from "@angular/material/progress-spinner";
function VerifactuSandboxComponent_mat_card_64_div_8_div_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 29)(1, "pre");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const result_r1 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatDetails(result_r1.details));
} }
function VerifactuSandboxComponent_mat_card_64_div_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23)(1, "div", 24)(2, "mat-icon");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span", 25);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span", 26);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 27);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, VerifactuSandboxComponent_mat_card_64_div_8_div_10_Template, 3, 1, "div", 28);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const result_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassMap("status-" + result_r1.status);
    i0.ɵɵadvance(2);
    i0.ɵɵclassMap("status-icon-" + result_r1.status);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.getStatusIcon(result_r1.status), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(result_r1.testName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.getStatusText(result_r1.status));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(result_r1.message);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", result_r1.details);
} }
function VerifactuSandboxComponent_mat_card_64_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-card", 20)(1, "mat-card-header")(2, "mat-card-title");
    i0.ɵɵtext(3, "Test Results");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "mat-card-subtitle");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "mat-card-content")(7, "div", 21);
    i0.ɵɵtemplate(8, VerifactuSandboxComponent_mat_card_64_div_8_Template, 11, 9, "div", 22);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate3(" ", ctx_r1.passedTests, " passed, ", ctx_r1.failedTests, " failed, ", ctx_r1.pendingTests, " pending ");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.testResults);
} }
function VerifactuSandboxComponent_div_65_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 30);
    i0.ɵɵelement(1, "mat-spinner", 31);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3, "Running tests...");
    i0.ɵɵelementEnd()();
} }
export class VerifactuSandboxComponent {
    verifactuService;
    settingsService;
    snackBar;
    // Test configuration
    testNif = 'B12345678';
    testSerie = 'FAC';
    testNumero = '001';
    customerNif = 'A87654321';
    customerName = 'Test Customer S.A.';
    baseAmount = 1000;
    ivaRate = 21;
    // Test state
    isRunning = false;
    testResults = [];
    constructor(verifactuService, settingsService, snackBar) {
        this.verifactuService = verifactuService;
        this.settingsService = settingsService;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        // Set test settings
        this.settingsService.save({
            taxId: this.testNif,
            workshopName: 'Test Workshop S.L.',
            address: 'Test Street 123, Madrid',
            phone: '+34 123 456 789',
            email: 'test@workshop.com',
            verifactuSandbox: true
        });
    }
    get passedTests() {
        return this.testResults.filter(r => r.status === 'pass').length;
    }
    get failedTests() {
        return this.testResults.filter(r => r.status === 'fail').length;
    }
    get pendingTests() {
        return this.testResults.filter(r => r.status === 'pending').length;
    }
    getStatusIcon(status) {
        switch (status) {
            case 'pass': return 'check_circle';
            case 'fail': return 'error';
            case 'pending': return 'hourglass_empty';
            default: return 'help';
        }
    }
    getStatusText(status) {
        switch (status) {
            case 'pass': return 'PASSED';
            case 'fail': return 'FAILED';
            case 'pending': return 'PENDING';
            default: return 'UNKNOWN';
        }
    }
    formatDetails(details) {
        return JSON.stringify(details, null, 2);
    }
    clearResults() {
        this.testResults = [];
    }
    async runAllTests() {
        this.isRunning = true;
        this.testResults = [];
        try {
            // Test 1: Configuration Check
            await this.testConfiguration();
            // Test 2: XML Generation
            await this.testXmlGeneration();
            // Test 3: Hash Chain
            await this.testHashChain();
            // Test 4: IVA Calculation
            await this.testIvaCalculation();
            // Test 5: QR Code Generation
            await this.testQrCodeGeneration();
            // Test 6: Sandbox Submission
            await this.testSandboxSubmission();
            // Test 7: Certificate Handling
            await this.testCertificateHandling();
            // Test 8: Date Formatting
            await this.testDateFormatting();
            // Test 9: XML Escaping
            await this.testXmlEscaping();
            // Test 10: Record Chaining
            await this.testRecordChaining();
            this.snackBar.open('All tests completed!', 'Close', { duration: 3000 });
        }
        catch (error) {
            console.error('Test execution error:', error);
            this.snackBar.open('Error running tests', 'Close', { duration: 3000 });
        }
        finally {
            this.isRunning = false;
        }
    }
    async runXmlTest() {
        this.isRunning = true;
        this.testResults = [];
        await this.testXmlGeneration();
        this.isRunning = false;
    }
    async runHashTest() {
        this.isRunning = true;
        this.testResults = [];
        await this.testHashChain();
        this.isRunning = false;
    }
    async runQrTest() {
        this.isRunning = true;
        this.testResults = [];
        await this.testQrCodeGeneration();
        this.isRunning = false;
    }
    addTestResult(testName, status, message, details) {
        this.testResults.push({ testName, status, message, details });
    }
    async testConfiguration() {
        try {
            const settings = this.settingsService.value;
            if (!settings.taxId) {
                this.addTestResult('Configuration Check', 'fail', 'NIF/CIF not configured');
                return;
            }
            if (!settings.workshopName) {
                this.addTestResult('Configuration Check', 'fail', 'Workshop name not configured');
                return;
            }
            if (!settings.verifactuSandbox) {
                this.addTestResult('Configuration Check', 'fail', 'Sandbox mode not enabled');
                return;
            }
            this.addTestResult('Configuration Check', 'pass', 'Configuration is valid', {
                taxId: settings.taxId,
                workshopName: settings.workshopName,
                sandbox: settings.verifactuSandbox
            });
        }
        catch (error) {
            this.addTestResult('Configuration Check', 'fail', `Error: ${error}`);
        }
    }
    async testXmlGeneration() {
        try {
            const request = this.createTestRequest();
            const xml = this.verifactuService['generateAEATXML'](request, this.settingsService.value);
            // Validate XML structure
            const hasRequiredElements = xml.includes('SuministroLRFacturasEmitidas') &&
                xml.includes('RegistroFacturacion') &&
                xml.includes('IDFactura') &&
                xml.includes('Destinatarios') &&
                xml.includes('TipoDesglose') &&
                xml.includes('ImporteTotal');
            if (hasRequiredElements) {
                this.addTestResult('XML Generation', 'pass', 'XML generated successfully', {
                    xmlLength: xml.length,
                    hasNamespace: xml.includes('xmlns:T'),
                    hasEncoding: xml.includes('UTF-8')
                });
            }
            else {
                this.addTestResult('XML Generation', 'fail', 'XML missing required elements');
            }
        }
        catch (error) {
            this.addTestResult('XML Generation', 'fail', `Error: ${error}`);
        }
    }
    async testHashChain() {
        try {
            const request = this.createTestRequest();
            const hash1 = this.verifactuService['generateHash'](request, this.settingsService.value, 1000, 210);
            const hash2 = this.verifactuService['generateHash'](request, this.settingsService.value, 1000, 210);
            // Hash should be deterministic
            if (hash1 === hash2) {
                this.addTestResult('Hash Chain', 'pass', 'Hash generation is deterministic', {
                    hash: hash1.substring(0, 20) + '...',
                    length: hash1.length
                });
            }
            else {
                this.addTestResult('Hash Chain', 'fail', 'Hash generation is not deterministic');
            }
        }
        catch (error) {
            this.addTestResult('Hash Chain', 'fail', `Error: ${error}`);
        }
    }
    async testIvaCalculation() {
        try {
            const request = this.createTestRequest();
            const baseTotal = this.verifactuService['calculateBaseTotal'](request.lineas);
            const ivaTotal = this.verifactuService['calculateIVATotal'](request.lineas);
            const expectedBase = this.baseAmount;
            const expectedIva = this.baseAmount * (this.ivaRate / 100);
            if (Math.abs(baseTotal - expectedBase) < 0.01 && Math.abs(ivaTotal - expectedIva) < 0.01) {
                this.addTestResult('IVA Calculation', 'pass', 'IVA calculation is correct', {
                    baseTotal,
                    ivaTotal,
                    expectedBase,
                    expectedIva
                });
            }
            else {
                this.addTestResult('IVA Calculation', 'fail', 'IVA calculation is incorrect', {
                    calculated: { baseTotal, ivaTotal },
                    expected: { expectedBase, expectedIva }
                });
            }
        }
        catch (error) {
            this.addTestResult('IVA Calculation', 'fail', `Error: ${error}`);
        }
    }
    async testQrCodeGeneration() {
        try {
            const invoiceData = {
                IDEmisorFactura: this.testNif,
                NumSerieFactura: `${this.testSerie}-${this.testNumero}`,
                FechaExpedicionFactura: '19-11-2026',
                ImporteTotal: (this.baseAmount + (this.baseAmount * this.ivaRate / 100)).toFixed(2),
                firma: 'TEST_SIGNATURE'
            };
            const qrCode = this.verifactuService.generateQRCode(invoiceData);
            if (qrCode && qrCode.length > 0) {
                this.addTestResult('QR Code Generation', 'pass', 'QR code generated successfully', {
                    qrCodeLength: qrCode.length,
                    qrCodePreview: qrCode.substring(0, 50) + '...'
                });
            }
            else {
                this.addTestResult('QR Code Generation', 'fail', 'QR code generation failed');
            }
        }
        catch (error) {
            this.addTestResult('QR Code Generation', 'fail', `Error: ${error}`);
        }
    }
    async testSandboxSubmission() {
        try {
            const request = this.createTestRequest();
            this.verifactuService.createInvoice(request).subscribe({
                next: (response) => {
                    if (response.status === 'success') {
                        this.addTestResult('Sandbox Submission', 'pass', 'Invoice submitted successfully', {
                            id: response.id,
                            status: response.status,
                            mensaje: response.mensaje
                        });
                    }
                    else {
                        this.addTestResult('Sandbox Submission', 'fail', 'Submission failed', response);
                    }
                },
                error: (error) => {
                    this.addTestResult('Sandbox Submission', 'fail', `Submission error: ${error}`);
                }
            });
        }
        catch (error) {
            this.addTestResult('Sandbox Submission', 'fail', `Error: ${error}`);
        }
    }
    async testCertificateHandling() {
        try {
            // Test certificate status
            const hasCertificate = this.verifactuService.hasCertificate();
            const isSessionLoaded = this.verifactuService.isSessionLoaded();
            const certificateInfo = this.verifactuService.getCertificateInfo();
            this.addTestResult('Certificate Handling', 'pass', 'Certificate handling is functional', {
                hasCertificate,
                isSessionLoaded,
                certificateInfo: certificateInfo ? {
                    subject: certificateInfo.subject,
                    issuer: certificateInfo.issuer,
                    validFrom: certificateInfo.validFrom,
                    validTo: certificateInfo.validTo
                } : null
            });
        }
        catch (error) {
            this.addTestResult('Certificate Handling', 'fail', `Error: ${error}`);
        }
    }
    async testDateFormatting() {
        try {
            const testDate = new Date('2026-11-19');
            const formatted = this.verifactuService['formatDate'](testDate);
            if (formatted === '19-11-2026') {
                this.addTestResult('Date Formatting', 'pass', 'Date formatting is correct', {
                    input: testDate.toISOString(),
                    output: formatted
                });
            }
            else {
                this.addTestResult('Date Formatting', 'fail', 'Date formatting is incorrect', {
                    expected: '19-11-2026',
                    actual: formatted
                });
            }
        }
        catch (error) {
            this.addTestResult('Date Formatting', 'fail', `Error: ${error}`);
        }
    }
    async testXmlEscaping() {
        try {
            const testString = 'Test & <Customer> "Name" \'with\' special chars';
            const escaped = this.verifactuService['escapeXML'](testString);
            const hasEscapedChars = escaped.includes('&amp;') &&
                escaped.includes('&lt;') &&
                escaped.includes('&gt;') &&
                escaped.includes('&quot;') &&
                escaped.includes('&apos;');
            if (hasEscapedChars) {
                this.addTestResult('XML Escaping', 'pass', 'XML escaping works correctly', {
                    original: testString,
                    escaped: escaped
                });
            }
            else {
                this.addTestResult('XML Escaping', 'fail', 'XML escaping is incomplete');
            }
        }
        catch (error) {
            this.addTestResult('XML Escaping', 'fail', `Error: ${error}`);
        }
    }
    async testRecordChaining() {
        try {
            const request1 = this.createTestRequest();
            const request2 = this.createTestRequest();
            request2.numero = '002'; // Different invoice number
            // First invoice
            const xml1 = this.verifactuService['generateAEATXML'](request1, this.settingsService.value);
            const hash1 = this.verifactuService['generateHash'](request1, this.settingsService.value, 1000, 210);
            // Second invoice should have previous hash
            const xml2 = this.verifactuService['generateAEATXML'](request2, this.settingsService.value);
            const hasChaining = xml2.includes('HuellaAnterior') || xml2.includes('EncadenandoRegistro');
            if (hasChaining) {
                this.addTestResult('Record Chaining', 'pass', 'Record chaining is implemented', {
                    hasHuellaAnterior: xml2.includes('HuellaAnterior'),
                    hasEncadenandoRegistro: xml2.includes('EncadenandoRegistro')
                });
            }
            else {
                this.addTestResult('Record Chaining', 'fail', 'Record chaining is not implemented');
            }
        }
        catch (error) {
            this.addTestResult('Record Chaining', 'fail', `Error: ${error}`);
        }
    }
    createTestRequest() {
        const ivaAmount = this.baseAmount * (this.ivaRate / 100);
        const total = this.baseAmount + ivaAmount;
        return {
            serie: this.testSerie,
            numero: this.testNumero,
            fecha_expedicion: '19-11-2026',
            fecha_operacion: '19-11-2026',
            emisor: {
                nif: this.testNif,
                nombre: 'Test Workshop S.L.'
            },
            receptor: {
                nif: this.customerNif,
                nombre: this.customerName,
                direccion: 'Customer Street 456',
                provincia: 'Barcelona',
                pais: 'ES',
                codigo_postal: '08001'
            },
            lineas: [{
                    concepto: 'Test Service',
                    cantidad: 1,
                    precio: this.baseAmount,
                    tipo_iva: this.ivaRate.toString(),
                    descuento: 0
                }],
            tipo_factura: 'F1',
            clave_regimen_iva: 'S1',
            importe_total: total,
            descripcion: 'Test invoice for sandbox validation',
            fecha_vencimiento: '19-12-2026'
        };
    }
    static ɵfac = function VerifactuSandboxComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || VerifactuSandboxComponent)(i0.ɵɵdirectiveInject(i1.VerifactuService), i0.ɵɵdirectiveInject(i2.SettingsService), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: VerifactuSandboxComponent, selectors: [["app-verifactu-sandbox"]], decls: 66, vars: 13, consts: [[1, "sandbox-container"], [1, "sandbox-header"], [1, "test-config"], [1, "config-grid"], ["appearance", "outline"], ["matInput", "", "placeholder", "B12345678", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "FAC", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "001", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "A87654321", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "Test Customer", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "placeholder", "1000.00", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "number", "placeholder", "21", 3, "ngModelChange", "ngModel"], [1, "test-actions"], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"], ["mat-raised-button", "", "color", "accent", 3, "click", "disabled"], ["mat-raised-button", "", "color", "warn", 3, "click", "disabled"], ["mat-raised-button", "", 3, "click", "disabled"], ["mat-raised-button", "", 3, "click"], ["class", "test-results", 4, "ngIf"], ["class", "loading-overlay", 4, "ngIf"], [1, "test-results"], [1, "results-list"], ["class", "test-result", 3, "class", 4, "ngFor", "ngForOf"], [1, "test-result"], [1, "result-header"], [1, "test-name"], [1, "result-status"], [1, "result-message"], ["class", "result-details", 4, "ngIf"], [1, "result-details"], [1, "loading-overlay"], ["diameter", "50"]], template: function VerifactuSandboxComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "mat-card", 1)(2, "mat-card-header")(3, "mat-card-title")(4, "mat-icon");
            i0.ɵɵtext(5, "science");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(6, " VeriFactu Sandbox - Testing Environment ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "mat-card-subtitle");
            i0.ɵɵtext(8, " Test the integrity and functionality of the VeriFactu implementation ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(9, "mat-card", 2)(10, "mat-card-header")(11, "mat-card-title");
            i0.ɵɵtext(12, "Test Configuration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "mat-card-content")(14, "div", 3)(15, "mat-form-field", 4)(16, "mat-label");
            i0.ɵɵtext(17, "Test NIF/CIF");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "input", 5);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_18_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.testNif, $event) || (ctx.testNif = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "mat-form-field", 4)(20, "mat-label");
            i0.ɵɵtext(21, "Test Invoice Series");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_22_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.testSerie, $event) || (ctx.testSerie = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "mat-form-field", 4)(24, "mat-label");
            i0.ɵɵtext(25, "Test Invoice Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_26_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.testNumero, $event) || (ctx.testNumero = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(27, "mat-form-field", 4)(28, "mat-label");
            i0.ɵɵtext(29, "Customer NIF");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "input", 8);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_30_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.customerNif, $event) || (ctx.customerNif = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(31, "mat-form-field", 4)(32, "mat-label");
            i0.ɵɵtext(33, "Customer Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "input", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_34_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.customerName, $event) || (ctx.customerName = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(35, "mat-form-field", 4)(36, "mat-label");
            i0.ɵɵtext(37, "Base Amount");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "input", 10);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_38_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.baseAmount, $event) || (ctx.baseAmount = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "mat-form-field", 4)(40, "mat-label");
            i0.ɵɵtext(41, "IVA Rate (%)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "input", 11);
            i0.ɵɵtwoWayListener("ngModelChange", function VerifactuSandboxComponent_Template_input_ngModelChange_42_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.ivaRate, $event) || (ctx.ivaRate = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(43, "div", 12)(44, "button", 13);
            i0.ɵɵlistener("click", function VerifactuSandboxComponent_Template_button_click_44_listener() { return ctx.runAllTests(); });
            i0.ɵɵelementStart(45, "mat-icon");
            i0.ɵɵtext(46, "play_arrow");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(47, " Run All Tests ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "button", 14);
            i0.ɵɵlistener("click", function VerifactuSandboxComponent_Template_button_click_48_listener() { return ctx.runXmlTest(); });
            i0.ɵɵelementStart(49, "mat-icon");
            i0.ɵɵtext(50, "code");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(51, " Test XML Generation ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(52, "button", 15);
            i0.ɵɵlistener("click", function VerifactuSandboxComponent_Template_button_click_52_listener() { return ctx.runHashTest(); });
            i0.ɵɵelementStart(53, "mat-icon");
            i0.ɵɵtext(54, "fingerprint");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(55, " Test Hash Chain ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "button", 16);
            i0.ɵɵlistener("click", function VerifactuSandboxComponent_Template_button_click_56_listener() { return ctx.runQrTest(); });
            i0.ɵɵelementStart(57, "mat-icon");
            i0.ɵɵtext(58, "qr_code");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(59, " Test QR Code ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "button", 17);
            i0.ɵɵlistener("click", function VerifactuSandboxComponent_Template_button_click_60_listener() { return ctx.clearResults(); });
            i0.ɵɵelementStart(61, "mat-icon");
            i0.ɵɵtext(62, "clear");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(63, " Clear Results ");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(64, VerifactuSandboxComponent_mat_card_64_Template, 9, 4, "mat-card", 18)(65, VerifactuSandboxComponent_div_65_Template, 4, 0, "div", 19);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(18);
            i0.ɵɵtwoWayProperty("ngModel", ctx.testNif);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.testSerie);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.testNumero);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.customerNif);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.customerName);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.baseAmount);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.ivaRate);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.isRunning);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.isRunning);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.isRunning);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.isRunning);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngIf", ctx.testResults.length > 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isRunning);
        } }, dependencies: [CommonModule, i4.NgForOf, i4.NgIf, FormsModule, i5.DefaultValueAccessor, i5.NumberValueAccessor, i5.NgControlStatus, i5.NgModel, MatCardModule, i6.MatCard, i6.MatCardContent, i6.MatCardHeader, i6.MatCardSubtitle, i6.MatCardTitle, MatButtonModule, i7.MatButton, MatIconModule, i8.MatIcon, MatFormFieldModule, i9.MatFormField, i9.MatLabel, MatInputModule, i9.MatInput, MatSelectModule,
            MatProgressSpinnerModule, i10.MatProgressSpinner, MatSnackBarModule], styles: [".sandbox-container[_ngcontent-%COMP%] {\n      padding: 20px;\n      max-width: 1200px;\n      margin: 0 auto;\n    }\n\n    .sandbox-header[_ngcontent-%COMP%] {\n      margin-bottom: 20px;\n      background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);\n      color: white;\n    }\n\n    .sandbox-header[_ngcontent-%COMP%]   mat-card-title[_ngcontent-%COMP%] {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      font-size: 24px;\n      color: #ffffff;\n    }\n\n    .sandbox-header[_ngcontent-%COMP%]   mat-card-subtitle[_ngcontent-%COMP%] {\n      color: rgba(255, 255, 255, 0.85);\n    }\n\n    .sandbox-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      color: #ffffff;\n    }\n\n    .test-config[_ngcontent-%COMP%] {\n      margin-bottom: 20px;\n    }\n\n    .config-grid[_ngcontent-%COMP%] {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n      gap: 15px;\n      margin-bottom: 20px;\n    }\n\n    .test-actions[_ngcontent-%COMP%] {\n      display: flex;\n      gap: 10px;\n      flex-wrap: wrap;\n    }\n\n    .test-results[_ngcontent-%COMP%] {\n      margin-top: 20px;\n    }\n\n    .results-list[_ngcontent-%COMP%] {\n      display: flex;\n      flex-direction: column;\n      gap: 15px;\n    }\n\n    .test-result[_ngcontent-%COMP%] {\n      border: 1px solid #e0e0e0;\n      border-radius: 8px;\n      padding: 15px;\n      background: white;\n    }\n\n    .test-result.status-pass[_ngcontent-%COMP%] {\n      border-left: 4px solid #4caf50;\n      background: #f8fff8;\n    }\n\n    .test-result.status-fail[_ngcontent-%COMP%] {\n      border-left: 4px solid #f44336;\n      background: #fff8f8;\n    }\n\n    .test-result.status-pending[_ngcontent-%COMP%] {\n      border-left: 4px solid #ff9800;\n      background: #fff8f0;\n    }\n\n    .result-header[_ngcontent-%COMP%] {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      margin-bottom: 10px;\n    }\n\n    .test-name[_ngcontent-%COMP%] {\n      font-weight: 600;\n      flex: 1;\n    }\n\n    .result-status[_ngcontent-%COMP%] {\n      font-size: 12px;\n      padding: 4px 8px;\n      border-radius: 4px;\n      background: #f5f5f5;\n    }\n\n    .result-message[_ngcontent-%COMP%] {\n      color: #666;\n      margin-bottom: 10px;\n    }\n\n    .result-details[_ngcontent-%COMP%] {\n      background: #f5f5f5;\n      padding: 10px;\n      border-radius: 4px;\n      overflow-x: auto;\n    }\n\n    .result-details[_ngcontent-%COMP%]   pre[_ngcontent-%COMP%] {\n      margin: 0;\n      font-size: 12px;\n      white-space: pre-wrap;\n    }\n\n    .status-icon-pass[_ngcontent-%COMP%] { color: #4caf50; }\n    .status-icon-fail[_ngcontent-%COMP%] { color: #f44336; }\n    .status-icon-pending[_ngcontent-%COMP%] { color: #ff9800; }\n\n    .loading-overlay[_ngcontent-%COMP%] {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      background: rgba(255, 255, 255, 0.9);\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      z-index: 1000;\n    }\n\n    .loading-overlay[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n      margin-top: 20px;\n      font-size: 16px;\n      color: #666;\n    }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(VerifactuSandboxComponent, [{
        type: Component,
        args: [{ selector: 'app-verifactu-sandbox', standalone: true, imports: [
                    CommonModule,
                    FormsModule,
                    MatCardModule,
                    MatButtonModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatProgressSpinnerModule,
                    MatSnackBarModule
                ], template: `
    <div class="sandbox-container">
      <mat-card class="sandbox-header">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>science</mat-icon>
            VeriFactu Sandbox - Testing Environment
          </mat-card-title>
          <mat-card-subtitle>
            Test the integrity and functionality of the VeriFactu implementation
          </mat-card-subtitle>
        </mat-card-header>
      </mat-card>

      <!-- Test Configuration -->
      <mat-card class="test-config">
        <mat-card-header>
          <mat-card-title>Test Configuration</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="config-grid">
            <mat-form-field appearance="outline">
              <mat-label>Test NIF/CIF</mat-label>
              <input matInput [(ngModel)]="testNif" placeholder="B12345678">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Test Invoice Series</mat-label>
              <input matInput [(ngModel)]="testSerie" placeholder="FAC">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Test Invoice Number</mat-label>
              <input matInput [(ngModel)]="testNumero" placeholder="001">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Customer NIF</mat-label>
              <input matInput [(ngModel)]="customerNif" placeholder="A87654321">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Customer Name</mat-label>
              <input matInput [(ngModel)]="customerName" placeholder="Test Customer">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Base Amount</mat-label>
              <input matInput type="number" [(ngModel)]="baseAmount" placeholder="1000.00">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>IVA Rate (%)</mat-label>
              <input matInput type="number" [(ngModel)]="ivaRate" placeholder="21">
            </mat-form-field>
          </div>

          <div class="test-actions">
            <button mat-raised-button color="primary" (click)="runAllTests()" [disabled]="isRunning">
              <mat-icon>play_arrow</mat-icon>
              Run All Tests
            </button>
            <button mat-raised-button color="accent" (click)="runXmlTest()" [disabled]="isRunning">
              <mat-icon>code</mat-icon>
              Test XML Generation
            </button>
            <button mat-raised-button color="warn" (click)="runHashTest()" [disabled]="isRunning">
              <mat-icon>fingerprint</mat-icon>
              Test Hash Chain
            </button>
            <button mat-raised-button (click)="runQrTest()" [disabled]="isRunning">
              <mat-icon>qr_code</mat-icon>
              Test QR Code
            </button>
            <button mat-raised-button (click)="clearResults()">
              <mat-icon>clear</mat-icon>
              Clear Results
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Test Results -->
      <mat-card class="test-results" *ngIf="testResults.length > 0">
        <mat-card-header>
          <mat-card-title>Test Results</mat-card-title>
          <mat-card-subtitle>
            {{ passedTests }} passed, {{ failedTests }} failed, {{ pendingTests }} pending
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div class="results-list">
            <div *ngFor="let result of testResults" class="test-result" [class]="'status-' + result.status">
              <div class="result-header">
                <mat-icon [class]="'status-icon-' + result.status">
                  {{ getStatusIcon(result.status) }}
                </mat-icon>
                <span class="test-name">{{ result.testName }}</span>
                <span class="result-status">{{ getStatusText(result.status) }}</span>
              </div>
              <div class="result-message">{{ result.message }}</div>
              <div *ngIf="result.details" class="result-details">
                <pre>{{ formatDetails(result.details) }}</pre>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Loading Indicator -->
      <div class="loading-overlay" *ngIf="isRunning">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Running tests...</p>
      </div>
    </div>
  `, styles: ["\n    .sandbox-container {\n      padding: 20px;\n      max-width: 1200px;\n      margin: 0 auto;\n    }\n\n    .sandbox-header {\n      margin-bottom: 20px;\n      background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);\n      color: white;\n    }\n\n    .sandbox-header mat-card-title {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      font-size: 24px;\n      color: #ffffff;\n    }\n\n    .sandbox-header mat-card-subtitle {\n      color: rgba(255, 255, 255, 0.85);\n    }\n\n    .sandbox-header mat-icon {\n      color: #ffffff;\n    }\n\n    .test-config {\n      margin-bottom: 20px;\n    }\n\n    .config-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n      gap: 15px;\n      margin-bottom: 20px;\n    }\n\n    .test-actions {\n      display: flex;\n      gap: 10px;\n      flex-wrap: wrap;\n    }\n\n    .test-results {\n      margin-top: 20px;\n    }\n\n    .results-list {\n      display: flex;\n      flex-direction: column;\n      gap: 15px;\n    }\n\n    .test-result {\n      border: 1px solid #e0e0e0;\n      border-radius: 8px;\n      padding: 15px;\n      background: white;\n    }\n\n    .test-result.status-pass {\n      border-left: 4px solid #4caf50;\n      background: #f8fff8;\n    }\n\n    .test-result.status-fail {\n      border-left: 4px solid #f44336;\n      background: #fff8f8;\n    }\n\n    .test-result.status-pending {\n      border-left: 4px solid #ff9800;\n      background: #fff8f0;\n    }\n\n    .result-header {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      margin-bottom: 10px;\n    }\n\n    .test-name {\n      font-weight: 600;\n      flex: 1;\n    }\n\n    .result-status {\n      font-size: 12px;\n      padding: 4px 8px;\n      border-radius: 4px;\n      background: #f5f5f5;\n    }\n\n    .result-message {\n      color: #666;\n      margin-bottom: 10px;\n    }\n\n    .result-details {\n      background: #f5f5f5;\n      padding: 10px;\n      border-radius: 4px;\n      overflow-x: auto;\n    }\n\n    .result-details pre {\n      margin: 0;\n      font-size: 12px;\n      white-space: pre-wrap;\n    }\n\n    .status-icon-pass { color: #4caf50; }\n    .status-icon-fail { color: #f44336; }\n    .status-icon-pending { color: #ff9800; }\n\n    .loading-overlay {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      background: rgba(255, 255, 255, 0.9);\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      z-index: 1000;\n    }\n\n    .loading-overlay p {\n      margin-top: 20px;\n      font-size: 16px;\n      color: #666;\n    }\n  "] }]
    }], () => [{ type: i1.VerifactuService }, { type: i2.SettingsService }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(VerifactuSandboxComponent, { className: "VerifactuSandboxComponent", filePath: "app/features/facturacion/components/verifactu-sandbox/verifactu-sandbox.component.ts", lineNumber: 293 }); })();
//# sourceMappingURL=verifactu-sandbox.component.js.map