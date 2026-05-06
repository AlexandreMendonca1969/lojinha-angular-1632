import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../models/product/product-interface';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { Store } from '@ngrx/store';
import { addToCart } from '../../store/cart.actions';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-product',
  imports: [CommonModule, TruncatePipe, DiscountPipe, RouterLink],
  templateUrl: './card-product.component.html',
  styleUrl: './card-product.component.css',
})
export class CardProduct {
  @Input() produtoRecebido!: IProduct;

  protected store = inject(Store);

  clicouComprar() {
    this.store.dispatch(addToCart({ product: this.produtoRecebido }));    
  }
}
