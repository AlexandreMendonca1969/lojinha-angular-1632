import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListProduct } from './components/list-product/list-product.component';
import { FooterComponent } from './components/footer/footer.component';
import { Header } from './components/header/header.component';
import { CartComponent } from './components/cart/cart.component';
import { FormCartComponent } from './components/form-cart/form-cart.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    FooterComponent,
    Header,
    CartComponent,
    FormCartComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'lojinha-angular';
}
