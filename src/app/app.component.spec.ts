import { AppComponent } from './app.component';
import { Router, NavigationEnd } from '@angular/router';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatIconRegistry } from '@angular/material/icon';
import { NotificationService } from './core/services/notification.service';
import { SettingsService } from './core/services/settings.service';
import { of, EMPTY } from 'rxjs';

describe('AppComponent', () => {
  let component: AppComponent;

  beforeEach(() => {
    component = new AppComponent(
      { events: EMPTY } as unknown as Router,
      { observe: jest.fn().mockReturnValue(of({ matches: false })) } as unknown as BreakpointObserver,
      { setDefaultFontSetClass: jest.fn() } as unknown as MatIconRegistry,
      { notifications$: of([]) } as unknown as NotificationService,
      { settings$: of({ workshopName: 'Holamotor' }) } as unknown as SettingsService
    );
  });

  afterEach(() => {
    component.ngOnDestroy();
  });

  describe('isActive', () => {
    it('matches exact route', () => {
      component.currentRoute = '/dashboard';
      const item = component.menuItems.find(i => i.route === '/dashboard')!;
      expect(component.isActive(item)).toBe(true);
    });

    it('matches child routes', () => {
      component.currentRoute = '/clientes/4';
      const item = component.menuItems.find(i => i.route === '/clientes')!;
      expect(component.isActive(item)).toBe(true);
    });

    it('does not match unrelated routes', () => {
      component.currentRoute = '/ordenes';
      const item = component.menuItems.find(i => i.route === '/clientes')!;
      expect(component.isActive(item)).toBe(false);
    });

    it('does not match prefix without slash boundary', () => {
      component.currentRoute = '/clientesx';
      const item = component.menuItems.find(i => i.route === '/clientes')!;
      expect(component.isActive(item)).toBe(false);
    });

    it('Facturación is inactive on quotes routes', () => {
      component.currentRoute = '/facturacion/cotizaciones';
      const facturacion = component.menuItems.find(i => i.route === '/facturacion')!;
      const presupuestos = component.menuItems.find(i => i.route === '/facturacion/cotizaciones')!;
      expect(component.isActive(facturacion)).toBe(false);
      expect(component.isActive(presupuestos)).toBe(true);
    });

    it('Facturación is inactive on quote detail/edit/new', () => {
      const facturacion = component.menuItems.find(i => i.route === '/facturacion')!;
      for (const route of ['/facturacion/cotizaciones/new', '/facturacion/cotizaciones/3', '/facturacion/cotizaciones/3/edit']) {
        component.currentRoute = route;
        expect(component.isActive(facturacion)).toBe(false);
      }
    });

    it('Facturación stays active on invoices, payments and sandbox', () => {
      const facturacion = component.menuItems.find(i => i.route === '/facturacion')!;
      for (const route of ['/facturacion', '/facturacion/5', '/facturacion/5/edit', '/facturacion/payments', '/facturacion/sandbox', '/facturacion/new']) {
        component.currentRoute = route;
        expect(component.isActive(facturacion)).toBe(true);
      }
    });

    it('ignores query params when matching', () => {
      component.currentRoute = '/dashboard?foo=bar';
      const item = component.menuItems.find(i => i.route === '/dashboard')!;
      expect(component.isActive(item)).toBe(true);
    });
  });

  describe('currentSection', () => {
    it('returns the matching menu item', () => {
      component.currentRoute = '/inventario';
      expect(component.currentSection.route).toBe('/inventario');
    });

    it('falls back to dashboard for unknown routes', () => {
      component.currentRoute = '/no-existe';
      expect(component.currentSection.route).toBe('/dashboard');
    });
  });
});
