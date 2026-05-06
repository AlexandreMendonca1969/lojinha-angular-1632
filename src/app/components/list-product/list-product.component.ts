import { Component, inject, OnInit } from '@angular/core';
import { IProduct } from '../../models/product/product-interface';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { CardProduct } from '../card-product/card-product.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-list-product',
  imports: [CardProduct, ReactiveFormsModule],
  templateUrl: './list-product.component.html',
  styleUrl: './list-product.component.css',
})
export class ListProduct implements OnInit {
  productService = inject(ProductService);
  cardService = inject(CartService);
  produtosFiltrados: IProduct[] = [];
  produtos: IProduct[] = [];
  carregando = true;

  buscando = new FormControl('');

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (dadosDaApi) => {
        this.produtos = dadosDaApi;
        this.produtosFiltrados = dadosDaApi;
        this.carregando = false;
      },
      error: (erro: any) => {
        this.carregando = false;
        alert('Erro ao carregar os produtos:' + ' ' + erro.message);
      },
    });
    this.buscando.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((termo) => {
        const t = (termo || '').toLowerCase();
        this.produtosFiltrados = this.produtos.filter(
          (p) =>
            p.title.toLowerCase().includes(t) ||
            p.description.toLowerCase().includes(t) ||
            p.category.toLowerCase().includes(t),
        );
      });
  }

  receberProduto(produto: IProduct) {
    this.cardService.inserirNoCarrinho(produto);
  }
}
