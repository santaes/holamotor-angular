import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { t } from '../../../../core/i18n/i18n';
import * as i0 from "@angular/core";
import * as i1 from "../../../../core/services/google-calendar.service";
import * as i2 from "@angular/router";
import * as i3 from "@angular/material/snack-bar";
import * as i4 from "@angular/common";
import * as i5 from "@angular/material/button";
import * as i6 from "@angular/material/icon";
import * as i7 from "@angular/material/card";
import * as i8 from "@angular/material/list";
import * as i9 from "@angular/material/progress-spinner";
function CalendarComponent_button_10_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 7);
    i0.ɵɵlistener("click", function CalendarComponent_button_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.connectGoogle()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "link");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Conectar Google Calendar"), " ");
} }
function CalendarComponent_button_11_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 8);
    i0.ɵɵlistener("click", function CalendarComponent_button_11_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.refreshEvents()); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "refresh");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(4, 1, "Actualizar"), " ");
} }
function CalendarComponent_div_12_div_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 14);
    i0.ɵɵelement(1, "mat-spinner", 15);
    i0.ɵɵelementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(4, 1, "Cargando eventos..."));
} }
function CalendarComponent_div_12_mat_list_8_mat_list_item_1_span_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const event_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" - ", i0.ɵɵpipeBind2(2, 1, event_r4.end.dateTime, "HH:mm"));
} }
function CalendarComponent_div_12_mat_list_8_mat_list_item_1_div_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const event_r4 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(event_r4.description);
} }
function CalendarComponent_div_12_mat_list_8_mat_list_item_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-list-item")(1, "mat-icon", 17);
    i0.ɵɵtext(2, "event");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 18);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div", 19);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "date");
    i0.ɵɵtemplate(8, CalendarComponent_div_12_mat_list_8_mat_list_item_1_span_8_Template, 3, 4, "span", 12);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(9, CalendarComponent_div_12_mat_list_8_mat_list_item_1_div_9_Template, 2, 1, "div", 20);
    i0.ɵɵelementStart(10, "a", 21)(11, "mat-icon");
    i0.ɵɵtext(12, "open_in_new");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const event_r4 = ctx.$implicit;
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(event_r4.summary);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind2(7, 5, (event_r4.start == null ? null : event_r4.start.dateTime) || (event_r4.start == null ? null : event_r4.start.date), "dd/MM/yyyy HH:mm"), " ");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", event_r4.end == null ? null : event_r4.end.dateTime);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", event_r4.description);
    i0.ɵɵadvance();
    i0.ɵɵproperty("href", event_r4.htmlLink, i0.ɵɵsanitizeUrl);
} }
function CalendarComponent_div_12_mat_list_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "mat-list");
    i0.ɵɵtemplate(1, CalendarComponent_div_12_mat_list_8_mat_list_item_1_Template, 13, 8, "mat-list-item", 16);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngForOf", ctx_r1.events);
} }
function CalendarComponent_div_12_div_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 22)(1, "mat-icon");
    i0.ɵɵtext(2, "event_busy");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay eventos pr\u00F3ximos"));
} }
function CalendarComponent_div_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 9)(1, "mat-card", 10)(2, "mat-card-header")(3, "mat-card-title");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "mat-card-content");
    i0.ɵɵtemplate(7, CalendarComponent_div_12_div_7_Template, 5, 3, "div", 11)(8, CalendarComponent_div_12_mat_list_8_Template, 2, 1, "mat-list", 12)(9, CalendarComponent_div_12_div_9_Template, 6, 3, "div", 13);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 4, "Pr\u00F3ximos Eventos"));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.loading);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.loading && ctx_r1.events.length > 0);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.loading && ctx_r1.events.length === 0);
} }
function CalendarComponent_div_13_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 9)(1, "mat-card", 23)(2, "mat-card-content")(3, "div", 24)(4, "mat-icon");
    i0.ɵɵtext(5, "calendar_today");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h2");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "p");
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 7);
    i0.ɵɵlistener("click", function CalendarComponent_div_13_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.connectGoogle()); });
    i0.ɵɵelementStart(13, "mat-icon");
    i0.ɵɵtext(14, "link");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "t");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 3, "Conecta tu Google Calendar"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(11, 5, "Para ver tus eventos y recibir notificaciones de citas"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1(" ", i0.ɵɵpipeBind1(16, 7, "Conectar Google Calendar"), " ");
} }
export class CalendarComponent {
    googleCalendarService;
    router;
    snackBar;
    cdr;
    events = [];
    loading = false;
    isConnected = false;
    constructor(googleCalendarService, router, snackBar, cdr) {
        this.googleCalendarService = googleCalendarService;
        this.router = router;
        this.snackBar = snackBar;
        this.cdr = cdr;
    }
    ngOnInit() {
        this.checkConnection();
    }
    checkConnection() {
        this.googleCalendarService.checkConnection().subscribe(connected => {
            this.isConnected = connected;
            if (connected) {
                this.refreshEvents();
            }
            this.cdr.detectChanges();
        });
    }
    connectGoogle() {
        // Redirect to Google OAuth
        const authUrl = this.googleCalendarService.getAuthUrl();
        window.location.href = authUrl;
    }
    refreshEvents() {
        this.loading = true;
        this.googleCalendarService.getEvents().subscribe({
            next: (events) => {
                this.events = events;
                this.loading = false;
                this.isConnected = true;
                this.cdr.detectChanges();
            },
            error: (error) => {
                console.error('Error loading events:', error);
                this.loading = false;
                if (error?.status === 401) {
                    // Token was rejected by Google — ask the user to reconnect
                    this.isConnected = false;
                    this.snackBar.open(t('La conexión con Google Calendar expiró. Vuelve a conectarla.'), t('Cerrar'), { duration: 5000 });
                }
                else {
                    this.snackBar.open(t('Error al cargar eventos'), t('Cerrar'), { duration: 3000 });
                }
                this.cdr.detectChanges();
            }
        });
    }
    static ɵfac = function CalendarComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CalendarComponent)(i0.ɵɵdirectiveInject(i1.GoogleCalendarService), i0.ɵɵdirectiveInject(i2.Router), i0.ɵɵdirectiveInject(i3.MatSnackBar), i0.ɵɵdirectiveInject(i0.ChangeDetectorRef)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CalendarComponent, selectors: [["app-calendar"]], decls: 14, vars: 10, consts: [[1, "calendar-container"], [1, "header-section"], [1, "header-content"], [1, "header-actions"], ["mat-raised-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-stroked-button", "", 3, "click", 4, "ngIf"], ["class", "calendar-content", 4, "ngIf"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-stroked-button", "", 3, "click"], [1, "calendar-content"], [1, "events-card"], ["class", "loading-container", 4, "ngIf"], [4, "ngIf"], ["class", "no-data", 4, "ngIf"], [1, "loading-container"], ["diameter", "40"], [4, "ngFor", "ngForOf"], ["matListItemIcon", ""], ["matListItemTitle", ""], ["matListItemLine", ""], ["matListItemLine", "", 4, "ngIf"], ["matListItemMeta", "", "target", "_blank", 3, "href"], [1, "no-data"], [1, "connect-card"], [1, "connect-info"]], template: function CalendarComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "h1");
            i0.ɵɵtext(4);
            i0.ɵɵpipe(5, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "p");
            i0.ɵɵtext(7);
            i0.ɵɵpipe(8, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "div", 3);
            i0.ɵɵtemplate(10, CalendarComponent_button_10_Template, 5, 3, "button", 4)(11, CalendarComponent_button_11_Template, 5, 3, "button", 5);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(12, CalendarComponent_div_12_Template, 10, 6, "div", 6)(13, CalendarComponent_div_13_Template, 17, 9, "div", 6);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 6, "Google Calendar"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(8, 8, "Eventos y notificaciones de Google Calendar"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.isConnected);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isConnected);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isConnected);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isConnected);
        } }, dependencies: [CommonModule, i4.NgForOf, i4.NgIf, MatButtonModule, i5.MatButton, MatIconModule, i6.MatIcon, MatCardModule, i7.MatCard, i7.MatCardContent, i7.MatCardHeader, i7.MatCardTitle, MatListModule, i8.MatList, i8.MatListItem, i8.MatListItemIcon, i8.MatListItemLine, i8.MatListItemTitle, i8.MatListItemMeta, MatProgressSpinnerModule, i9.MatProgressSpinner, i4.DatePipe, TranslatePipe], styles: [".calendar-container[_ngcontent-%COMP%] {\n      padding: 24px;\n      max-width: 1200px;\n      margin: 0 auto;\n    }\n\n    .header-section[_ngcontent-%COMP%] {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      margin-bottom: 24px;\n      padding-bottom: 16px;\n      border-bottom: 1px solid var(--hm-border);\n    }\n\n    .header-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n      margin: 0;\n      font-size: 28px;\n      font-weight: 600;\n      color: var(--hm-text);\n    }\n\n    .header-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n      margin: 4px 0 0 0;\n      color: var(--hm-text-2);\n      font-size: 14px;\n    }\n\n    .header-actions[_ngcontent-%COMP%] {\n      display: flex;\n      gap: 12px;\n    }\n\n    .calendar-content[_ngcontent-%COMP%] {\n      margin-top: 24px;\n    }\n\n    .events-card[_ngcontent-%COMP%], .connect-card[_ngcontent-%COMP%] {\n      border-radius: var(--hm-radius-sm);\n      box-shadow: var(--hm-shadow);\n    }\n\n    .loading-container[_ngcontent-%COMP%] {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      padding: 40px;\n      color: var(--hm-text-2);\n    }\n\n    .no-data[_ngcontent-%COMP%] {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      padding: 40px;\n      color: var(--hm-text-3);\n    }\n\n    .no-data[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      font-size: 48px;\n      width: 48px;\n      height: 48px;\n      margin-bottom: 16px;\n    }\n\n    .connect-card[_ngcontent-%COMP%] {\n      text-align: center;\n      padding: 40px;\n    }\n\n    .connect-info[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n      font-size: 64px;\n      width: 64px;\n      height: 64px;\n      color: var(--hm-primary);\n      margin-bottom: 16px;\n    }\n\n    .connect-info[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n      margin: 0 0 8px 0;\n      color: var(--hm-text);\n    }\n\n    .connect-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n      margin: 0 0 24px 0;\n      color: var(--hm-text-2);\n    }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CalendarComponent, [{
        type: Component,
        args: [{ selector: 'app-calendar', standalone: true, imports: [
                    CommonModule,
                    MatButtonModule,
                    MatIconModule,
                    MatCardModule,
                    MatListModule,
                    MatProgressSpinnerModule,
                    TranslatePipe
                ], template: `
    <div class="calendar-container">
      <div class="header-section">
        <div class="header-content">
          <h1>{{ 'Google Calendar' | t }}</h1>
          <p>{{ 'Eventos y notificaciones de Google Calendar' | t }}</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary" (click)="connectGoogle()" *ngIf="!isConnected">
            <mat-icon>link</mat-icon>
            {{ 'Conectar Google Calendar' | t }}
          </button>
          <button mat-stroked-button (click)="refreshEvents()" *ngIf="isConnected">
            <mat-icon>refresh</mat-icon>
            {{ 'Actualizar' | t }}
          </button>
        </div>
      </div>

      <div class="calendar-content" *ngIf="isConnected">
        <mat-card class="events-card">
          <mat-card-header>
            <mat-card-title>{{ 'Próximos Eventos' | t }}</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="loading" class="loading-container">
              <mat-spinner diameter="40"></mat-spinner>
              <p>{{ 'Cargando eventos...' | t }}</p>
            </div>

            <mat-list *ngIf="!loading && events.length > 0">
              <mat-list-item *ngFor="let event of events">
                <mat-icon matListItemIcon>event</mat-icon>
                <div matListItemTitle>{{ event.summary }}</div>
                <div matListItemLine>
                  {{ (event.start?.dateTime || event.start?.date) | date:'dd/MM/yyyy HH:mm' }}
                  <span *ngIf="event.end?.dateTime"> - {{ event.end.dateTime | date:'HH:mm' }}</span>
                </div>
                <div matListItemLine *ngIf="event.description">{{ event.description }}</div>
                <a matListItemMeta [href]="event.htmlLink" target="_blank">
                  <mat-icon>open_in_new</mat-icon>
                </a>
              </mat-list-item>
            </mat-list>

            <div *ngIf="!loading && events.length === 0" class="no-data">
              <mat-icon>event_busy</mat-icon>
              <p>{{ 'No hay eventos próximos' | t }}</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="calendar-content" *ngIf="!isConnected">
        <mat-card class="connect-card">
          <mat-card-content>
            <div class="connect-info">
              <mat-icon>calendar_today</mat-icon>
              <h2>{{ 'Conecta tu Google Calendar' | t }}</h2>
              <p>{{ 'Para ver tus eventos y recibir notificaciones de citas' | t }}</p>
              <button mat-raised-button color="primary" (click)="connectGoogle()">
                <mat-icon>link</mat-icon>
                {{ 'Conectar Google Calendar' | t }}
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `, styles: ["\n    .calendar-container {\n      padding: 24px;\n      max-width: 1200px;\n      margin: 0 auto;\n    }\n\n    .header-section {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      margin-bottom: 24px;\n      padding-bottom: 16px;\n      border-bottom: 1px solid var(--hm-border);\n    }\n\n    .header-content h1 {\n      margin: 0;\n      font-size: 28px;\n      font-weight: 600;\n      color: var(--hm-text);\n    }\n\n    .header-content p {\n      margin: 4px 0 0 0;\n      color: var(--hm-text-2);\n      font-size: 14px;\n    }\n\n    .header-actions {\n      display: flex;\n      gap: 12px;\n    }\n\n    .calendar-content {\n      margin-top: 24px;\n    }\n\n    .events-card, .connect-card {\n      border-radius: var(--hm-radius-sm);\n      box-shadow: var(--hm-shadow);\n    }\n\n    .loading-container {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      padding: 40px;\n      color: var(--hm-text-2);\n    }\n\n    .no-data {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      padding: 40px;\n      color: var(--hm-text-3);\n    }\n\n    .no-data mat-icon {\n      font-size: 48px;\n      width: 48px;\n      height: 48px;\n      margin-bottom: 16px;\n    }\n\n    .connect-card {\n      text-align: center;\n      padding: 40px;\n    }\n\n    .connect-info mat-icon {\n      font-size: 64px;\n      width: 64px;\n      height: 64px;\n      color: var(--hm-primary);\n      margin-bottom: 16px;\n    }\n\n    .connect-info h2 {\n      margin: 0 0 8px 0;\n      color: var(--hm-text);\n    }\n\n    .connect-info p {\n      margin: 0 0 24px 0;\n      color: var(--hm-text-2);\n    }\n  "] }]
    }], () => [{ type: i1.GoogleCalendarService }, { type: i2.Router }, { type: i3.MatSnackBar }, { type: i0.ChangeDetectorRef }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CalendarComponent, { className: "CalendarComponent", filePath: "app/features/calendar/components/calendar/calendar.component.ts", lineNumber: 186 }); })();
//# sourceMappingURL=calendar.component.js.map