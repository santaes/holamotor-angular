import { Component } from '@angular/core';
import { MoneyPipe } from '../../../../core/pipes/money.pipe';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../services/inventory.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/card";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/progress-spinner";
import * as i8 from "@angular/material/button";
function InventoryDetailComponent_div_0_div_89_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 15)(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Descripci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item.descripcion);
} }
function InventoryDetailComponent_div_0_div_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 16)(1, "label");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "Proveedor:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item.proveedorNombre);
} }
function InventoryDetailComponent_div_0_div_91_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 17)(1, "mat-card", 18)(2, "mat-card-content")(3, "div", 19)(4, "mat-icon", 20);
    i0.ɵɵtext(5, "warning");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 21)(7, "h3");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "t");
    i0.ɵɵpipe(13, "t");
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(9, 5, "Alerta de Stock Bajo"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate4("", i0.ɵɵpipeBind1(12, 7, "La cantidad actual ("), "", ctx_r1.item == null ? null : ctx_r1.item.cantidad, "", i0.ɵɵpipeBind1(13, 9, ") est\u00E1 por debajo del m\u00EDnimo ("), "", ctx_r1.item == null ? null : ctx_r1.item.cantidadMinima, ")");
} }
function InventoryDetailComponent_div_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4)(3, "button", 5);
    i0.ɵɵlistener("click", function InventoryDetailComponent_div_0_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.router.navigate(["/inventario"])); });
    i0.ɵɵelementStart(4, "mat-icon");
    i0.ɵɵtext(5, "arrow_back");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "h1");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "button", 6);
    i0.ɵɵlistener("click", function InventoryDetailComponent_div_0_Template_button_click_9_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.editItem()); });
    i0.ɵɵelementStart(10, "mat-icon");
    i0.ɵɵtext(11, "edit");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div", 7)(15, "mat-card", 8)(16, "mat-card-header")(17, "mat-card-title");
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "mat-card-content")(21, "div", 9)(22, "div", 10)(23, "label");
    i0.ɵɵtext(24);
    i0.ɵɵpipe(25, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "span");
    i0.ɵɵtext(27);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 10)(29, "label");
    i0.ɵɵtext(30);
    i0.ɵɵpipe(31, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "span");
    i0.ɵɵtext(33);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "div", 10)(35, "label");
    i0.ɵɵtext(36);
    i0.ɵɵpipe(37, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "span");
    i0.ɵɵtext(39);
    i0.ɵɵpipe(40, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "div", 10)(42, "label");
    i0.ɵɵtext(43);
    i0.ɵɵpipe(44, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "span");
    i0.ɵɵtext(46);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(47, "div", 10)(48, "label");
    i0.ɵɵtext(49);
    i0.ɵɵpipe(50, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "span", 11);
    i0.ɵɵtext(52);
    i0.ɵɵpipe(53, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(54, "div", 10)(55, "label");
    i0.ɵɵtext(56);
    i0.ɵɵpipe(57, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "span");
    i0.ɵɵtext(59);
    i0.ɵɵpipe(60, "t");
    i0.ɵɵpipe(61, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(62, "div", 10)(63, "label");
    i0.ɵɵtext(64);
    i0.ɵɵpipe(65, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(66, "span");
    i0.ɵɵtext(67);
    i0.ɵɵpipe(68, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(69, "div", 10)(70, "label");
    i0.ɵɵtext(71);
    i0.ɵɵpipe(72, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "span");
    i0.ɵɵtext(74);
    i0.ɵɵpipe(75, "money");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(76, "div", 10)(77, "label");
    i0.ɵɵtext(78);
    i0.ɵɵpipe(79, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(80, "span");
    i0.ɵɵtext(81);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(82, "div", 10)(83, "label");
    i0.ɵɵtext(84);
    i0.ɵɵpipe(85, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "span", 11);
    i0.ɵɵtext(87);
    i0.ɵɵpipe(88, "t");
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(89, InventoryDetailComponent_div_0_div_89_Template, 6, 4, "div", 12)(90, InventoryDetailComponent_div_0_div_90_Template, 6, 4, "div", 13);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(91, InventoryDetailComponent_div_0_div_91_Template, 14, 11, "div", 14);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 34, "Detalle del Item"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(13, 36, "Editar"), " ");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(19, 38, "Informaci\u00F3n del Item"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(25, 40, "C\u00F3digo:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item == null ? null : ctx_r1.item.codigo);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(31, 42, "Nombre:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item == null ? null : ctx_r1.item.nombre);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(37, 44, "Categor\u00EDa:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(40, 46, ctx_r1.item == null ? null : ctx_r1.item.categoria));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(44, 48, "Marca:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item == null ? null : ctx_r1.item.marca);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(50, 50, "Cantidad:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", ctx_r1.getStockColor());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r1.item == null ? null : ctx_r1.item.cantidad, " ", i0.ɵɵpipeBind1(53, 52, ctx_r1.item == null ? null : ctx_r1.item.unidadMedida));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(57, 54, "Rango de Stock:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate4("", i0.ɵɵpipeBind1(60, 56, "Min:"), " ", ctx_r1.item == null ? null : ctx_r1.item.cantidadMinima, " ", i0.ɵɵpipeBind1(61, 58, "- Max:"), " ", ctx_r1.item == null ? null : ctx_r1.item.cantidadMaxima);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(65, 60, "Precio Compra:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(68, 62, (ctx_r1.item == null ? null : ctx_r1.item.precioCompra) || 0));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(72, 64, "Precio Venta:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(75, 66, (ctx_r1.item == null ? null : ctx_r1.item.precioVenta) || 0));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(79, 68, "Ubicaci\u00F3n:"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.item == null ? null : ctx_r1.item.ubicacion);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(85, 70, "Estado:"));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("--badge", (ctx_r1.item == null ? null : ctx_r1.item.estado) === "Activo" ? "#16a34a" : "#64748b");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(88, 72, ctx_r1.item == null ? null : ctx_r1.item.estado));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.item == null ? null : ctx_r1.item.descripcion);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.item == null ? null : ctx_r1.item.proveedorNombre);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.isLowStock());
} }
function InventoryDetailComponent_ng_template_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 22);
    i0.ɵɵelement(1, "mat-spinner", 23);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando informaci\u00F3n del item..."));
} }
export class InventoryDetailComponent {
    route;
    router;
    inventoryService;
    snackBar;
    item = null;
    isLoading = true;
    constructor(route, router, inventoryService, snackBar) {
        this.route = route;
        this.router = router;
        this.inventoryService = inventoryService;
        this.snackBar = snackBar;
    }
    ngOnInit() {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadItem(+id);
        }
    }
    loadItem(id) {
        this.isLoading = true;
        this.inventoryService.getInventoryItemById(id).subscribe({
            next: (item) => {
                this.item = item;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading item:', error);
                this.snackBar.open(t('Error al cargar item'), t('Cerrar'), { duration: 3000 });
                this.isLoading = false;
            }
        });
    }
    editItem() {
        if (this.item?.id) {
            this.router.navigate(['/inventario', this.item.id, 'edit']);
        }
    }
    isLowStock() {
        if (!this.item)
            return false;
        return this.item.cantidad <= this.item.cantidadMinima;
    }
    getStockColor() {
        if (!this.item)
            return '#999';
        if (this.isLowStock())
            return '#f44336';
        if (this.item.cantidad <= this.item.cantidadMaxima * 0.5)
            return '#ff9800';
        return '#4caf50';
    }
    static ɵfac = function InventoryDetailComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InventoryDetailComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.InventoryService), i0.ɵɵdirectiveInject(i3.MatSnackBar)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InventoryDetailComponent, selectors: [["app-inventory-detail"]], decls: 3, vars: 2, consts: [["loading", ""], ["class", "inventory-detail-container", 4, "ngIf", "ngIfElse"], [1, "inventory-detail-container"], [1, "header-section"], [1, "header-content"], ["mat-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "item-info-section"], [1, "info-card"], [1, "info-grid"], [1, "info-item"], [1, "badge"], ["class", "description-section", 4, "ngIf"], ["class", "supplier-section", 4, "ngIf"], ["class", "stock-alert", 4, "ngIf"], [1, "description-section"], [1, "supplier-section"], [1, "stock-alert"], [1, "alert-card"], [1, "alert-content"], [1, "alert-icon"], [1, "alert-text"], [1, "loading-container"], ["diameter", "50"]], template: function InventoryDetailComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵtemplate(0, InventoryDetailComponent_div_0_Template, 92, 74, "div", 1)(1, InventoryDetailComponent_ng_template_1_Template, 5, 3, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            const loading_r3 = i0.ɵɵreference(2);
            i0.ɵɵproperty("ngIf", !ctx.isLoading)("ngIfElse", loading_r3);
        } }, dependencies: [CommonModule, i4.NgIf, MatCardModule, i5.MatCard, i5.MatCardContent, i5.MatCardHeader, i5.MatCardTitle, MatIconModule, i6.MatIcon, MatProgressSpinnerModule, i7.MatProgressSpinner, MatButtonModule, i8.MatButton, TranslatePipe,
            MoneyPipe], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InventoryDetailComponent, [{
        type: Component,
        args: [{ selector: 'app-inventory-detail', standalone: true, imports: [CommonModule,
                    MatCardModule,
                    MatIconModule,
                    MatProgressSpinnerModule,
                    MatButtonModule,
                    TranslatePipe,
                    MoneyPipe], template: "<div class=\"inventory-detail-container\" *ngIf=\"!isLoading; else loading\">\n  <div class=\"header-section\">\n    <div class=\"header-content\">\n      <button mat-button (click)=\"router.navigate(['/inventario'])\">\n        <mat-icon>arrow_back</mat-icon>\n      </button>\n      <h1>{{ 'Detalle del Item' | t }}</h1>\n    </div>\n    <button mat-raised-button color=\"primary\" (click)=\"editItem()\">\n      <mat-icon>edit</mat-icon>\n      {{ 'Editar' | t }}\n    </button>\n  </div>\n\n  <div class=\"item-info-section\">\n    <mat-card class=\"info-card\">\n      <mat-card-header>\n        <mat-card-title>{{ 'Informaci\u00F3n del Item' | t }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"info-grid\">\n          <div class=\"info-item\">\n            <label>{{ 'C\u00F3digo:' | t }}</label>\n            <span>{{ item?.codigo }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Nombre:' | t }}</label>\n            <span>{{ item?.nombre }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Categor\u00EDa:' | t }}</label>\n            <span>{{ item?.categoria | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Marca:' | t }}</label>\n            <span>{{ item?.marca }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Cantidad:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"getStockColor()\">{{ item?.cantidad }} {{ item?.unidadMedida | t }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Rango de Stock:' | t }}</label>\n            <span>{{ 'Min:' | t }} {{ item?.cantidadMinima }} {{ '- Max:' | t }} {{ item?.cantidadMaxima }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Precio Compra:' | t }}</label>\n            <span>{{ (item?.precioCompra || 0) | money }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Precio Venta:' | t }}</label>\n            <span>{{ (item?.precioVenta || 0) | money }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Ubicaci\u00F3n:' | t }}</label>\n            <span>{{ item?.ubicacion }}</span>\n          </div>\n          <div class=\"info-item\">\n            <label>{{ 'Estado:' | t }}</label>\n            <span class=\"badge\" [style.--badge]=\"item?.estado === 'Activo' ? '#16a34a' : '#64748b'\">{{ item?.estado | t }}</span>\n          </div>\n        </div>\n        <div class=\"description-section\" *ngIf=\"item?.descripcion\">\n          <label>{{ 'Descripci\u00F3n:' | t }}</label>\n          <p>{{ item.descripcion }}</p>\n        </div>\n        <div class=\"supplier-section\" *ngIf=\"item?.proveedorNombre\">\n          <label>{{ 'Proveedor:' | t }}</label>\n          <p>{{ item.proveedorNombre }}</p>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <div class=\"stock-alert\" *ngIf=\"isLowStock()\">\n    <mat-card class=\"alert-card\">\n      <mat-card-content>\n        <div class=\"alert-content\">\n          <mat-icon class=\"alert-icon\">warning</mat-icon>\n          <div class=\"alert-text\">\n            <h3>{{ 'Alerta de Stock Bajo' | t }}</h3>\n            <p>{{ 'La cantidad actual (' | t }}{{ item?.cantidad }}{{ ') est\u00E1 por debajo del m\u00EDnimo (' | t }}{{ item?.cantidadMinima }})</p>\n          </div>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n</div>\n\n<ng-template #loading>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"50\"></mat-spinner>\n    <p>{{ 'Cargando informaci\u00F3n del item...' | t }}</p>\n  </div>\n</ng-template>\n" }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.InventoryService }, { type: i3.MatSnackBar }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InventoryDetailComponent, { className: "InventoryDetailComponent", filePath: "app/features/inventario/components/inventory-detail/inventory-detail.component.ts", lineNumber: 28 }); })();
//# sourceMappingURL=inventory-detail.component.js.map