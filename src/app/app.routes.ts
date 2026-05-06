import { Routes } from '@angular/router';
import { ListProduct } from './components/list-product/list-product.component';
import { DetalheProdutoComponent } from './components/detalhe-product/detalhe-product.component';

export const routes: Routes = [
  {
    path: '',
    component: ListProduct,
  },
  {
    path: 'produto/:id',
    component: DetalheProdutoComponent,
  },
];
