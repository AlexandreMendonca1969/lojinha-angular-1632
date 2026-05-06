import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import * as CartActions from './cart.actions';
import { tap, withLatestFrom } from 'rxjs';
import { selectCartState } from './cart.selectors';

export const persistirCarrinhoEffect = createEffect(
  (actions$ = inject(Actions), store = inject(Store)) => {
    return actions$.pipe(
      ofType(
        CartActions.addToCart,
        CartActions.incrementaItemCart,
        CartActions.reduzItemCart,
        CartActions.clearItemCart,
        CartActions.clearCart,
      ),
      withLatestFrom(store.select(selectCartState)),
      tap(([action, estadoDoCarrinho]) => {
        localStorage.setItem(
          'carrinho_lojinha',
          JSON.stringify(estadoDoCarrinho),
        );
      }),
    );
  },
  { dispatch: false, functional: true },
);
