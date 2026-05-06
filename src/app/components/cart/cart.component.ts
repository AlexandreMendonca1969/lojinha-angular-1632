import { Component, inject } from '@angular/core';
import {
  CartState,
  clearItemCart,
  reduzItemCart,
  incrementaItemCart,
} from '../../store/cart.actions';
import { Store } from '@ngrx/store';
import {
  selectCartItens,
  selectTotalItens,
  selectValorTotal,
} from '../../store/cart.selectors';
import { CommonModule } from '@angular/common';
import { ICart } from '../../models/cart/cart-interface';
import { IProduct } from '../../models/product/product-interface';
import { CartService } from '../../services/cart.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, TruncatePipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  store = inject(Store<{ cart: CartState }>);
  cartService = inject(CartService);

  carrinho$ = this.store.select(selectCartItens);

  totalItens$ = this.store.select(selectTotalItens);

  valorTotal$ = this.store.select(selectValorTotal);

  excluirItem(item: ICart) {
    this.store.dispatch(clearItemCart({ item: item }));
  }

  reduzItem(item: ICart) {
    this.store.dispatch(reduzItemCart({ item: item }));
  }

  incrementaItemCart(product: IProduct) {
    this.store.dispatch(incrementaItemCart({ product: product }));
  }
}
