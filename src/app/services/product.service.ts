import { Injectable, inject } from '@angular/core';
import { IProduct } from '../models/product/product-interface';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  http = inject(HttpClient);
  apiUrl = 'https://fakestoreapi.com/products/';

  constructor() {}

  getProducts() {
    return this.http.get<IProduct[]>(this.apiUrl);
  }

  getProductById(id: string) {
    return this.http.get<IProduct>(`${this.apiUrl}${id}`);
  }
}
