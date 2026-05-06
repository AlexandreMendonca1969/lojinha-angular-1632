import {
  ApplicationConfig,
  provideZoneChangeDetection,
  LOCALE_ID,
} from '@angular/core';
import localePt from '@angular/common/locales/pt';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { cartReducer } from './store/cart.reducer';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { persistirCarrinhoEffect } from './store/cart.effects';
import { registerLocaleData } from '@angular/common';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideNgxMask } from 'ngx-mask';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideStore({ cart: cartReducer }),
    provideEffects({ persistirCarrinhoEffect }),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    provideStoreDevtools(),
    provideNgxMask(),
  ],
};
