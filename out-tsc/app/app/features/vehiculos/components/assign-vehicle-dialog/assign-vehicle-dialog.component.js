import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { VehicleService } from '../../services/vehicle.service';
import { QuickCustomerDialogComponent } from '../../../../core/components/quick-customer-dialog/quick-customer-dialog.component';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
import * as i3 from "@angular/material/dialog";
import * as i4 from "@angular/material/input";
import * as i5 from "@angular/material/select";
import * as i6 from "@angular/material/button";
import * as i7 from "@angular/material/icon";
function AssignVehicleDialogComponent_p_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.data.vehicleLabel);
} }
function AssignVehicleDialogComponent_mat_option_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-option", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3(" ", c_r2.nombre, " ", c_r2.apellido || "", " \u00B7 ", c_r2.telefono, " ");
} }
/** Pick an existing customer (or create one) to own an unassigned vehicle. */
export class AssignVehicleDialogComponent {
    data = inject(MAT_DIALOG_DATA);
    dialogRef = inject((MatDialogRef));
    vehicleService = inject(VehicleService);
    dialog = inject(MatDialog);
    customers = [];
    selectedCustomerId = null;
    constructor() {
        this.vehicleService.getCustomers().subscribe(c => (this.customers = c));
    }
    addCustomer() {
        this.dialog
            .open(QuickCustomerDialogComponent, { width: '560px', maxWidth: '95vw' })
            .afterClosed()
            .subscribe(customer => {
            if (!customer)
                return;
            this.vehicleService.getCustomers().subscribe(c => (this.customers = c));
            this.selectedCustomerId = customer.id ?? null;
        });
    }
    confirm() {
        if (!this.selectedCustomerId)
            return;
        this.dialogRef.close(this.selectedCustomerId);
    }
    static ɵfac = function AssignVehicleDialogComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AssignVehicleDialogComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AssignVehicleDialogComponent, selectors: [["app-assign-vehicle-dialog"]], decls: 28, vars: 19, consts: [["mat-dialog-title", ""], ["class", "vehicle-label", 4, "ngIf"], ["appearance", "outline", 1, "full-width"], [3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["align", "end"], ["mat-button", "", "type", "button", 3, "click"], [1, "spacer"], ["mat-button", "", "type", "button", "mat-dialog-close", ""], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], [1, "vehicle-label"], [3, "value"]], template: function AssignVehicleDialogComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "h2", 0)(1, "mat-icon");
            i0.ɵɵtext(2, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(3);
            i0.ɵɵpipe(4, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "mat-dialog-content");
            i0.ɵɵtemplate(6, AssignVehicleDialogComponent_p_6_Template, 2, 1, "p", 1);
            i0.ɵɵelementStart(7, "mat-form-field", 2)(8, "mat-label");
            i0.ɵɵtext(9);
            i0.ɵɵpipe(10, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "mat-select", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function AssignVehicleDialogComponent_Template_mat_select_ngModelChange_11_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.selectedCustomerId, $event) || (ctx.selectedCustomerId = $event); return $event; });
            i0.ɵɵtemplate(12, AssignVehicleDialogComponent_mat_option_12_Template, 2, 4, "mat-option", 4);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(13, "mat-dialog-actions", 5)(14, "button", 6);
            i0.ɵɵlistener("click", function AssignVehicleDialogComponent_Template_button_click_14_listener() { return ctx.addCustomer(); });
            i0.ɵɵelementStart(15, "mat-icon");
            i0.ɵɵtext(16, "person_add");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(17);
            i0.ɵɵpipe(18, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(19, "span", 7);
            i0.ɵɵelementStart(20, "button", 8);
            i0.ɵɵtext(21);
            i0.ɵɵpipe(22, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "button", 9);
            i0.ɵɵlistener("click", function AssignVehicleDialogComponent_Template_button_click_23_listener() { return ctx.confirm(); });
            i0.ɵɵelementStart(24, "mat-icon");
            i0.ɵɵtext(25, "check");
            i0.ɵɵelementEnd();
            i0.ɵɵtext(26);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 9, "Asignar cliente"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.data.vehicleLabel);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(10, 11, "Cliente"));
            i0.ɵɵadvance(2);
            i0.ɵɵtwoWayProperty("ngModel", ctx.selectedCustomerId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.customers);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(18, 13, "Nuevo cliente"), " ");
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(22, 15, "Cancelar"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.selectedCustomerId);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(27, 17, "Asignar"), " ");
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, FormsModule, i2.NgControlStatus, i2.NgModel, MatDialogModule, i3.MatDialogClose, i3.MatDialogTitle, i3.MatDialogActions, i3.MatDialogContent, MatFormFieldModule, i4.MatFormField, i4.MatLabel, MatSelectModule, i5.MatSelect, i5.MatOption, MatButtonModule, i6.MatButton, MatIconModule, i7.MatIcon, TranslatePipe], styles: [".full-width[_ngcontent-%COMP%] { width: 100%; }\n    .vehicle-label[_ngcontent-%COMP%] { color: rgba(0,0,0,.6); margin: 0 0 8px; }\n    .spacer[_ngcontent-%COMP%] { flex: 1; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AssignVehicleDialogComponent, [{
        type: Component,
        args: [{ selector: 'app-assign-vehicle-dialog', standalone: true, imports: [
                    CommonModule,
                    FormsModule,
                    MatDialogModule,
                    MatFormFieldModule,
                    MatSelectModule,
                    MatButtonModule,
                    MatIconModule,
                    TranslatePipe
                ], template: `
    <h2 mat-dialog-title><mat-icon>person_add</mat-icon> {{ 'Asignar cliente' | t }}</h2>
    <mat-dialog-content>
      <p class="vehicle-label" *ngIf="data.vehicleLabel">{{ data.vehicleLabel }}</p>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>{{ 'Cliente' | t }}</mat-label>
        <mat-select [(ngModel)]="selectedCustomerId">
          <mat-option *ngFor="let c of customers" [value]="c.id">
            {{ c.nombre }} {{ c.apellido || '' }} · {{ c.telefono }}
          </mat-option>
        </mat-select>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button type="button" (click)="addCustomer()">
        <mat-icon>person_add</mat-icon> {{ 'Nuevo cliente' | t }}
      </button>
      <span class="spacer"></span>
      <button mat-button type="button" mat-dialog-close>{{ 'Cancelar' | t }}</button>
      <button mat-flat-button color="primary" type="button" [disabled]="!selectedCustomerId" (click)="confirm()">
        <mat-icon>check</mat-icon> {{ 'Asignar' | t }}
      </button>
    </mat-dialog-actions>
  `, styles: ["\n    .full-width { width: 100%; }\n    .vehicle-label { color: rgba(0,0,0,.6); margin: 0 0 8px; }\n    .spacer { flex: 1; }\n  "] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AssignVehicleDialogComponent, { className: "AssignVehicleDialogComponent", filePath: "app/features/vehiculos/components/assign-vehicle-dialog/assign-vehicle-dialog.component.ts", lineNumber: 63 }); })();
//# sourceMappingURL=assign-vehicle-dialog.component.js.map