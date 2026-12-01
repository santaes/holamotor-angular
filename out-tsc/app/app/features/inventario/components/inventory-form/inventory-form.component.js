import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import { Validators } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/router";
import * as i3 from "../../services/inventory.service";
import * as i4 from "@angular/material/snack-bar";
import * as i5 from "@angular/material/card";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/input";
import * as i8 from "@angular/material/select";
import * as i9 from "@angular/material/button";
export class InventoryFormComponent {
    fb;
    router;
    route;
    inventoryService;
    snackBar;
    inventoryForm;
    isEditMode = false;
    itemId = null;
    pageTitle = 'Nuevo Item de Inventario';
    constructor(fb, router, route, inventoryService, snackBar) {
        this.fb = fb;
        this.router = router;
        this.route = route;
        this.inventoryService = inventoryService;
        this.snackBar = snackBar;
        this.inventoryForm = this.createForm();
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.itemId = +id;
            this.isEditMode = true;
            this.pageTitle = 'Editar Item de Inventario';
            this.loadItem(this.itemId);
        }
    }
    createForm() {
        return this.fb.group({
            codigo: ['', [Validators.required]],
            nombre: ['', [Validators.required]],
            descripcion: ['', [Validators.required]],
            categoria: ['', [Validators.required]],
            marca: ['', [Validators.required]],
            cantidad: [0, [Validators.required, Validators.min(0)]],
            cantidadMinima: [0, [Validators.required, Validators.min(0)]],
            cantidadMaxima: [0, [Validators.required, Validators.min(0)]],
            unidadMedida: ['', [Validators.required]],
            precioCompra: [0, [Validators.required, Validators.min(0)]],
            precioVenta: [0, [Validators.required, Validators.min(0)]],
            ubicacion: ['', [Validators.required]],
            proveedorId: [''],
            proveedorNombre: [''],
            estado: ['Activo', [Validators.required]]
        });
    }
    loadItem(id) {
        this.inventoryService.getInventoryItemById(id).subscribe({
            next: (item) => {
                this.inventoryForm.patchValue(item);
            },
            error: (error) => {
                console.error('Error loading item:', error);
                this.snackBar.open(t('Error al cargar item'), t('Cerrar'), { duration: 3000 });
            }
        });
    }
    onSubmit() {
        if (this.inventoryForm.valid) {
            const item = {
                ...this.inventoryForm.value
            };
            if (this.isEditMode && this.itemId) {
                this.inventoryService.updateInventoryItem(this.itemId, item).subscribe({
                    next: () => {
                        this.snackBar.open(t('Item actualizado exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/inventario']);
                    },
                    error: (error) => {
                        console.error('Error updating item:', error);
                        this.snackBar.open(t('Error al actualizar item'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
            else {
                this.inventoryService.createInventoryItem(item).subscribe({
                    next: () => {
                        this.snackBar.open(t('Item creado exitosamente'), t('Cerrar'), { duration: 3000 });
                        this.router.navigate(['/inventario']);
                    },
                    error: (error) => {
                        console.error('Error creating item:', error);
                        this.snackBar.open(t('Error al crear item'), t('Cerrar'), { duration: 3000 });
                    }
                });
            }
        }
    }
    cancel() {
        this.router.navigate(['/inventario']);
    }
    getErrorMessage(field) {
        const control = this.inventoryForm.get(field);
        if (control?.hasError('required')) {
            return t('Este campo es requerido');
        }
        if (control?.hasError('min')) {
            return t('Valor mínimo es 0');
        }
        return '';
    }
    static ɵfac = function InventoryFormComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InventoryFormComponent)(i0.ɵɵdirectiveInject(i1.FormBuilder), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i2.ActivatedRoute), i0.ɵɵdirectiveInject(i3.InventoryService), i0.ɵɵdirectiveInject(i4.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InventoryFormComponent, selectors: [["app-inventory-form"]], decls: 155, vars: 100, consts: [[1, "inventory-form-container"], [1, "header-section"], ["mat-button", "", 3, "click"], [1, "form-card"], [3, "ngSubmit", "formGroup"], [1, "form-row"], ["appearance", "outline"], ["matInput", "", "formControlName", "codigo", "required", ""], ["matInput", "", "formControlName", "nombre", "required", ""], ["matInput", "", "formControlName", "categoria", "required", ""], ["matInput", "", "formControlName", "marca", "required", ""], ["appearance", "outline", 1, "full-width"], ["matInput", "", "formControlName", "descripcion", "rows", "3", "required", ""], ["matInput", "", "formControlName", "cantidad", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "cantidadMinima", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "cantidadMaxima", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "unidadMedida", "required", "", 3, "placeholder"], ["matInput", "", "formControlName", "ubicacion", "required", "", 3, "placeholder"], ["matInput", "", "formControlName", "precioCompra", "type", "number", "min", "0", "required", ""], ["matPrefix", ""], ["matInput", "", "formControlName", "precioVenta", "type", "number", "min", "0", "required", ""], ["matInput", "", "formControlName", "proveedorId", "type", "number"], ["matInput", "", "formControlName", "proveedorNombre"], ["formControlName", "estado"], ["value", "Activo"], ["value", "Inactivo"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"]], template: function InventoryFormComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 2);
            i0.ɵɵlistener("click", function InventoryFormComponent_Template_button_click_5_listener() { return ctx.cancel(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "arrow_back");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "mat-card", 3)(11, "form", 4);
            i0.ɵɵlistener("ngSubmit", function InventoryFormComponent_Template_form_ngSubmit_11_listener() { return ctx.onSubmit(); });
            i0.ɵɵelementStart(12, "mat-card-content")(13, "h2");
            i0.ɵɵtext(14);
            i0.ɵɵpipe(15, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 5)(17, "mat-form-field", 6)(18, "mat-label");
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(21, "input", 7);
            i0.ɵɵelementStart(22, "mat-error");
            i0.ɵɵtext(23);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "mat-form-field", 6)(25, "mat-label");
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(28, "input", 8);
            i0.ɵɵelementStart(29, "mat-error");
            i0.ɵɵtext(30);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(31, "div", 5)(32, "mat-form-field", 6)(33, "mat-label");
            i0.ɵɵtext(34);
            i0.ɵɵpipe(35, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(36, "input", 9);
            i0.ɵɵelementStart(37, "mat-error");
            i0.ɵɵtext(38);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(39, "mat-form-field", 6)(40, "mat-label");
            i0.ɵɵtext(41);
            i0.ɵɵpipe(42, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(43, "input", 10);
            i0.ɵɵelementStart(44, "mat-error");
            i0.ɵɵtext(45);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(46, "mat-form-field", 11)(47, "mat-label");
            i0.ɵɵtext(48);
            i0.ɵɵpipe(49, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(50, "textarea", 12);
            i0.ɵɵelementStart(51, "mat-error");
            i0.ɵɵtext(52);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(53, "h2");
            i0.ɵɵtext(54);
            i0.ɵɵpipe(55, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(56, "div", 5)(57, "mat-form-field", 6)(58, "mat-label");
            i0.ɵɵtext(59);
            i0.ɵɵpipe(60, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(61, "input", 13);
            i0.ɵɵelementStart(62, "mat-error");
            i0.ɵɵtext(63);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(64, "mat-form-field", 6)(65, "mat-label");
            i0.ɵɵtext(66);
            i0.ɵɵpipe(67, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(68, "input", 14);
            i0.ɵɵelementStart(69, "mat-error");
            i0.ɵɵtext(70);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(71, "mat-form-field", 6)(72, "mat-label");
            i0.ɵɵtext(73);
            i0.ɵɵpipe(74, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(75, "input", 15);
            i0.ɵɵelementStart(76, "mat-error");
            i0.ɵɵtext(77);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(78, "div", 5)(79, "mat-form-field", 6)(80, "mat-label");
            i0.ɵɵtext(81);
            i0.ɵɵpipe(82, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(83, "input", 16);
            i0.ɵɵpipe(84, "t");
            i0.ɵɵelementStart(85, "mat-error");
            i0.ɵɵtext(86);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(87, "mat-form-field", 6)(88, "mat-label");
            i0.ɵɵtext(89);
            i0.ɵɵpipe(90, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(91, "input", 17);
            i0.ɵɵpipe(92, "t");
            i0.ɵɵelementStart(93, "mat-error");
            i0.ɵɵtext(94);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(95, "h2");
            i0.ɵɵtext(96);
            i0.ɵɵpipe(97, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(98, "div", 5)(99, "mat-form-field", 6)(100, "mat-label");
            i0.ɵɵtext(101);
            i0.ɵɵpipe(102, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(103, "input", 18);
            i0.ɵɵelementStart(104, "span", 19);
            i0.ɵɵtext(105, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(106, "mat-error");
            i0.ɵɵtext(107);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(108, "mat-form-field", 6)(109, "mat-label");
            i0.ɵɵtext(110);
            i0.ɵɵpipe(111, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(112, "input", 20);
            i0.ɵɵelementStart(113, "span", 19);
            i0.ɵɵtext(114, "\u20AC");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "mat-error");
            i0.ɵɵtext(116);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(117, "h2");
            i0.ɵɵtext(118);
            i0.ɵɵpipe(119, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(120, "div", 5)(121, "mat-form-field", 6)(122, "mat-label");
            i0.ɵɵtext(123);
            i0.ɵɵpipe(124, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(125, "input", 21);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(126, "mat-form-field", 6)(127, "mat-label");
            i0.ɵɵtext(128);
            i0.ɵɵpipe(129, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(130, "input", 22);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(131, "h2");
            i0.ɵɵtext(132);
            i0.ɵɵpipe(133, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(134, "mat-form-field", 11)(135, "mat-label");
            i0.ɵɵtext(136);
            i0.ɵɵpipe(137, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(138, "mat-select", 23)(139, "mat-option", 24);
            i0.ɵɵtext(140);
            i0.ɵɵpipe(141, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(142, "mat-option", 25);
            i0.ɵɵtext(143);
            i0.ɵɵpipe(144, "t");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(145, "mat-card-actions", 26)(146, "button", 27);
            i0.ɵɵlistener("click", function InventoryFormComponent_Template_button_click_146_listener() { return ctx.cancel(); });
            i0.ɵɵtext(147);
            i0.ɵɵpipe(148, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(149, "button", 28)(150, "mat-icon");
            i0.ɵɵtext(151, "save");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(152);
            i0.ɵɵpipe(153, "t");
            i0.ɵɵpipe(154, "t");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 42, ctx.pageTitle));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 44, "Volver"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("formGroup", ctx.inventoryForm);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(15, 46, "Informaci\u00F3n General"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 48, "C\u00F3digo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("codigo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(27, 50, "Nombre"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("nombre"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(35, 52, "Categor\u00EDa"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("categoria"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(42, 54, "Marca"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("marca"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(49, 56, "Descripci\u00F3n"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("descripcion"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(55, 58, "Inventario y Stock"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(60, 60, "Cantidad"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("cantidad"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(67, 62, "Cantidad M\u00EDnima"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("cantidadMinima"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(74, 64, "Cantidad M\u00E1xima"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("cantidadMaxima"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(82, 66, "Unidad de Medida"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(84, 68, "unidad, kg, litros..."));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("unidadMedida"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(90, 70, "Ubicaci\u00F3n"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(92, 72, "Estante, pasillo..."));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("ubicacion"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(97, 74, "Precios"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(102, 76, "Precio de Compra"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("precioCompra"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(111, 78, "Precio de Venta"));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.getErrorMessage("precioVenta"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(119, 80, "Proveedor"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(124, 82, "ID Proveedor"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(129, 84, "Nombre Proveedor"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(133, 86, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(137, 88, "Estado"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(141, 90, "Activo"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(144, 92, "Inactivo"));
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(148, 94, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.inventoryForm.invalid);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.isEditMode ? i0.ɵɵpipeBind1(153, 96, "Actualizar") : i0.ɵɵpipeBind1(154, 98, "Guardar"), " ");
        } }, dependencies: [CommonModule,
            MatCardModule, i5.MatCard, i5.MatCardActions, i5.MatCardContent, MatIconModule, i6.MatIcon, MatFormFieldModule, i7.MatFormField, i7.MatLabel, i7.MatError, i7.MatPrefix, MatInputModule, i7.MatInput, MatSelectModule, i8.MatSelect, i8.MatOption, MatButtonModule, i9.MatButton, ReactiveFormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinValidator, i1.FormGroupDirective, i1.FormControlName, TranslatePipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InventoryFormComponent, [{
        type: Component,
        args: [{ selector: 'app-inventory-form', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatSelectModule,
                    MatButtonModule,
                    TranslatePipe,
                    ReactiveFormsModule], template: "<div class=\"inventory-form-container\">\n  <div class=\"header-section\">\n    <h1>{{ pageTitle | t }}</h1>\n    <button mat-button (click)=\"cancel()\">\n      <mat-icon>arrow_back</mat-icon>\n      {{ 'Volver' | t }}\n    </button>\n  </div>\n\n  <mat-card class=\"form-card\">\n    <form [formGroup]=\"inventoryForm\" (ngSubmit)=\"onSubmit()\">\n      <mat-card-content>\n        <h2>{{ 'Informaci\u00F3n General' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'C\u00F3digo' | t }}</mat-label>\n            <input matInput formControlName=\"codigo\" required>\n            <mat-error>{{ getErrorMessage('codigo') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Nombre' | t }}</mat-label>\n            <input matInput formControlName=\"nombre\" required>\n            <mat-error>{{ getErrorMessage('nombre') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Categor\u00EDa' | t }}</mat-label>\n            <input matInput formControlName=\"categoria\" required>\n            <mat-error>{{ getErrorMessage('categoria') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Marca' | t }}</mat-label>\n            <input matInput formControlName=\"marca\" required>\n            <mat-error>{{ getErrorMessage('marca') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Descripci\u00F3n' | t }}</mat-label>\n          <textarea matInput formControlName=\"descripcion\" rows=\"3\" required></textarea>\n          <mat-error>{{ getErrorMessage('descripcion') }}</mat-error>\n        </mat-form-field>\n\n        <h2>{{ 'Inventario y Stock' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Cantidad' | t }}</mat-label>\n            <input matInput formControlName=\"cantidad\" type=\"number\" min=\"0\" required>\n            <mat-error>{{ getErrorMessage('cantidad') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Cantidad M\u00EDnima' | t }}</mat-label>\n            <input matInput formControlName=\"cantidadMinima\" type=\"number\" min=\"0\" required>\n            <mat-error>{{ getErrorMessage('cantidadMinima') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Cantidad M\u00E1xima' | t }}</mat-label>\n            <input matInput formControlName=\"cantidadMaxima\" type=\"number\" min=\"0\" required>\n            <mat-error>{{ getErrorMessage('cantidadMaxima') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Unidad de Medida' | t }}</mat-label>\n            <input matInput formControlName=\"unidadMedida\" required [placeholder]=\"'unidad, kg, litros...' | t\">\n            <mat-error>{{ getErrorMessage('unidadMedida') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Ubicaci\u00F3n' | t }}</mat-label>\n            <input matInput formControlName=\"ubicacion\" required [placeholder]=\"'Estante, pasillo...' | t\">\n            <mat-error>{{ getErrorMessage('ubicacion') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Precios' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Precio de Compra' | t }}</mat-label>\n            <input matInput formControlName=\"precioCompra\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('precioCompra') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Precio de Venta' | t }}</mat-label>\n            <input matInput formControlName=\"precioVenta\" type=\"number\" min=\"0\" required>\n            <span matPrefix>\u20AC</span>\n            <mat-error>{{ getErrorMessage('precioVenta') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Proveedor' | t }}</h2>\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'ID Proveedor' | t }}</mat-label>\n            <input matInput formControlName=\"proveedorId\" type=\"number\">\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>{{ 'Nombre Proveedor' | t }}</mat-label>\n            <input matInput formControlName=\"proveedorNombre\">\n          </mat-form-field>\n        </div>\n\n        <h2>{{ 'Estado' | t }}</h2>\n        <mat-form-field appearance=\"outline\" class=\"full-width\">\n          <mat-label>{{ 'Estado' | t }}</mat-label>\n          <mat-select formControlName=\"estado\">\n            <mat-option value=\"Activo\">{{ 'Activo' | t }}</mat-option>\n            <mat-option value=\"Inactivo\">{{ 'Inactivo' | t }}</mat-option>\n          </mat-select>\n        </mat-form-field>\n      </mat-card-content>\n\n      <mat-card-actions align=\"end\">\n        <button mat-button type=\"button\" (click)=\"cancel()\">{{ 'Cancelar' | t }}</button>\n        <button mat-raised-button color=\"primary\" type=\"submit\" [disabled]=\"inventoryForm.invalid\">\n          <mat-icon>save</mat-icon>\n          {{ isEditMode ? ('Actualizar' | t) : ('Guardar' | t) }}\n        </button>\n      </mat-card-actions>\n    </form>\n  </mat-card>\n</div>\n" }]
    }], () => [{ type: i1.FormBuilder }, { type: i2.Router }, { type: i2.ActivatedRoute }, { type: i3.InventoryService }, { type: i4.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InventoryFormComponent, { className: "InventoryFormComponent", filePath: "app/features/inventario/components/inventory-form/inventory-form.component.ts", lineNumber: 33 }); })();
//# sourceMappingURL=inventory-form.component.js.map