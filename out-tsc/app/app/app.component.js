import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { t, LANGUAGES, currentLang, setLang } from './core/i18n/i18n';
import { NavigationEnd } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslatePipe } from './core/i18n/translate.pipe';
import { Subscription, filter } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
import * as i2 from "@angular/cdk/layout";
import * as i3 from "@angular/material/icon";
import * as i4 from "./core/services/notification.service";
import * as i5 from "./core/services/settings.service";
import * as i6 from "@angular/common";
import * as i7 from "@angular/material/sidenav";
import * as i8 from "@angular/material/button";
import * as i9 from "@angular/material/menu";
import * as i10 from "@angular/material/badge";
import * as i11 from "@angular/material/tooltip";
function AppComponent_span_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 33)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(3, 2, "HolaMotor"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(6, 4, "Gesti\u00F3n de taller"));
} }
function AppComponent_span_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 34);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, "Men\u00FA"));
} }
function AppComponent_a_9_span_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "t");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r1 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(2, 1, item_r1.label));
} }
function AppComponent_a_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 35)(1, "mat-icon");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(3, AppComponent_a_9_span_3_Template, 3, 3, "span", 16);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵclassProp("active", ctx_r1.isActive(item_r1.route));
    i0.ɵɵproperty("routerLink", item_r1.route)("matTooltip", ctx_r1.isCollapsed ? item_r1.label : "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r1.icon);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !ctx_r1.isCollapsed);
} }
function AppComponent_div_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 36)(1, "div", 37);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 38)(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.initials);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.workshopName || i0.ɵɵpipeBind1(6, 3, "Taller HolaMotor"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("\u00A9 ", ctx_r1.currentYear);
} }
function AppComponent_ng_container_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementContainerStart(0);
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "chevron_right");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementContainerEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, ctx_r1.currentAction));
} }
function AppComponent_button_34_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 39);
    i0.ɵɵlistener("click", function AppComponent_button_34_Template_button_click_0_listener() { const lang_r4 = i0.ɵɵrestoreView(_r3).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.changeLanguage(lang_r4.code)); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const lang_r4 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(lang_r4.code === ctx_r1.currentLang ? "radio_button_checked" : "radio_button_unchecked");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(lang_r4.label);
} }
function AppComponent_div_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 40);
    i0.ɵɵlistener("click", function AppComponent_div_50_Template_div_click_0_listener($event) { return $event.stopPropagation(); });
    i0.ɵɵelementStart(1, "mat-icon");
    i0.ɵɵtext(2, "notifications_off");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "t");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(5, 1, "No hay notificaciones"));
} }
function AppComponent_button_51_span_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "span", 44);
} }
function AppComponent_button_51_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 41);
    i0.ɵɵlistener("click", function AppComponent_button_51_Template_button_click_0_listener() { const n_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openNotification(n_r6)); });
    i0.ɵɵelementStart(1, "span")(2, "mat-icon");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "span", 42)(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "t");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(10, AppComponent_button_51_span_10_Template, 1, 0, "span", 43);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const n_r6 = ctx.$implicit;
    i0.ɵɵclassProp("unread", !n_r6.read);
    i0.ɵɵadvance();
    i0.ɵɵclassMap(i0.ɵɵinterpolate1("notif-icon tone-", n_r6.tone));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(n_r6.icon);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(7, 9, n_r6.title));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(n_r6.detail);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", !n_r6.read);
} }
export class AppComponent {
    router;
    notificationService;
    title = 'HolaMotor';
    menuItems = [
        { icon: 'space_dashboard', label: 'Dashboard', route: '/dashboard' },
        { icon: 'groups', label: 'Clientes', route: '/clientes' },
        { icon: 'directions_car', label: 'Vehículos', route: '/vehiculos' },
        { icon: 'build_circle', label: 'Órdenes de Reparación', route: '/ordenes' },
        { icon: 'inventory_2', label: 'Inventario', route: '/inventario' },
        { icon: 'receipt_long', label: 'Facturación', route: '/facturacion' },
        { icon: 'event', label: 'Citas', route: '/citas' },
        { icon: 'calendar_month', label: 'Google Calendar', route: '/calendar' },
        { icon: 'settings', label: 'Configuración', route: '/configuracion' }
    ];
    isMobile = false;
    isSidebarOpen = true;
    isCollapsed = false;
    currentYear = new Date().getFullYear();
    currentRoute = '/dashboard';
    today = new Date();
    notifications = [];
    workshopName = '';
    languages = LANGUAGES;
    currentLang = currentLang;
    subs = new Subscription();
    constructor(router, breakpoints, iconRegistry, notificationService, settingsService) {
        this.router = router;
        this.notificationService = notificationService;
        iconRegistry.setDefaultFontSetClass('material-icons-round');
        this.subs.add(notificationService.notifications$.subscribe(list => (this.notifications = list)));
        this.subs.add(settingsService.settings$.subscribe(s => (this.workshopName = s.workshopName)));
        this.subs.add(breakpoints.observe('(max-width: 960px)').subscribe(state => {
            this.isMobile = state.matches;
            this.isSidebarOpen = !state.matches;
            if (state.matches) {
                this.isCollapsed = false;
            }
        }));
        this.subs.add(this.router.events
            .pipe(filter((e) => e instanceof NavigationEnd))
            .subscribe(e => {
            this.currentRoute = e.urlAfterRedirects;
            if (this.isMobile) {
                this.isSidebarOpen = false;
            }
        }));
    }
    get currentSection() {
        return this.menuItems.find(item => this.isActive(item.route)) ?? this.menuItems[0];
    }
    get currentAction() {
        const parts = this.currentRoute.split('?')[0].split('/').filter(Boolean);
        if (parts.length < 2) {
            return '';
        }
        if (parts[1] === 'new') {
            return t('Nuevo registro');
        }
        return parts[2] === 'edit' ? t('Editar') : t('Detalle');
    }
    get unreadCount() {
        return this.notifications.filter(n => !n.read).length;
    }
    get initials() {
        const words = (this.workshopName || 'Holamotor').trim().split(/\s+/);
        return words.slice(0, 2).map(w => w[0]).join('').toUpperCase();
    }
    openNotification(n) {
        this.notificationService.markRead(n.id);
        this.router.navigateByUrl(n.route);
    }
    markAllRead() {
        this.notificationService.markAllRead();
    }
    get currentLanguageLabel() {
        return this.languages.find(l => l.code === this.currentLang).label;
    }
    changeLanguage(lang) {
        setLang(lang);
    }
    toggleSidebar() {
        if (this.isMobile) {
            this.isSidebarOpen = !this.isSidebarOpen;
        }
        else {
            this.isCollapsed = !this.isCollapsed;
        }
    }
    isActive(route) {
        return this.currentRoute === route || this.currentRoute.startsWith(route + '/');
    }
    ngOnDestroy() {
        this.subs.unsubscribe();
    }
    static ɵfac = function AppComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppComponent)(i0.ɵɵdirectiveInject(i1.Router), i0.ɵɵdirectiveInject(i2.BreakpointObserver), i0.ɵɵdirectiveInject(i3.MatIconRegistry), i0.ɵɵdirectiveInject(i4.NotificationService), i0.ɵɵdirectiveInject(i5.SettingsService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppComponent, selectors: [["app-root"]], decls: 59, vars: 52, consts: [["langMenu", "matMenu"], ["notifMenu", "matMenu"], [1, "app-container"], [1, "sidebar", 3, "closedStart", "mode", "opened"], ["routerLink", "/dashboard", 1, "brand"], [1, "brand-logo"], ["class", "brand-text", 4, "ngIf"], [1, "nav"], ["class", "nav-label", 4, "ngIf"], ["class", "nav-item", "matTooltipPosition", "right", 3, "routerLink", "active", "matTooltip", 4, "ngFor", "ngForOf"], ["class", "sidebar-footer", 4, "ngIf"], [1, "main-content"], [1, "topbar"], ["mat-icon-button", "", 1, "menu-btn", 3, "click"], [1, "breadcrumb"], [3, "routerLink"], [4, "ngIf"], [1, "spacer"], [1, "today"], ["mat-button", "", 1, "lang-btn", 3, "matMenuTriggerFor"], [1, "lang-label"], ["xPosition", "before"], ["mat-menu-item", "", 3, "click", 4, "ngFor", "ngForOf"], ["mat-icon-button", "", 3, "matMenuTriggerFor", "matTooltip"], ["aria-hidden", "false", "matBadgeColor", "warn", "matBadgeSize", "small", 3, "matBadge", "matBadgeHidden"], ["xPosition", "before", 1, "notif-menu"], [1, "notif-head", 3, "click"], ["mat-button", "", "color", "primary", 3, "click", "disabled"], [1, "notif-list"], ["class", "notif-empty", 3, "click", 4, "ngIf"], ["type", "button", "class", "notif-item", 3, "unread", "click", 4, "ngFor", "ngForOf"], ["mat-icon-button", "", "routerLink", "/configuracion", 3, "matTooltip"], [1, "content-wrapper"], [1, "brand-text"], [1, "nav-label"], ["matTooltipPosition", "right", 1, "nav-item", 3, "routerLink", "matTooltip"], [1, "sidebar-footer"], [1, "avatar"], [1, "user-info"], ["mat-menu-item", "", 3, "click"], [1, "notif-empty", 3, "click"], ["type", "button", 1, "notif-item", 3, "click"], [1, "notif-text"], ["class", "notif-dot", 4, "ngIf"], [1, "notif-dot"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "mat-sidenav-container", 2)(1, "mat-sidenav", 3);
            i0.ɵɵlistener("closedStart", function AppComponent_Template_mat_sidenav_closedStart_1_listener() { return ctx.isMobile && (ctx.isSidebarOpen = false); });
            i0.ɵɵelementStart(2, "a", 4)(3, "span", 5)(4, "mat-icon");
            i0.ɵɵtext(5, "directions_car");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(6, AppComponent_span_6_Template, 7, 6, "span", 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "nav", 7);
            i0.ɵɵtemplate(8, AppComponent_span_8_Template, 3, 3, "span", 8)(9, AppComponent_a_9_Template, 4, 6, "a", 9);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(10, AppComponent_div_10_Template, 9, 5, "div", 10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "mat-sidenav-content", 11)(12, "header", 12)(13, "button", 13);
            i0.ɵɵpipe(14, "t");
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_13_listener() { return ctx.toggleSidebar(); });
            i0.ɵɵelementStart(15, "mat-icon");
            i0.ɵɵtext(16);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "div", 14)(18, "a", 15);
            i0.ɵɵtext(19);
            i0.ɵɵpipe(20, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(21, AppComponent_ng_container_21_Template, 6, 3, "ng-container", 16);
            i0.ɵɵelementEnd();
            i0.ɵɵelement(22, "span", 17);
            i0.ɵɵelementStart(23, "span", 18);
            i0.ɵɵtext(24);
            i0.ɵɵpipe(25, "date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "button", 19);
            i0.ɵɵpipe(27, "t");
            i0.ɵɵelementStart(28, "mat-icon");
            i0.ɵɵtext(29, "translate");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "span", 20);
            i0.ɵɵtext(31);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "mat-menu", 21, 0);
            i0.ɵɵtemplate(34, AppComponent_button_34_Template, 5, 2, "button", 22);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(35, "button", 23);
            i0.ɵɵpipe(36, "t");
            i0.ɵɵpipe(37, "t");
            i0.ɵɵelementStart(38, "mat-icon", 24);
            i0.ɵɵtext(39);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "mat-menu", 25, 1)(42, "div", 26);
            i0.ɵɵlistener("click", function AppComponent_Template_div_click_42_listener($event) { return $event.stopPropagation(); });
            i0.ɵɵelementStart(43, "strong");
            i0.ɵɵtext(44);
            i0.ɵɵpipe(45, "t");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "button", 27);
            i0.ɵɵlistener("click", function AppComponent_Template_button_click_46_listener() { return ctx.markAllRead(); });
            i0.ɵɵtext(47);
            i0.ɵɵpipe(48, "t");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(49, "div", 28);
            i0.ɵɵtemplate(50, AppComponent_div_50_Template, 6, 3, "div", 29)(51, AppComponent_button_51_Template, 11, 11, "button", 30);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(52, "a", 31);
            i0.ɵɵpipe(53, "t");
            i0.ɵɵpipe(54, "t");
            i0.ɵɵelementStart(55, "mat-icon");
            i0.ɵɵtext(56, "settings");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(57, "main", 32);
            i0.ɵɵelement(58, "router-outlet");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const langMenu_r7 = i0.ɵɵreference(33);
            const notifMenu_r8 = i0.ɵɵreference(41);
            i0.ɵɵadvance();
            i0.ɵɵclassProp("collapsed", ctx.isCollapsed);
            i0.ɵɵproperty("mode", ctx.isMobile ? "over" : "side")("opened", ctx.isSidebarOpen);
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("ngIf", !ctx.isCollapsed);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", !ctx.isCollapsed);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.menuItems);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isCollapsed);
            i0.ɵɵadvance(3);
            i0.ɵɵattribute("aria-label", i0.ɵɵpipeBind1(14, 31, "Alternar men\u00FA"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.isMobile ? "menu" : ctx.isCollapsed ? "menu_open" : "menu");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", ctx.currentSection.route);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(20, 33, ctx.currentSection.label));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.currentAction);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(25, 35, ctx.today, "EEEE d MMM"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("matMenuTriggerFor", langMenu_r7);
            i0.ɵɵattribute("aria-label", i0.ɵɵpipeBind1(27, 38, "Idioma"));
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.currentLanguageLabel);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngForOf", ctx.languages);
            i0.ɵɵadvance();
            i0.ɵɵproperty("matMenuTriggerFor", notifMenu_r8)("matTooltip", i0.ɵɵpipeBind1(36, 40, "Notificaciones"));
            i0.ɵɵattribute("aria-label", i0.ɵɵpipeBind1(37, 42, "Notificaciones"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("matBadge", ctx.unreadCount)("matBadgeHidden", !ctx.unreadCount);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(ctx.unreadCount ? "notifications_active" : "notifications_none");
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(45, 44, "Notificaciones"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", !ctx.unreadCount);
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate(i0.ɵɵpipeBind1(48, 46, "Marcar todo como le\u00EDdo"));
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", !ctx.notifications.length);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.notifications);
            i0.ɵɵadvance();
            i0.ɵɵproperty("matTooltip", i0.ɵɵpipeBind1(53, 48, "Configuraci\u00F3n"));
            i0.ɵɵattribute("aria-label", i0.ɵɵpipeBind1(54, 50, "Configuraci\u00F3n"));
        } }, dependencies: [CommonModule, i6.NgForOf, i6.NgIf, RouterModule, i1.RouterOutlet, i1.RouterLink, FormsModule,
            MatIconModule, i3.MatIcon, MatSidenavModule, i7.MatSidenav, i7.MatSidenavContainer, i7.MatSidenavContent, MatToolbarModule,
            MatButtonModule, i8.MatButton, i8.MatIconButton, MatMenuModule, i9.MatMenu, i9.MatMenuItem, i9.MatMenuTrigger, MatBadgeModule, i10.MatBadge, MatDividerModule,
            MatTooltipModule, i11.MatTooltip, i6.DatePipe, TranslatePipe], styles: [".app-container[_ngcontent-%COMP%] {\n  height: 100vh;\n  background: var(--hm-bg);\n}\n\n\n.sidebar[_ngcontent-%COMP%] {\n  width: 264px;\n  border: none;\n  background: #0f172a;\n  color: #cbd5e1;\n  display: flex;\n  flex-direction: column;\n  transition: width .2s ease;\n}\n\n.sidebar.collapsed[_ngcontent-%COMP%] { width: 76px; }\n\n  .sidebar .mat-drawer-inner-container {\n  display: flex;\n  flex-direction: column;\n  overflow-x: hidden;\n}\n\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 72px;\n  padding: 0 18px;\n  text-decoration: none;\n  color: #fff;\n  flex-shrink: 0;\n}\n\n.brand-logo[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: linear-gradient(135deg, #f97316, #ea580c);\n  box-shadow: 0 6px 16px -6px rgba(249, 115, 22, .7);\n}\n\n.brand-text[_ngcontent-%COMP%] { display: flex; flex-direction: column; line-height: 1.2; white-space: nowrap; }\n.brand-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 1.05rem; font-weight: 700; letter-spacing: -0.01em; }\n.brand-text[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size: 0.72rem; color: #94a3b8; }\n\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 12px;\n  flex: 1;\n}\n\n.nav-label[_ngcontent-%COMP%] {\n  font-size: 0.68rem;\n  font-weight: 600;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #64748b;\n  padding: 8px 12px;\n}\n\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 44px;\n  padding: 0 14px;\n  border-radius: 10px;\n  color: #cbd5e1;\n  text-decoration: none;\n  font-weight: 500;\n  font-size: 0.9rem;\n  white-space: nowrap;\n  transition: background-color .15s ease, color .15s ease;\n}\n\n.nav-item[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { color: #64748b; transition: color .15s ease; flex-shrink: 0; }\n\n.nav-item[_ngcontent-%COMP%]:hover { background: rgba(148, 163, 184, .1); color: #fff; }\n.nav-item[_ngcontent-%COMP%]:hover   mat-icon[_ngcontent-%COMP%] { color: #e2e8f0; }\n\n.nav-item.active[_ngcontent-%COMP%] {\n  background: rgba(37, 99, 235, .18);\n  color: #fff;\n  box-shadow: inset 3px 0 0 #3b82f6;\n}\n.nav-item.active[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { color: #60a5fa; }\n\n.collapsed[_ngcontent-%COMP%]   .brand[_ngcontent-%COMP%] { padding: 0 18px; }\n.collapsed[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%] { justify-content: center; padding: 0; }\n\n.sidebar-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 12px;\n  padding: 12px;\n  border-radius: 12px;\n  background: rgba(148, 163, 184, .08);\n}\n\n.avatar[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  background: #1e293b;\n  color: #f97316;\n  font-weight: 700;\n  font-size: 0.8rem;\n}\n\n.user-info[_ngcontent-%COMP%] { display: flex; flex-direction: column; line-height: 1.3; }\n.user-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 0.82rem; color: #e2e8f0; }\n.user-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { font-size: 0.72rem; color: #64748b; }\n\n\n.main-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  background: var(--hm-bg);\n}\n\n.topbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 64px;\n  padding: 0 20px 0 12px;\n  background: rgba(255, 255, 255, .85);\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid var(--hm-border);\n  flex-shrink: 0;\n}\n\n.topbar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { color: var(--hm-text-2); }\n\n.breadcrumb[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.9rem;\n  color: var(--hm-text-3);\n  min-width: 0;\n}\n\n.breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--hm-text);\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { color: var(--hm-primary); }\n.breadcrumb[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { font-size: 18px; width: 18px; height: 18px; }\n\n.spacer[_ngcontent-%COMP%] { flex: 1; }\n\n.today[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  color: var(--hm-text-2);\n  text-transform: capitalize;\n  margin-right: 8px;\n}\n\n.content-wrapper[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 28px 32px 40px;\n}\n\n@media (max-width: 960px) {\n  .breadcrumb[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%], .breadcrumb[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] { display: none; }\n  .breadcrumb[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { overflow: hidden; text-overflow: ellipsis; }\n  .content-wrapper[_ngcontent-%COMP%] { padding: 20px 16px 32px; }\n  .today[_ngcontent-%COMP%] { display: none; }\n}\n\n.lang-btn[_ngcontent-%COMP%] { color: var(--hm-text-2); font-weight: 500; margin-right: 4px; }\n.lang-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { margin-right: 6px; }\n@media (max-width: 600px) { .lang-label[_ngcontent-%COMP%] { display: none; } .lang-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] { margin-right: 0; } }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppComponent, [{
        type: Component,
        args: [{ selector: 'app-root', standalone: true, imports: [CommonModule,
                    RouterModule,
                    FormsModule,
                    MatIconModule,
                    MatSidenavModule,
                    MatToolbarModule,
                    MatButtonModule,
                    MatMenuModule,
                    MatBadgeModule,
                    MatDividerModule,
                    MatTooltipModule, TranslatePipe], template: "<mat-sidenav-container class=\"app-container\">\n  <mat-sidenav\n    class=\"sidebar\"\n    [class.collapsed]=\"isCollapsed\"\n    [mode]=\"isMobile ? 'over' : 'side'\"\n    [opened]=\"isSidebarOpen\"\n    (closedStart)=\"isMobile && (isSidebarOpen = false)\">\n\n    <a class=\"brand\" routerLink=\"/dashboard\">\n      <span class=\"brand-logo\"><mat-icon>directions_car</mat-icon></span>\n      <span class=\"brand-text\" *ngIf=\"!isCollapsed\">\n        <strong>{{ 'HolaMotor' | t }}</strong>\n        <small>{{ 'Gesti\u00F3n de taller' | t }}</small>\n      </span>\n    </a>\n\n    <nav class=\"nav\">\n      <span class=\"nav-label\" *ngIf=\"!isCollapsed\">{{ 'Men\u00FA' | t }}</span>\n      <a\n        *ngFor=\"let item of menuItems\"\n        class=\"nav-item\"\n        [routerLink]=\"item.route\"\n        [class.active]=\"isActive(item.route)\"\n        [matTooltip]=\"isCollapsed ? item.label : ''\"\n        matTooltipPosition=\"right\">\n        <mat-icon>{{ item.icon }}</mat-icon>\n        <span *ngIf=\"!isCollapsed\">{{ item.label | t }}</span>\n      </a>\n    </nav>\n\n    <div class=\"sidebar-footer\" *ngIf=\"!isCollapsed\">\n      <div class=\"avatar\">{{ initials }}</div>\n      <div class=\"user-info\">\n        <strong>{{ workshopName || ('Taller HolaMotor' | t) }}</strong>\n        <small>&copy; {{ currentYear }}</small>\n      </div>\n    </div>\n  </mat-sidenav>\n\n  <mat-sidenav-content class=\"main-content\">\n    <header class=\"topbar\">\n      <button mat-icon-button class=\"menu-btn\" (click)=\"toggleSidebar()\" [attr.aria-label]=\"'Alternar men\u00FA' | t\">\n        <mat-icon>{{ isMobile ? 'menu' : (isCollapsed ? 'menu_open' : 'menu') }}</mat-icon>\n      </button>\n\n      <div class=\"breadcrumb\">\n        <a [routerLink]=\"currentSection.route\">{{ currentSection.label | t }}</a>\n        <ng-container *ngIf=\"currentAction\">\n          <mat-icon>chevron_right</mat-icon>\n          <span>{{ currentAction | t }}</span>\n        </ng-container>\n      </div>\n\n      <span class=\"spacer\"></span>\n\n      <span class=\"today\">{{ today | date:'EEEE d MMM' }}</span>\n\n      <button mat-button class=\"lang-btn\" [matMenuTriggerFor]=\"langMenu\" [attr.aria-label]=\"'Idioma' | t\">\n        <mat-icon>translate</mat-icon>\n        <span class=\"lang-label\">{{ currentLanguageLabel }}</span>\n      </button>\n      <mat-menu #langMenu=\"matMenu\" xPosition=\"before\">\n        <button mat-menu-item *ngFor=\"let lang of languages\" (click)=\"changeLanguage(lang.code)\">\n          <mat-icon>{{ lang.code === currentLang ? 'radio_button_checked' : 'radio_button_unchecked' }}</mat-icon>\n          <span>{{ lang.label }}</span>\n        </button>\n      </mat-menu>\n\n      <button mat-icon-button [matMenuTriggerFor]=\"notifMenu\" [matTooltip]=\"'Notificaciones' | t\" [attr.aria-label]=\"'Notificaciones' | t\">\n        <mat-icon aria-hidden=\"false\" [matBadge]=\"unreadCount\" [matBadgeHidden]=\"!unreadCount\" matBadgeColor=\"warn\" matBadgeSize=\"small\">{{ unreadCount ? 'notifications_active' : 'notifications_none' }}</mat-icon>\n      </button>\n      <mat-menu #notifMenu=\"matMenu\" xPosition=\"before\" class=\"notif-menu\">\n        <div class=\"notif-head\" (click)=\"$event.stopPropagation()\">\n          <strong>{{ 'Notificaciones' | t }}</strong>\n          <button mat-button color=\"primary\" (click)=\"markAllRead()\" [disabled]=\"!unreadCount\">{{ 'Marcar todo como le\u00EDdo' | t }}</button>\n        </div>\n        <div class=\"notif-list\">\n          <div class=\"notif-empty\" *ngIf=\"!notifications.length\" (click)=\"$event.stopPropagation()\">\n            <mat-icon>notifications_off</mat-icon>\n            <span>{{ 'No hay notificaciones' | t }}</span>\n          </div>\n          <button type=\"button\" class=\"notif-item\" *ngFor=\"let n of notifications\" [class.unread]=\"!n.read\" (click)=\"openNotification(n)\">\n            <span class=\"notif-icon tone-{{ n.tone }}\"><mat-icon>{{ n.icon }}</mat-icon></span>\n            <span class=\"notif-text\">\n              <strong>{{ n.title | t }}</strong>\n              <small>{{ n.detail }}</small>\n            </span>\n            <span class=\"notif-dot\" *ngIf=\"!n.read\"></span>\n          </button>\n        </div>\n      </mat-menu>\n      <a mat-icon-button routerLink=\"/configuracion\" [matTooltip]=\"'Configuraci\u00F3n' | t\" [attr.aria-label]=\"'Configuraci\u00F3n' | t\">\n        <mat-icon>settings</mat-icon>\n      </a>\n    </header>\n\n    <main class=\"content-wrapper\">\n      <router-outlet></router-outlet>\n    </main>\n  </mat-sidenav-content>\n</mat-sidenav-container>\n", styles: [".app-container {\n  height: 100vh;\n  background: var(--hm-bg);\n}\n\n/* ---------- Sidebar ---------- */\n.sidebar {\n  width: 264px;\n  border: none;\n  background: #0f172a;\n  color: #cbd5e1;\n  display: flex;\n  flex-direction: column;\n  transition: width .2s ease;\n}\n\n.sidebar.collapsed { width: 76px; }\n\n::ng-deep .sidebar .mat-drawer-inner-container {\n  display: flex;\n  flex-direction: column;\n  overflow-x: hidden;\n}\n\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 72px;\n  padding: 0 18px;\n  text-decoration: none;\n  color: #fff;\n  flex-shrink: 0;\n}\n\n.brand-logo {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: linear-gradient(135deg, #f97316, #ea580c);\n  box-shadow: 0 6px 16px -6px rgba(249, 115, 22, .7);\n}\n\n.brand-text { display: flex; flex-direction: column; line-height: 1.2; white-space: nowrap; }\n.brand-text strong { font-size: 1.05rem; font-weight: 700; letter-spacing: -0.01em; }\n.brand-text small { font-size: 0.72rem; color: #94a3b8; }\n\n.nav {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 12px;\n  flex: 1;\n}\n\n.nav-label {\n  font-size: 0.68rem;\n  font-weight: 600;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: #64748b;\n  padding: 8px 12px;\n}\n\n.nav-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 44px;\n  padding: 0 14px;\n  border-radius: 10px;\n  color: #cbd5e1;\n  text-decoration: none;\n  font-weight: 500;\n  font-size: 0.9rem;\n  white-space: nowrap;\n  transition: background-color .15s ease, color .15s ease;\n}\n\n.nav-item mat-icon { color: #64748b; transition: color .15s ease; flex-shrink: 0; }\n\n.nav-item:hover { background: rgba(148, 163, 184, .1); color: #fff; }\n.nav-item:hover mat-icon { color: #e2e8f0; }\n\n.nav-item.active {\n  background: rgba(37, 99, 235, .18);\n  color: #fff;\n  box-shadow: inset 3px 0 0 #3b82f6;\n}\n.nav-item.active mat-icon { color: #60a5fa; }\n\n.collapsed .brand { padding: 0 18px; }\n.collapsed .nav-item { justify-content: center; padding: 0; }\n\n.sidebar-footer {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 12px;\n  padding: 12px;\n  border-radius: 12px;\n  background: rgba(148, 163, 184, .08);\n}\n\n.avatar {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  background: #1e293b;\n  color: #f97316;\n  font-weight: 700;\n  font-size: 0.8rem;\n}\n\n.user-info { display: flex; flex-direction: column; line-height: 1.3; }\n.user-info strong { font-size: 0.82rem; color: #e2e8f0; }\n.user-info small { font-size: 0.72rem; color: #64748b; }\n\n/* ---------- Main ---------- */\n.main-content {\n  display: flex;\n  flex-direction: column;\n  height: 100vh;\n  background: var(--hm-bg);\n}\n\n.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 64px;\n  padding: 0 20px 0 12px;\n  background: rgba(255, 255, 255, .85);\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid var(--hm-border);\n  flex-shrink: 0;\n}\n\n.topbar button { color: var(--hm-text-2); }\n\n.breadcrumb {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.9rem;\n  color: var(--hm-text-3);\n  min-width: 0;\n}\n\n.breadcrumb a {\n  color: var(--hm-text);\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.breadcrumb a:hover { color: var(--hm-primary); }\n.breadcrumb mat-icon { font-size: 18px; width: 18px; height: 18px; }\n\n.spacer { flex: 1; }\n\n.today {\n  font-size: 0.82rem;\n  color: var(--hm-text-2);\n  text-transform: capitalize;\n  margin-right: 8px;\n}\n\n.content-wrapper {\n  flex: 1;\n  padding: 28px 32px 40px;\n}\n\n@media (max-width: 960px) {\n  .breadcrumb > mat-icon, .breadcrumb > span { display: none; }\n  .breadcrumb a { overflow: hidden; text-overflow: ellipsis; }\n  .content-wrapper { padding: 20px 16px 32px; }\n  .today { display: none; }\n}\n\n.lang-btn { color: var(--hm-text-2); font-weight: 500; margin-right: 4px; }\n.lang-btn mat-icon { margin-right: 6px; }\n@media (max-width: 600px) { .lang-label { display: none; } .lang-btn mat-icon { margin-right: 0; } }\n"] }]
    }], () => [{ type: i1.Router }, { type: i2.BreakpointObserver }, { type: i3.MatIconRegistry }, { type: i4.NotificationService }, { type: i5.SettingsService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "app/app.component.ts", lineNumber: 44 }); })();
//# sourceMappingURL=app.component.js.map