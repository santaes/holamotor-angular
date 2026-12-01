import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "../../../../core/services/google-calendar.service";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/card";
function CalendarCallbackComponent_div_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 4)(1, "mat-icon");
    i0.ɵɵtext(2, "hourglass_empty");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "Conectando con Google Calendar..."));
} }
function CalendarCallbackComponent_div_8_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 5)(1, "mat-icon");
    i0.ɵɵtext(2, "check_circle");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 6);
    i0.ɵɵlistener("click", function CalendarCallbackComponent_div_8_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.goToCalendar()); });
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 2, "Conexi\u00F3n exitosa"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(8, 4, "Ver Calendario"), " ");
} }
function CalendarCallbackComponent_div_9_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 7)(1, "mat-icon");
    i0.ɵɵtext(2, "error");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 6);
    i0.ɵɵlistener("click", function CalendarCallbackComponent_div_9_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.retry()); });
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 2, "Error al conectar con Google Calendar"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(8, 4, "Reintentar"), " ");
} }
export class CalendarCallbackComponent {
    route;
    router;
    googleCalendarService;
    snackBar;
    cdr;
    loading = true;
    success = false;
    error = false;
    constructor(route, router, googleCalendarService, snackBar, cdr) {
        this.route = route;
        this.router = router;
        this.googleCalendarService = googleCalendarService;
        this.snackBar = snackBar;
        this.cdr = cdr;
    }
    authCode = null;
    ngOnInit() {
        const code = this.route.snapshot.queryParamMap.get('code');
        if (code && code !== this.authCode) {
            this.authCode = code;
            this.authenticate(code);
        }
        else if (!code) {
            this.error = true;
            this.loading = false;
            this.cdr.detectChanges();
        }
    }
    authenticate(code) {
        this.googleCalendarService.authenticate(code).subscribe({
            next: (result) => {
                this.loading = false;
                if (result?.success) {
                    this.success = true;
                    this.snackBar.open(t('Google Calendar conectado exitosamente'), t('Cerrar'), { duration: 3000 });
                }
                else {
                    this.error = true;
                }
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('Auth error:', error);
                this.loading = false;
                this.error = true;
                this.snackBar.open(t('Error al conectar con Google Calendar'), t('Cerrar'), { duration: 3000 });
                this.cdr.detectChanges();
            }
        });
    }
    goToCalendar() {
        this.router.navigate(['/calendar']);
    }
    retry() {
        window.location.href = this.googleCalendarService.getAuthUrl();
    }
    static ɵfac = function CalendarCallbackComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CalendarCallbackComponent)(i0.ɵɵdirectiveInject(i1.ActivatedRoute), i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.GoogleCalendarService), i0.ɵɵdirectiveInject(i3.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CalendarCallbackComponent, selectors: [["app-calendar-callback"]], decls: 10, vars: 6, consts: [[1, "callback-container"], ["class", "loading", 4, "ngIf"], ["class", "success", 4, "ngIf"], ["class", "error", 4, "ngIf"], [1, "loading"], [1, "success"], ["mat-raised-button", "", "color", "primary", 3, "click"], [1, "error"]], template: function CalendarCallbackComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "mat-card")(2, "mat-card-header")(3, "mat-card-title");
            i0.ɵɵtext(4);
            i0.ɵɵpipe(5, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "mat-card-content");
            i0.ɵɵtemplate(7, CalendarCallbackComponent_div_7_Template, 6, 3, "div", 1)(8, CalendarCallbackComponent_div_8_Template, 9, 6, "div", 2)(9, CalendarCallbackComponent_div_9_Template, 9, 6, "div", 3);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 4, "Google Calendar"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.loading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.success);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.error);
        } }, dependencies: [CommonModule, i4.NgIf, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatCardModule, i7.MatCard, i7.MatCardContent, i7.MatCardHeader, i7.MatCardTitle, TranslatePipe], styles: [".callback-container[_ngcontent-%COMP%] {\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      min-height: 100vh;\n      padding: 20px;\n    }\n\n    mat-card[_ngcontent-%COMP%] {\n      max-width: 400px;\n      width: 100%;\n      text-align: center;\n    }\n\n    .loading[_ngcontent-%COMP%], .success[_ngcontent-%COMP%], .error[_ngcontent-%COMP%] {\n      padding: 20px;\n    }\n\n    .loading[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .success[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .error[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      font-size: 48px;\n      width: 48px;\n      height: 48px;\n      margin-bottom: 16px;\n    }\n\n    .loading[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      color: var(--hm-primary);\n    }\n\n    .success[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      color: var(--hm-success);\n    }\n\n    .error[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      color: var(--hm-danger);\n    }\n\n    button[_ngcontent-%COMP%] {\n      margin-top: 16px;\n    }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CalendarCallbackComponent, [{
        type: Component,
        args: [{ selector: 'app-calendar-callback', standalone: true, imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule, TranslatePipe], template: `
    <div class="callback-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>{{ 'Google Calendar' | t }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div *ngIf="loading" class="loading">
            <mat-icon>hourglass_empty</mat-icon>
            <p>{{ 'Conectando con Google Calendar...' | t }}</p>
          </div>
          <div *ngIf="success" class="success">
            <mat-icon>check_circle</mat-icon>
            <p>{{ 'Conexión exitosa' | t }}</p>
            <button mat-raised-button color="primary" (click)="goToCalendar()">
              {{ 'Ver Calendario' | t }}
            </button>
          </div>
          <div *ngIf="error" class="error">
            <mat-icon>error</mat-icon>
            <p>{{ 'Error al conectar con Google Calendar' | t }}</p>
            <button mat-raised-button color="primary" (click)="retry()">
              {{ 'Reintentar' | t }}
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `, styles: ["\n    .callback-container {\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      min-height: 100vh;\n      padding: 20px;\n    }\n\n    mat-card {\n      max-width: 400px;\n      width: 100%;\n      text-align: center;\n    }\n\n    .loading, .success, .error {\n      padding: 20px;\n    }\n\n    .loading mat-icon, .success mat-icon, .error mat-icon {\n      font-size: 48px;\n      width: 48px;\n      height: 48px;\n      margin-bottom: 16px;\n    }\n\n    .loading mat-icon {\n      color: var(--hm-primary);\n    }\n\n    .success mat-icon {\n      color: var(--hm-success);\n    }\n\n    .error mat-icon {\n      color: var(--hm-danger);\n    }\n\n    button {\n      margin-top: 16px;\n    }\n  "] }]
    }], () => [{ type: i1.ActivatedRoute }, { type: i1.Router }, { type: i2.GoogleCalendarService }, { type: i3.MatSnackBar }, { type: i0.ChangeDetectorRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CalendarCallbackComponent, { className: "CalendarCallbackComponent", filePath: "app/features/calendar/components/calendar-callback/calendar-callback.component.ts", lineNumber: 88 }); })();
//# sourceMappingURL=calendar-callback.component.js.map