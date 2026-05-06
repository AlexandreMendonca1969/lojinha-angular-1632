import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from './cart.actions';
import { ICart } from '../models/cart/cart-interface';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItens = createSelector(
  selectCartState,
  (state: CartState) => state.itens,
);

export const selectTotalItens = createSelector(
  selectCartItens,
  (itens: ICart[]) => itens.reduce((acc, item) => acc + item.qtd, 0),
);

export const selectValorTotal = createSelector(
  selectCartItens,
  (itens: ICart[]) =>
    itens.reduce((acc, item) => acc + Number(item.price) * Number(item.qtd), 0),
);
