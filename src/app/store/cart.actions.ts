import { createAction, props } from '@ngrx/store';
import { IProduct } from '../models/product/product-interface';
import { ICart } from '../models/cart/cart-interface';

export interface CartState {
  itens: ICart[];
}

export const initialCartState: CartState = {
  itens: [],
};

export const addToCart = createAction(
  '[Card de produto] Adicionar ao Carrinho',
  props<{ product: IProduct }>(),
);

export const clearCart = createAction('[Header] Esvaziar o Carrinho');

export const clearItemCart = createAction(
  '[Cart] Excluir item do carrinho',
  props<{ item: ICart }>(),
);

export const reduzItemCart = createAction(
  '[Cart] Reduzir item do carrinho',
  props<{ item: ICart }>(),
);

export const incrementaItemCart = createAction(
  '[Cart] Incrementa item do carrinho',
  props<{ product: IProduct }>(),
);
