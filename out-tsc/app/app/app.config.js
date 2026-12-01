import { APP_INITIALIZER, LOCALE_ID } from '@angular/core';
import { provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import localeRu from '@angular/common/locales/ru';
import localeUk from '@angular/common/locales/uk';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { currentLang, currentLocale } from './core/i18n/i18n';
import { StorageService } from './core/services/storage.service';
import { routes } from './app.routes';
registerLocaleData(localeEs);
registerLocaleData(localeRu);
registerLocaleData(localeUk);
export const appConfig = {
    providers: [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(routes),
        provideHttpClient(),
        provideAnimations(),
        { provide: LOCALE_ID, useValue: currentLang },
        { provide: MAT_DATE_LOCALE, useValue: currentLocale },
        {
            provide: APP_INITIALIZER,
            useFactory: (storage) => () => storage.load(),
            deps: [StorageService],
            multi: true
        }
    ]
};
//# sourceMappingURL=app.config.js.map