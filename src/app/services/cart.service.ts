import { Injectable } from '@angular/core';
import { IProduct } from '../models/product/product-interface';
import { ICart } from '../models/cart/cart-interface';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class CartService {
  private item!: ICart;
  private itens: ICart[] = [];

  private mostrarCart = new BehaviorSubject<boolean>(false);
  private continuar = new BehaviorSubject<boolean>(false);

  mostrarCart$ = this.mostrarCart;
  continuar$ = this.continuar;

  alterarMostrarCard() {
    this.mostrarCart.next(!this.mostrarCart.value);
  }
  continuarParaCheckout() {
    this.mostrarCart.next(!this.mostrarCart.value);
    this.continuar.next(!this.continuar.value);

  }

  resetarCheckout() {
    this.mostrarCart.next(false);
    this.continuar.next(false);
  }

  getItens() {
    return this.itens;
  }

  inserirNoCarrinho(produto: IProduct) {
    this.item.id = produto.id;
    this.item.title = produto.title;
    this.item.description = produto.description;
    this.item.price = produto.price;
    this.item.image = produto.image;
    const temNoCart = this.itens.find((i) => i.id === this.item.id);
    if (temNoCart) {
      temNoCart.qtd++;
    } else {
      this.item.qtd = 1;
      this.itens.push(this.item);
    }
  }

  obterQuantidade() {
    return this.itens.length;
  }
}
