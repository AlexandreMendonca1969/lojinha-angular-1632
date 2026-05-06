import { createReducer, on } from '@ngrx/store';
import {
  addToCart,
  CartState,
  clearCart,
  clearItemCart,
  incrementaItemCart,
  reduzItemCart,
} from './cart.actions';
import { ICart } from '../models/cart/cart-interface';

const carrinhoSalvo = localStorage.getItem('carrinho_lojinha');


export const initialCartState: CartState = carrinhoSalvo
  ? JSON.parse(carrinhoSalvo)
  : { itens: [] };

export const cartReducer = createReducer(
  initialCartState,

  on(addToCart, incrementaItemCart, (estadoAtual, action) => {
    const temNoCart = estadoAtual.itens.find((i) => i.id === action.product.id);
    if (temNoCart) {
      return {
        ...estadoAtual,
        itens: estadoAtual.itens.map((i) =>
          i.id === action.product.id ? { ...i, qtd: i.qtd + 1 } : i,
        ),
      };
    }

    const desconto = 15;
    const precoFinal = action.product.price > 100
      ? action.product.price * (1 - desconto / 100)
      : action.product.price;

    const novoItem: ICart = {
      ...action.product,
      price: precoFinal,
      qtd: 1,
    };


    return {
      ...estadoAtual,
      itens: [...estadoAtual.itens, novoItem],
    };
  }),

  on(clearCart, (estadoAtual) => {
    return {
      ...estadoAtual,
      itens: [],
    };
  }),

  on(clearItemCart, (estadoAtual, action) => {
    return {
      ...estadoAtual,
      itens: estadoAtual.itens.filter((i) => i.id !== action.item.id),
    };
  }),

  on(reduzItemCart, (estadoAtual, action) => {
    if (action.item.qtd > 1) {
      return {
        ...estadoAtual,
        itens: estadoAtual.itens.map((i) =>
          i.id === action.item.id ? { ...i, qtd: i.qtd - 1 } : i,
        ),
      };
    } else {
      return {
        ...estadoAtual,
        itens: estadoAtual.itens.filter((i) => i.id !== action.item.id),
      };
    }
  }),
);
