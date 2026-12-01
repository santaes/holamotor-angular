import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "../../services/inventory.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/card";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/input";
import * as i8 from "@angular/material/progress-spinner";
import * as i9 from "@angular/material/table";
import * as i10 from "@angular/material/tooltip";
import * as i11 from "@angular/material/button";
import * as i12 from "@angular/forms";
function InventoryListComponent_div_28_th_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "C\u00F3digo"));
} }
function InventoryListComponent_div_28_td_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r2 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r2.codigo);
} }
function InventoryListComponent_div_28_th_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Nombre"));
} }
function InventoryListComponent_div_28_td_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(item_r3.nombre);
} }
function InventoryListComponent_div_28_th_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Categor\u00EDa"));
} }
function InventoryListComponent_div_28_td_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r4 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, item_r4.categoria));
} }
function InventoryListComponent_div_28_th_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Cantidad"));
} }
function InventoryListComponent_div_28_td_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "span", 27);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r5 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", ctx_r5.getStockColor(item_r5));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", item_r5.cantidad, " ", i0.ɵɵpipeBind1(3, 4, item_r5.unidadMedida));
} }
function InventoryListComponent_div_28_th_16_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Precio Venta"));
} }
function InventoryListComponent_div_28_td_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "money");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, item_r7.precioVenta || 0));
} }
function InventoryListComponent_div_28_th_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Estado"));
} }
function InventoryListComponent_div_28_td_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 26)(1, "span", 27);
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("--badge", (item_r8 == null ? null : item_r8.estado) === "Activo" ? "#16a34a" : "#64748b");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 3, item_r8.estado));
} }
function InventoryListComponent_div_28_th_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 25);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Acciones"));
} }
function InventoryListComponent_div_28_td_23_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "td", 26)(1, "button", 28);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵlistener("click", function InventoryListComponent_div_28_td_23_Template_button_click_1_listener() { const item_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.viewItem(item_r10.id)); });
    i0.ɵɵelementStart(3, "mat-icon");
    i0.ɵɵtext(4, "visibility");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "button", 28);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵlistener("click", function InventoryListComponent_div_28_td_23_Template_button_click_5_listener() { const item_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.editItem(item_r10.id)); });
    i0.ɵɵelementStart(7, "mat-icon");
    i0.ɵɵtext(8, "edit");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 29);
    i0.ɵɵpipe(10, "t");
    i0.ɵɵlistener("click", function InventoryListComponent_div_28_td_23_Template_button_click_9_listener() { const item_r10 = i0.ɵɵrestoreView(_r9).$implicit; const ctx_r5 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r5.deleteItem(item_r10.id)); });
    i0.ɵɵelementStart(11, "mat-icon");
    i0.ɵɵtext(12, "delete");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(2, 3, "Ver detalles"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(6, 5, "Editar"));
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(10, 7, "Eliminar"));
} }
function InventoryListComponent_div_28_tr_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 30);
} }
function InventoryListComponent_div_28_tr_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "tr", 31);
} }
function InventoryListComponent_div_28_div_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 32)(1, "mat-icon");
    i0.ɵɵtext(2, "inventory_2");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay items en el inventario"));
} }
function InventoryListComponent_div_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 11)(1, "mat-card")(2, "table", 12);
    i0.ɵɵelementContainerStart(3, 13);
    i0.ɵɵtemplate(4, InventoryListComponent_div_28_th_4_Template, 3, 3, "th", 14)(5, InventoryListComponent_div_28_td_5_Template, 3, 1, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(6, 16);
    i0.ɵɵtemplate(7, InventoryListComponent_div_28_th_7_Template, 3, 3, "th", 14)(8, InventoryListComponent_div_28_td_8_Template, 2, 1, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(9, 17);
    i0.ɵɵtemplate(10, InventoryListComponent_div_28_th_10_Template, 3, 3, "th", 14)(11, InventoryListComponent_div_28_td_11_Template, 3, 3, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(12, 18);
    i0.ɵɵtemplate(13, InventoryListComponent_div_28_th_13_Template, 3, 3, "th", 14)(14, InventoryListComponent_div_28_td_14_Template, 4, 6, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(15, 19);
    i0.ɵɵtemplate(16, InventoryListComponent_div_28_th_16_Template, 3, 3, "th", 14)(17, InventoryListComponent_div_28_td_17_Template, 3, 3, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(18, 20);
    i0.ɵɵtemplate(19, InventoryListComponent_div_28_th_19_Template, 3, 3, "th", 14)(20, InventoryListComponent_div_28_td_20_Template, 4, 5, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵelementContainerStart(21, 21);
    i0.ɵɵtemplate(22, InventoryListComponent_div_28_th_22_Template, 3, 3, "th", 14)(23, InventoryListComponent_div_28_td_23_Template, 13, 9, "td", 15);
    i0.ɵɵelementContainerEnd();
    i0.ɵɵtemplate(24, InventoryListComponent_div_28_tr_24_Template, 1, 0, "tr", 22)(25, InventoryListComponent_div_28_tr_25_Template, 1, 0, "tr", 23);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(26, InventoryListComponent_div_28_div_26_Template, 6, 3, "div", 24);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r5 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("dataSource", ctx_r5.items);
    i0.ɵɵadvance(22);
    i0.ɵɵproperty("matHeaderRowDef", ctx_r5.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("matRowDefColumns", ctx_r5.displayedColumns);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r5.items.length === 0);
} }
function InventoryListComponent_ng_template_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 33);
    i0.ɵɵelement(1, "mat-spinner", 34);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando inventario..."));
} }
export class InventoryListComponent {
    inventoryService;
    router;
    snackBar;
    items = [];
    displayedColumns = ['codigo', 'nombre', 'categoria', 'cantidad', 'precioVenta', 'estado', 'acciones'];
    isLoading = true;
    searchTerm = '';
    showLowStockOnly = false;
    constructor(inventoryService, router, snackBar) {
        this.inventoryService = inventoryService;
        this.router = router;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        this.loadItems();
    }
    loadItems() {
        this.isLoading = true;
        if (this.showLowStockOnly) {
            this.inventoryService.getLowStockItems().subscribe({
                next: (data) => {
                    this.items = data;
                    this.isLoading = false;
                },
                error: (error) => {
                    console.error('Error loading low stock items:', error);
                    this.snackBar.open(t('Error al cargar items'), t('Cerrar'), { duration: 3000 });
                    this.isLoading = false;
                }
            });
        }
        else {
            this.inventoryService.getInventoryItems().subscribe({
                next: (data) => {
                    this.items = data;
                    this.isLoading = false;
                },
                error: (error) => {
                    console.error('Error loading items:', error);
                    this.snackBar.open(t('Error al cargar items'), t('Cerrar'), { duration: 3000 });
                    this.isLoading = false;
                }
            });
        }
    }
    search() {
        if (this.searchTerm.trim()) {
            this.inventoryService.searchInventoryItems(this.searchTerm).subscribe({
                next: (data) => {
                    this.items = data;
                },
                error: (error) => {
                    console.error('Error searching items:', error);
                }
            });
        }
        else {
            this.loadItems();
        }
    }
    toggleLowStock() {
        this.showLowStockOnly = !this.showLowStockOnly;
        this.loadItems();
    }
    viewItem(id) {
        this.router.navigate(['/inventario', id]);
    }
    editItem(id) {
        this.router.navigate(['/inventario', id, 'edit']);
    }
    createItem() {
        this.router.navigate(['/inventario/new']);
    }
    deleteItem(id) {
        if (confirm(t('¿Está seguro de eliminar este item?'))) {
            this.inventoryService.deleteInventoryItem(id).subscribe({
                next: () => {
                    this.snackBar.open(t('Item eliminado exitosamente'), t('Cerrar'), { duration: 3000 });
                    this.loadItems();
                },
                error: (error) => {
                    console.error('Error deleting item:', error);
                    this.snackBar.open(t('Error al eliminar item'), t('Cerrar'), { duration: 3000 });
                }
            });
        }
    }
    isLowStock(item) {
        return item.cantidad <= item.cantidadMinima;
    }
    getStockColor(item) {
        if (this.isLowStock(item))
            return '#f44336';
        if (item.cantidad <= item.cantidadMaxima * 0.5)
            return '#ff9800';
        return '#4caf50';
    }
    static ɵfac = function InventoryListComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InventoryListComponent)(i0.ɵɵdirectiveInject(i1.InventoryService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InventoryListComponent, selectors: [["app-inventory-list"]], decls: 31, vars: 26, consts: [["loading", ""], [1, "inventory-list-container"], [1, "header-section"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "search-section"], ["appearance", "outline", 1, "search-field"], ["matInput", "", 3, "ngModelChange", "keyup.enter", "ngModel", "placeholder"], ["matSuffix", ""], ["mat-raised-button", "", "color", "accent", 3, "click"], ["mat-button", "", 1, "toggle-button", 3, "click"], ["class", "table-section", 4, "ngIf", "ngIfElse"], [1, "table-section"], ["mat-table", "", 1, "inventory-table", 3, "dataSource"], ["matColumnDef", "codigo"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "nombre"], ["matColumnDef", "categoria"], ["matColumnDef", "cantidad"], ["matColumnDef", "precioVenta"], ["matColumnDef", "estado"], ["matColumnDef", "acciones"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], ["class", "no-data", 4, "ngIf"], ["mat-header-cell", ""], ["mat-cell", ""], [1, "badge"], ["mat-icon-button", "", 3, "click", "matTooltip"], ["mat-icon-button", "", "color", "warn", 3, "click", "matTooltip"], ["mat-header-row", ""], ["mat-row", ""], [1, "no-data"], [1, "loading-container"], ["diameter", "50"]], template: function InventoryListComponent_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "button", 3);
            i0.ɵɵlistener("click", function InventoryListComponent_Template_button_click_5_listener() { return ctx.createItem(); });
            i0.ɵɵelementStart(6, "mat-icon");
            i0.ɵɵtext(7, "add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(8);
            i0.ɵɵpipe(9, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 4)(11, "mat-form-field", 5)(12, "mat-label");
            i0.ɵɵtext(13);
            i0.ɵɵpipe(14, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "input", 6);
            i0.ɵɵpipe(16, "t");
            i0.ɵɵtwoWayListener("ngModelChange", function InventoryListComponent_Template_input_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.searchTerm, $event) || (ctx.searchTerm = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("keyup.enter", function InventoryListComponent_Template_input_keyup_enter_15_listener() { return ctx.search(); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(17, "mat-icon", 7);
            i0.ɵɵtext(18, "search");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "button", 8);
            i0.ɵɵlistener("click", function InventoryListComponent_Template_button_click_19_listener() { return ctx.search(); });
            i0.ɵɵtext(20);
            i0.ɵɵpipe(21, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "button", 9);
            i0.ɵɵlistener("click", function InventoryListComponent_Template_button_click_22_listener() { return ctx.toggleLowStock(); });
            i0.ɵɵelementStart(23, "mat-icon");
            i0.ɵɵtext(24);
            i0.ɵɵelementEnd();
            i0.ɵɵtext(25);
            i0.ɵɵpipe(26, "t");
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(28, InventoryListComponent_div_28_Template, 27, 4, "div", 10)(29, InventoryListComponent_ng_template_29_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            const loading_r11 = i0.ɵɵreference(30);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 12, "Inventario"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(9, 14, "Nuevo Item"), " ");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(14, 16, "Buscar item"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.searchTerm);
            i0.ɵɵproperty("placeholder", i0.ɵɵpipeBind1(16, 18, "C\u00F3digo, nombre, categor\u00EDa..."));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(21, 20, "Buscar"));
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("warning-mode", ctx.showLowStockOnly);
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.showLowStockOnly ? "visibility_off" : "warning");
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.showLowStockOnly ? i0.ɵɵpipeBind1(26, 22, "Ver Todos") : i0.ɵɵpipeBind1(27, 24, "Stock Bajo"), " ");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r11);
        } }, dependencies: [CommonModule, i4.NgIf, MatCardModule, i5.MatCard, MatIconModule, i6.MatIcon, MatFormFieldModule, i7.MatFormField, i7.MatLabel, i7.MatSuffix, MatInputModule, i7.MatInput, MatProgressSpinnerModule, i8.MatProgressSpinner, MatTableModule, i9.MatTable, i9.MatHeaderCellDef, i9.MatHeaderRowDef, i9.MatColumnDef, i9.MatCellDef, i9.MatRowDef, i9.MatHeaderCell, i9.MatCell, i9.MatHeaderRow, i9.MatRow, MatTooltipModule, i10.MatTooltip, MatButtonModule, i11.MatButton, i11.MatIconButton, FormsModule, i12.DefaultValueAccessor, i12.NgControlStatus, i12.NgModel, TranslatePipe,
            MoneyPipe], styles: ["\r\n\r\n.toggle-button.warning-mode[_ngcontent-%COMP%] {\r\n  color: var(--hm-danger);\r\n}\r\n\r\n.toggle-button.warning-mode[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\r\n  color: var(--hm-danger);\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InventoryListComponent, [{
        type: Component,
        args: [{ selector: 'app-inventory-list', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatFormFieldModule,
                    MatInputModule,
                    MatProgressSpinnerModule,
                    MatTableModule,
                    MatTooltipModule,
                    MatButtonModule,
                    TranslatePipe,
                    MoneyPipe,
                    FormsModule], template: "<div class=\"inventory-list-container\">\n  <div class=\"header-section\">\n    <h1>{{ 'Inventario' | t }}</h1>\n    <button mat-raised-button color=\"primary\" (click)=\"createItem()\">\n      <mat-icon>add</mat-icon>\n      {{ 'Nuevo Item' | t }}\n    </button>\n  </div>\n\n  <div class=\"search-section\">\n    <mat-form-field appearance=\"outline\" class=\"search-field\">\n      <mat-label>{{ 'Buscar item' | t }}</mat-label>\n      <input matInput [(ngModel)]=\"searchTerm\" (keyup.enter)=\"search()\" [placeholder]=\"'C\u00F3digo, nombre, categor\u00EDa...' | t\">\n      <mat-icon matSuffix>search</mat-icon>\n    </mat-form-field>\n    <button mat-raised-button color=\"accent\" (click)=\"search()\">{{ 'Buscar' | t }}</button>\n    <button mat-button class=\"toggle-button\" [class.warning-mode]=\"showLowStockOnly\" (click)=\"toggleLowStock()\">\n      <mat-icon>{{ showLowStockOnly ? 'visibility_off' : 'warning' }}</mat-icon>\n      {{ showLowStockOnly ? ('Ver Todos' | t) : ('Stock Bajo' | t) }}\n    </button>\n  </div>\n\n  <div class=\"table-section\" *ngIf=\"!isLoading; else loading\">\n    <mat-card>\n      <table mat-table [dataSource]=\"items\" class=\"inventory-table\">\n        <ng-container matColumnDef=\"codigo\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'C\u00F3digo' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">\n            <strong>{{ item.codigo }}</strong>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"nombre\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Nombre' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">{{ item.nombre }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"categoria\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Categor\u00EDa' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">{{ item.categoria | t }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"cantidad\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Cantidad' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">\n            <span class=\"badge\" [style.--badge]=\"getStockColor(item)\">{{ item.cantidad }} {{ item.unidadMedida | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"precioVenta\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Precio Venta' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">{{ (item.precioVenta || 0) | money }}</td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"estado\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Estado' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">\n            <span class=\"badge\" [style.--badge]=\"item?.estado === 'Activo' ? '#16a34a' : '#64748b'\">{{ item.estado | t }}</span>\n          </td>\n        </ng-container>\n\n        <ng-container matColumnDef=\"acciones\">\n          <th mat-header-cell *matHeaderCellDef>{{ 'Acciones' | t }}</th>\n          <td mat-cell *matCellDef=\"let item\">\n            <button mat-icon-button (click)=\"viewItem(item.id)\" [matTooltip]=\"'Ver detalles' | t\">\n              <mat-icon>visibility</mat-icon>\n            </button>\n            <button mat-icon-button (click)=\"editItem(item.id)\" [matTooltip]=\"'Editar' | t\">\n              <mat-icon>edit</mat-icon>\n            </button>\n            <button mat-icon-button color=\"warn\" (click)=\"deleteItem(item.id)\" [matTooltip]=\"'Eliminar' | t\">\n              <mat-icon>delete</mat-icon>\n            </button>\n          </td>\n        </ng-container>\n\n        <tr mat-header-row *matHeaderRowDef=\"displayedColumns\"></tr>\n        <tr mat-row *matRowDef=\"let row; columns: displayedColumns\"></tr>\n      </table>\n\n      <div class=\"no-data\" *ngIf=\"items.length === 0\">\n        <mat-icon>inventory_2</mat-icon>\n        <p>{{ 'No hay items en el inventario' | t }}</p>\n      </div>\n    </mat-card>\n  </div>\n\n  <ng-template #loading>\n    <div class=\"loading-container\">\n      <mat-spinner diameter=\"50\"></mat-spinner>\n      <p>{{ 'Cargando inventario...' | t }}</p>\n    </div>\n  </ng-template>\n</div>\n", styles: ["/* Layout inherited from global design system (styles.scss) */\r\n\r\n.toggle-button.warning-mode {\r\n  color: var(--hm-danger);\r\n}\r\n\r\n.toggle-button.warning-mode mat-icon {\r\n  color: var(--hm-danger);\r\n}\r\n"] }]
    }], () => [{ type: i1.InventoryService }, { type: i2.Router }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InventoryListComponent, { className: "InventoryListComponent", filePath: "app/features/inventario/components/inventory-list/inventory-list.component.ts", lineNumber: 38 }); })();
//# sourceMappingURL=inventory-list.component.js.map