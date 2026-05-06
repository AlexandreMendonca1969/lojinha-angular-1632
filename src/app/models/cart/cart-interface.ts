import { IProduct } from '../product/product-interface';
export interface ICart extends IProduct { 
  qtd: number;
}
