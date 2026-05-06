import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { CartState, clearCart } from '../../store/cart.actions';
import { CommonModule } from '@angular/common';
import { selectCartItens, selectTotalItens } from '../../store/cart.selectors';
import { CartService } from '../../services/cart.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class Header {
  private store = inject(Store<{ cart: CartState }>);
  cartService = inject(CartService);

  mostrarCarrinho: boolean = false;

  carrinho$ = this.store.select(selectCartItens);

  totalItens$ = this.store.select(selectTotalItens);

  esvaziarCarrinho() {
    this.store.dispatch(clearCart());
  }
}
