import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe } from '../../i18n/translate.pipe';
import { t } from '../../i18n/i18n';
// @ts-ignore
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import * as i0 from "@angular/core";
import * as i1 from "../../services/pdf.service";
import * as i2 from "@angular/material/snack-bar";
import * as i3 from "@angular/platform-browser";
import * as i4 from "@angular/common";
import * as i5 from "@angular/forms";
import * as i6 from "@angular/material/button";
import * as i7 from "@angular/material/icon";
import * as i8 from "@angular/material/progress-spinner";
import * as i9 from "@angular/material/select";
function PdfUploadComponent_span_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r2.selectedFile.name, " ");
} }
function PdfUploadComponent_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function PdfUploadComponent_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.clearFile()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "clear");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵproperty("disabled", ctx_r2.isUploading || ctx_r2.isProcessing);
} }
function PdfUploadComponent_div_11_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 14)(1, "button", 4);
    i0.ɵɵlistener("click", function PdfUploadComponent_div_11_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.uploadPdf()); });
    i0.ɵɵelementStart(2, "mat-icon");
    i0.ɵɵtext(3, "cloud_upload");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 15);
    i0.ɵɵlistener("click", function PdfUploadComponent_div_11_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.extractText()); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "text_snippet");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r2.isUploading || ctx_r2.isProcessing);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(5, 4, "Upload"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r2.isUploading || ctx_r2.isProcessing);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(10, 6, "Extract Text (OCR)"), " ");
} }
function PdfUploadComponent_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16);
    i0.ɵɵelement(1, "mat-spinner", 17);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate2("", i0.ɵɵpipeBind1(4, 2, "Processing"), ": ", ctx_r2.progress, "%");
} }
function PdfUploadComponent_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16);
    i0.ɵɵelement(1, "mat-spinner", 17);
    i0.ɵɵelementStart(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind1(4, 1, "Uploading"), "...");
} }
function PdfUploadComponent_div_14_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 18)(1, "div", 19)(2, "h3");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 20);
    i0.ɵɵlistener("click", function PdfUploadComponent_div_14_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r6); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.printPdf()); });
    i0.ɵɵelementStart(6, "mat-icon");
    i0.ɵɵtext(7, "print");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(10, "iframe", 21);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 3, "PDF Preview"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 5, "Print PDF"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("src", ctx_r2.pdfUrl, i0.ɵɵsanitizeResourceUrl);
} }
function PdfUploadComponent_div_15_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 22)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "textarea", 23);
    i0.ɵɵtwoWayListener("ngModelChange", function PdfUploadComponent_div_15_Template_textarea_ngModelChange_4_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r2.extractedText, $event) || (ctx_r2.extractedText = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 24)(6, "mat-select", 25);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵtwoWayListener("ngModelChange", function PdfUploadComponent_div_15_Template_mat_select_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r2.selectedTargetLang, $event) || (ctx_r2.selectedTargetLang = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(8, "mat-option", 26);
    i0.ɵɵtext(9, "English");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "mat-option", 27);
    i0.ɵɵtext(11, "Espa\u00F1ol");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "mat-option", 28);
    i0.ɵɵtext(13, "Fran\u00E7ais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "mat-option", 29);
    i0.ɵɵtext(15, "Deutsch");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "mat-option", 30);
    i0.ɵɵtext(17, "Italiano");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "mat-option", 31);
    i0.ɵɵtext(19, "Portugu\u00EAs");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "mat-option", 32);
    i0.ɵɵtext(21, "\u0420\u0443\u0441\u0441\u043A\u0438\u0439");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "mat-option", 33);
    i0.ɵɵtext(23, "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "mat-option", 34);
    i0.ɵɵtext(25, "\u65E5\u672C\u8A9E");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "mat-option", 35);
    i0.ɵɵtext(27, "\u4E2D\u6587");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "mat-option", 36);
    i0.ɵɵtext(29, "\u0627\u0644\u0639\u0631\u0628\u064A\u0629");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "button", 4);
    i0.ɵɵlistener("click", function PdfUploadComponent_div_15_Template_button_click_30_listener() { i0.ɵɵrestoreView(_r7); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.translateText(ctx_r2.selectedTargetLang)); });
    i0.ɵɵelementStart(31, "mat-icon");
    i0.ɵɵtext(32, "translate");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(33);
    i0.ɵɵpipe(34, "t");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 7, "Extracted Text"));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r2.extractedText);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("placeholder", i0.ɵɵinterpolate(i0.ɵɵpipeBind1(7, 9, "Select target language")));
    i0.ɵɵtwoWayProperty("ngModel", ctx_r2.selectedTargetLang);
    i0.ɵɵadvance(24);
    i0.ɵɵproperty("disabled", ctx_r2.isTranslating);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(34, 11, "Translate"), " ");
} }
function PdfUploadComponent_div_16_Template(rf, ctx) { if (rf & 1) {
    const _r8 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 37)(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "textarea", 23);
    i0.ɵɵtwoWayListener("ngModelChange", function PdfUploadComponent_div_16_Template_textarea_ngModelChange_4_listener($event) { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r2.translatedText, $event) || (ctx_r2.translatedText = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 38);
    i0.ɵɵlistener("click", function PdfUploadComponent_div_16_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r8); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.printTranslatedText()); });
    i0.ɵɵelementStart(6, "mat-icon");
    i0.ɵɵtext(7, "print");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, "Translated Text"));
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r2.translatedText);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 5, "Print"), " ");
} }
export class PdfUploadComponent {
    pdfService;
    snackBar;
    cdr;
    ngZone;
    sanitizer;
    pdfUploaded = new EventEmitter();
    textExtracted = new EventEmitter();
    selectedFile = null;
    isUploading = false;
    isProcessing = false;
    progress = 0;
    extractedText = '';
    translatedText = '';
    isTranslating = false;
    selectedTargetLang = 'en';
    pdfUrl = null;
    constructor(pdfService, snackBar, cdr, ngZone, sanitizer) {
        this.pdfService = pdfService;
        this.snackBar = snackBar;
        this.cdr = cdr;
        this.ngZone = ngZone;
        this.sanitizer = sanitizer;
        // Set up pdf.js worker for v6 legacy build
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/6.5.438/pdf.worker.min.mjs';
    }
    onFileSelected(event) {
        const input = event.target;
        if (input.files && input.files[0]) {
            const file = input.files[0];
            if (file.type !== 'application/pdf') {
                this.snackBar.open(t('Please select a PDF file'), t('Cerrar'), { duration: 3000 });
                return;
            }
            this.selectedFile = file;
            // Create object URL for PDF preview
            if (this.pdfUrl) {
                URL.revokeObjectURL(this.pdfUrl);
            }
            const blobUrl = URL.createObjectURL(file);
            this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
            this.cdr.detectChanges();
        }
    }
    uploadPdf() {
        if (!this.selectedFile)
            return;
        this.isUploading = true;
        this.cdr.detectChanges();
        this.pdfService.uploadPdf(this.selectedFile).subscribe({
            next: (result) => {
                this.ngZone.run(() => {
                    this.isUploading = false;
                    this.cdr.detectChanges();
                });
                this.pdfUploaded.emit({
                    filename: result.filename,
                    originalName: result.originalName,
                    url: result.url
                });
                this.snackBar.open(t('PDF uploaded successfully'), t('Cerrar'), { duration: 3000 });
            },
            error: (error) => {
                this.ngZone.run(() => {
                    this.isUploading = false;
                    this.cdr.detectChanges();
                });
                console.error('Upload error:', error);
                this.snackBar.open(t('Error uploading PDF'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    async extractText() {
        if (!this.selectedFile)
            return;
        this.isProcessing = true;
        this.progress = 0;
        this.cdr.detectChanges();
        try {
            // Convert PDF to text using pdf.js
            const arrayBuffer = await this.selectedFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';
            const totalPages = pdf.numPages;
            for (let i = 1; i <= totalPages; i++) {
                this.ngZone.run(() => {
                    this.progress = Math.round((i / totalPages) * 100);
                });
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                fullText += this.extractPageText(textContent.items) + '\n';
            }
            this.ngZone.run(() => {
                this.extractedText = fullText.trim();
                this.isProcessing = false;
                this.cdr.detectChanges();
            });
            this.textExtracted.emit(this.extractedText);
            this.snackBar.open(t('Text extracted successfully'), t('Cerrar'), { duration: 3000 });
        }
        catch (error) {
            this.ngZone.run(() => {
                this.isProcessing = false;
                this.cdr.detectChanges();
            });
            console.error('PDF text extraction error:', error);
            this.snackBar.open(t('Error extracting text'), t('Cerrar'), { duration: 3000 });
        }
    }
    /**
     * Rebuild text lines from pdf.js text items using their Y coordinates
     * and hasEOL flags, preserving the original layout (line breaks).
     */
    extractPageText(items) {
        let text = '';
        let prevY = null;
        for (const item of items) {
            const str = item.str ?? '';
            if (!str)
                continue;
            const y = item.transform?.[5];
            const newLine = prevY !== null && typeof y === 'number' && Math.abs(y - prevY) > 2;
            if (newLine) {
                text += '\n';
            }
            else if (text && !/\s$/.test(text) && !/^\s/.test(str)) {
                text += ' ';
            }
            text += str;
            if (item.hasEOL)
                text += '\n';
            if (typeof y === 'number')
                prevY = y;
        }
        return text.replace(/\n{3,}/g, '\n\n').trimEnd();
    }
    translateText(targetLang = 'en') {
        if (!this.extractedText)
            return;
        this.isTranslating = true;
        this.cdr.detectChanges();
        this.pdfService.translateText(this.extractedText, 'auto', targetLang).subscribe({
            next: (result) => {
                this.ngZone.run(() => {
                    this.translatedText = result.translatedText;
                    this.isTranslating = false;
                    this.cdr.detectChanges();
                });
                this.snackBar.open(t('Text translated successfully'), t('Cerrar'), { duration: 3000 });
            },
            error: (error) => {
                this.ngZone.run(() => {
                    this.isTranslating = false;
                    this.cdr.detectChanges();
                });
                console.error('Translation error:', error);
                this.snackBar.open(t('Error translating text'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    printTranslatedText() {
        if (!this.translatedText)
            return;
        // Create a new window for printing
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            this.snackBar.open(t('Could not open print window'), t('Cerrar'), { duration: 3000 });
            return;
        }
        // Format the translated text for printing
        const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${t('Translated Diagnostic Report')}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            padding: 20px;
            max-width: 800px;
            margin: 0 auto;
          }
          .content {
            white-space: pre-wrap;
            word-wrap: break-word;
          }
          .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ccc;
            font-size: 12px;
            color: #666;
          }
          @media print {
            body {
              padding: 0;
            }
          }
        </style>
      </head>
      <body>
        <div class="content">${this.translatedText}</div>
        <div class="footer">
          <p>Generated by HolaMotor Workshop Management System</p>
          <p>Date: ${new Date().toLocaleString()}</p>
        </div>
      </body>
      </html>
    `;
        printWindow.document.write(printContent);
        printWindow.document.close();
        // Wait for the content to load, then print
        printWindow.onload = () => {
            printWindow.print();
        };
    }
    clearFile() {
        this.ngZone.run(() => {
            this.selectedFile = null;
            this.extractedText = '';
            this.translatedText = '';
            this.progress = 0;
            if (this.pdfUrl) {
                URL.revokeObjectURL(this.pdfUrl);
                this.pdfUrl = null;
            }
            this.cdr.detectChanges();
        });
    }
    printPdf() {
        if (!this.pdfUrl || !this.selectedFile)
            return;
        const blobUrl = URL.createObjectURL(this.selectedFile);
        const printWindow = window.open(blobUrl, '_blank');
        if (printWindow) {
            printWindow.onload = () => {
                printWindow.print();
                URL.revokeObjectURL(blobUrl);
            };
        }
        else {
            this.snackBar.open(t('Could not open PDF for printing'), t('Cerrar'), { duration: 3000 });
        }
    }
    static ɵfac = function PdfUploadComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PdfUploadComponent)(i0.ɵɵdirectiveInject(i1.PdfService), i0.ɵɵdirectiveInject(i2.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef), i0.ɵɵdirectiveInject(i0.NgZone), i0.ɵɵdirectiveInject(i3.DomSanitizer)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PdfUploadComponent, selectors: [["app-pdf-upload"]], outputs: { pdfUploaded: "pdfUploaded", textExtracted: "textExtracted" }, decls: 17, vars: 12, consts: [["fileInput", ""], [1, "pdf-upload-container"], [1, "upload-section"], ["type", "file", "accept", ".pdf", 2, "display", "none", 3, "change"], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"], ["class", "file-name", 4, "ngIf"], ["mat-button", "", "color", "warn", 3, "disabled", "click", 4, "ngIf"], ["class", "actions-section", 4, "ngIf"], ["class", "progress-section", 4, "ngIf"], ["class", "pdf-preview-section", 4, "ngIf"], ["class", "text-section", 4, "ngIf"], ["class", "translated-section", 4, "ngIf"], [1, "file-name"], ["mat-button", "", "color", "warn", 3, "click", "disabled"], [1, "actions-section"], ["mat-raised-button", "", "color", "accent", 3, "click", "disabled"], [1, "progress-section"], ["diameter", "40"], [1, "pdf-preview-section"], [1, "pdf-preview-header"], ["mat-raised-button", "", "color", "primary", 1, "print-pdf-button", 3, "click"], ["type", "application/pdf", 1, "pdf-iframe", 3, "src"], [1, "text-section"], ["rows", "10", 1, "text-area", 3, "ngModelChange", "ngModel"], [1, "translation-actions"], [1, "lang-select", 3, "ngModelChange", "ngModel", "placeholder"], ["value", "en"], ["value", "es"], ["value", "fr"], ["value", "de"], ["value", "it"], ["value", "pt"], ["value", "ru"], ["value", "uk"], ["value", "ja"], ["value", "zh"], ["value", "ar"], [1, "translated-section"], ["mat-raised-button", "", "color", "primary", 1, "print-button", 3, "click"]], template: function PdfUploadComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "input", 3, 0);
            i0.ɵɵlistener("change", function PdfUploadComponent_Template_input_change_2_listener($event) { return ctx.onFileSelected($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "button", 4);
            i0.ɵɵlistener("click", function PdfUploadComponent_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r1); const fileInput_r2 = i0.ɵɵreference(3); return i0.ɵɵresetView(fileInput_r2.click()); });
            i0.ɵɵelementStart(5, "mat-icon");
            i0.ɵɵtext(6, "upload_file");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(7);
            i0.ɵɵpipe(8, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(9, PdfUploadComponent_span_9_Template, 2, 1, "span", 5)(10, PdfUploadComponent_button_10_Template, 3, 1, "button", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(11, PdfUploadComponent_div_11_Template, 11, 8, "div", 7)(12, PdfUploadComponent_div_12_Template, 5, 4, "div", 8)(13, PdfUploadComponent_div_13_Template, 5, 3, "div", 8)(14, PdfUploadComponent_div_14_Template, 11, 7, "div", 9)(15, PdfUploadComponent_div_15_Template, 35, 13, "div", 10)(16, PdfUploadComponent_div_16_Template, 10, 7, "div", 11);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.isUploading || ctx.isProcessing);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(8, 10, "Select PDF"), " ");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.selectedFile);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.selectedFile);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.selectedFile);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isProcessing);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isUploading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.pdfUrl);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.extractedText);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.translatedText);
        } }, dependencies: [CommonModule, i4.NgIf, FormsModule, i5.DefaultValueAccessor, i5.NgControlStatus, i5.NgModel, MatButtonModule, i6.MatButton, MatIconModule, i7.MatIcon, MatProgressSpinnerModule, i8.MatProgressSpinner, MatSelectModule, i9.MatSelect, i9.MatOption, TranslatePipe], styles: [".pdf-upload-container[_ngcontent-%COMP%] {\r\n  padding: 20px;\r\n  border: 1px solid #ddd;\r\n  border-radius: 8px;\r\n  background: #f9f9f9;\r\n}\r\n\r\n.upload-section[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.file-name[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  font-size: 14px;\r\n  color: #666;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.actions-section[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.progress-section[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n  padding: 12px;\r\n  background: #e3f2fd;\r\n  border-radius: 4px;\r\n}\r\n\r\n.text-section[_ngcontent-%COMP%], \r\n.translated-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n}\r\n\r\n.text-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \r\n.translated-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 12px 0;\r\n  font-size: 16px;\r\n  color: #333;\r\n}\r\n\r\n.text-area[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  padding: 12px;\r\n  border: 1px solid #ddd;\r\n  border-radius: 4px;\r\n  font-family: monospace;\r\n  font-size: 14px;\r\n  line-height: 1.5;\r\n  resize: vertical;\r\n  background: white;\r\n}\r\n\r\n.translation-actions[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  gap: 12px;\r\n  margin-top: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.lang-select[_ngcontent-%COMP%] {\r\n  min-width: 200px;\r\n}\r\n\r\n.print-button[_ngcontent-%COMP%] {\r\n  margin-top: 12px;\r\n}\r\n\r\n\r\n.pdf-preview-section[_ngcontent-%COMP%] {\r\n  margin-top: 20px;\r\n  border: 1px solid #e2e8f0;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  background: #f8fafc;\r\n}\r\n\r\n.pdf-preview-header[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 16px 20px;\r\n  background: #ffffff;\r\n  border-bottom: 1px solid #e2e8f0;\r\n}\r\n\r\n.pdf-preview-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: #0f172a;\r\n}\r\n\r\n.print-pdf-button[_ngcontent-%COMP%] {\r\n  height: 36px;\r\n  font-size: 14px;\r\n}\r\n\r\n.pdf-iframe[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 600px;\r\n  border: none;\r\n  background: #ffffff;\r\n}\r\n\r\n\r\n@media (max-width: 768px) {\r\n  .pdf-iframe[_ngcontent-%COMP%] {\r\n    height: 400px;\r\n  }\r\n\r\n  .pdf-preview-header[_ngcontent-%COMP%] {\r\n    flex-direction: column;\r\n    gap: 12px;\r\n    align-items: flex-start;\r\n  }\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PdfUploadComponent, [{
        type: Component,
        args: [{ selector: 'app-pdf-upload', standalone: true, imports: [
                    CommonModule,
                    FormsModule,
                    MatButtonModule,
                    MatIconModule,
                    MatProgressSpinnerModule,
                    MatSelectModule,
                    TranslatePipe
                ], template: "<div class=\"pdf-upload-container\">\r\n  <div class=\"upload-section\">\r\n    <input\r\n      type=\"file\"\r\n      accept=\".pdf\"\r\n      (change)=\"onFileSelected($event)\"\r\n      #fileInput\r\n      style=\"display: none\"\r\n    />\r\n    <button\r\n      mat-raised-button\r\n      color=\"primary\"\r\n      (click)=\"fileInput.click()\"\r\n      [disabled]=\"isUploading || isProcessing\"\r\n    >\r\n      <mat-icon>upload_file</mat-icon>\r\n      {{ 'Select PDF' | t }}\r\n    </button>\r\n\r\n    <span *ngIf=\"selectedFile\" class=\"file-name\">\r\n      {{ selectedFile.name }}\r\n    </span>\r\n\r\n    <button\r\n      mat-button\r\n      color=\"warn\"\r\n      (click)=\"clearFile()\"\r\n      *ngIf=\"selectedFile\"\r\n      [disabled]=\"isUploading || isProcessing\"\r\n    >\r\n      <mat-icon>clear</mat-icon>\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"actions-section\" *ngIf=\"selectedFile\">\r\n    <button\r\n      mat-raised-button\r\n      color=\"primary\"\r\n      (click)=\"uploadPdf()\"\r\n      [disabled]=\"isUploading || isProcessing\"\r\n    >\r\n      <mat-icon>cloud_upload</mat-icon>\r\n      {{ 'Upload' | t }}\r\n    </button>\r\n\r\n    <button\r\n      mat-raised-button\r\n      color=\"accent\"\r\n      (click)=\"extractText()\"\r\n      [disabled]=\"isUploading || isProcessing\"\r\n    >\r\n      <mat-icon>text_snippet</mat-icon>\r\n      {{ 'Extract Text (OCR)' | t }}\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"progress-section\" *ngIf=\"isProcessing\">\r\n    <mat-spinner diameter=\"40\"></mat-spinner>\r\n    <span>{{ 'Processing' | t }}: {{ progress }}%</span>\r\n  </div>\r\n\r\n  <div class=\"progress-section\" *ngIf=\"isUploading\">\r\n    <mat-spinner diameter=\"40\"></mat-spinner>\r\n    <span>{{ 'Uploading' | t }}...</span>\r\n  </div>\r\n\r\n  <div class=\"pdf-preview-section\" *ngIf=\"pdfUrl\">\r\n    <div class=\"pdf-preview-header\">\r\n      <h3>{{ 'PDF Preview' | t }}</h3>\r\n      <button\r\n        mat-raised-button\r\n        color=\"primary\"\r\n        (click)=\"printPdf()\"\r\n        class=\"print-pdf-button\"\r\n      >\r\n        <mat-icon>print</mat-icon>\r\n        {{ 'Print PDF' | t }}\r\n      </button>\r\n    </div>\r\n    <iframe\r\n      [src]=\"pdfUrl\"\r\n      class=\"pdf-iframe\"\r\n      type=\"application/pdf\"\r\n    ></iframe>\r\n  </div>\r\n\r\n  <div class=\"text-section\" *ngIf=\"extractedText\">\r\n    <h3>{{ 'Extracted Text' | t }}</h3>\r\n    <textarea [(ngModel)]=\"extractedText\" rows=\"10\" class=\"text-area\"></textarea>\r\n\r\n    <div class=\"translation-actions\">\r\n      <mat-select [(ngModel)]=\"selectedTargetLang\" placeholder=\"{{ 'Select target language' | t }}\" class=\"lang-select\">\r\n        <mat-option value=\"en\">English</mat-option>\r\n        <mat-option value=\"es\">Espa\u00F1ol</mat-option>\r\n        <mat-option value=\"fr\">Fran\u00E7ais</mat-option>\r\n        <mat-option value=\"de\">Deutsch</mat-option>\r\n        <mat-option value=\"it\">Italiano</mat-option>\r\n        <mat-option value=\"pt\">Portugu\u00EAs</mat-option>\r\n        <mat-option value=\"ru\">\u0420\u0443\u0441\u0441\u043A\u0438\u0439</mat-option>\r\n        <mat-option value=\"uk\">\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430</mat-option>\r\n        <mat-option value=\"ja\">\u65E5\u672C\u8A9E</mat-option>\r\n        <mat-option value=\"zh\">\u4E2D\u6587</mat-option>\r\n        <mat-option value=\"ar\">\u0627\u0644\u0639\u0631\u0628\u064A\u0629</mat-option>\r\n      </mat-select>\r\n\r\n      <button\r\n        mat-raised-button\r\n        color=\"primary\"\r\n        (click)=\"translateText(selectedTargetLang)\"\r\n        [disabled]=\"isTranslating\"\r\n      >\r\n        <mat-icon>translate</mat-icon>\r\n        {{ 'Translate' | t }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"translated-section\" *ngIf=\"translatedText\">\r\n    <h3>{{ 'Translated Text' | t }}</h3>\r\n    <textarea [(ngModel)]=\"translatedText\" rows=\"10\" class=\"text-area\"></textarea>\r\n    <button\r\n      mat-raised-button\r\n      color=\"primary\"\r\n      (click)=\"printTranslatedText()\"\r\n      class=\"print-button\"\r\n    >\r\n      <mat-icon>print</mat-icon>\r\n      {{ 'Print' | t }}\r\n    </button>\r\n  </div>\r\n</div>\r\n", styles: [".pdf-upload-container {\r\n  padding: 20px;\r\n  border: 1px solid #ddd;\r\n  border-radius: 8px;\r\n  background: #f9f9f9;\r\n}\r\n\r\n.upload-section {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.file-name {\r\n  flex: 1;\r\n  font-size: 14px;\r\n  color: #666;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.actions-section {\r\n  display: flex;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.progress-section {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 16px;\r\n  padding: 12px;\r\n  background: #e3f2fd;\r\n  border-radius: 4px;\r\n}\r\n\r\n.text-section,\r\n.translated-section {\r\n  margin-top: 20px;\r\n}\r\n\r\n.text-section h3,\r\n.translated-section h3 {\r\n  margin: 0 0 12px 0;\r\n  font-size: 16px;\r\n  color: #333;\r\n}\r\n\r\n.text-area {\r\n  width: 100%;\r\n  padding: 12px;\r\n  border: 1px solid #ddd;\r\n  border-radius: 4px;\r\n  font-family: monospace;\r\n  font-size: 14px;\r\n  line-height: 1.5;\r\n  resize: vertical;\r\n  background: white;\r\n}\r\n\r\n.translation-actions {\r\n  display: flex;\r\n  gap: 12px;\r\n  margin-top: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.lang-select {\r\n  min-width: 200px;\r\n}\r\n\r\n.print-button {\r\n  margin-top: 12px;\r\n}\r\n\r\n/* PDF Preview Section */\r\n.pdf-preview-section {\r\n  margin-top: 20px;\r\n  border: 1px solid #e2e8f0;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  background: #f8fafc;\r\n}\r\n\r\n.pdf-preview-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 16px 20px;\r\n  background: #ffffff;\r\n  border-bottom: 1px solid #e2e8f0;\r\n}\r\n\r\n.pdf-preview-header h3 {\r\n  margin: 0;\r\n  font-size: 16px;\r\n  font-weight: 600;\r\n  color: #0f172a;\r\n}\r\n\r\n.print-pdf-button {\r\n  height: 36px;\r\n  font-size: 14px;\r\n}\r\n\r\n.pdf-iframe {\r\n  width: 100%;\r\n  height: 600px;\r\n  border: none;\r\n  background: #ffffff;\r\n}\r\n\r\n/* Responsive */\r\n@media (max-width: 768px) {\r\n  .pdf-iframe {\r\n    height: 400px;\r\n  }\r\n\r\n  .pdf-preview-header {\r\n    flex-direction: column;\r\n    gap: 12px;\r\n    align-items: flex-start;\r\n  }\r\n}\r\n"] }]
    }], () => [{ type: i1.PdfService }, { type: i2.MatSnackBar }, { type: i0.ChangeDetectorRef }, { type: i0.NgZone }, { type: i3.DomSanitizer }], { pdfUploaded: [{
            type: Output
        }], textExtracted: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PdfUploadComponent, { className: "PdfUploadComponent", filePath: "app/core/components/pdf-upload/pdf-upload.component.ts", lineNumber: 31 }); })();
//# sourceMappingURL=pdf-upload.component.js.map