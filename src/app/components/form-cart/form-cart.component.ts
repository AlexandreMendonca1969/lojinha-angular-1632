import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CepService } from '../../services/cep.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CartState, clearCart } from '../../store/cart.actions';

@Component({
  selector: 'app-form-cart',
  imports: [ReactiveFormsModule, CommonModule, NgxMaskDirective],
  templateUrl: './form-cart.component.html',
  styleUrl: './form-cart.component.css',
})
export class FormCartComponent {
  private store = inject(Store<{ cart: CartState }>);
  cartService = inject(CartService);
  cepService = inject(CepService);
  router = inject(Router);

  cartForm = new FormGroup({
    nome: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-ZÀ-ÿ]+\s+[a-zA-ZÀ-ÿ]+.*$/),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    cep: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(8),
    ]),
    rua: new FormControl({ value: '', disabled: true }, [Validators.required]),
    numero: new FormControl('', [
      Validators.required,
      Validators.maxLength(5),
    ]),
    compl: new FormControl('', [Validators.maxLength(12)]),
    bairro: new FormControl({ value: '', disabled: true }, [
      Validators.required,
    ]),
    cidade: new FormControl({ value: '', disabled: true }, [
      Validators.required,
    ]),
    uf: new FormControl({ value: '', disabled: true }, [Validators.required]),
    cartao: new FormControl('', [
      Validators.required,
      Validators.minLength(16),
      Validators.maxLength(16),
    ]),
    cvv: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(3),
    ]),
    validade: new FormControl('', [
      Validators.required,
      Validators.minLength(4),
      Validators.maxLength(4),
    ]),
  });


  consultarCep() {
    const cep = this.cartForm.get('cep')?.value;
    if (cep && cep?.length === 8) {
      this.cepService.getCep(cep).subscribe({
        next: (dados) => {
          if (dados.erro) {
            alert('CEP não encontrado!');
            this.cartForm.get('rua')?.enable();
            this.cartForm.get('bairro')?.enable();
            this.cartForm.get('cidade')?.enable();
            this.cartForm.get('uf')?.enable();
            return;
          }
          this.cartForm.patchValue({
            rua: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            uf: dados.uf,
          });
          if (!dados.logradouro) {
            this.cartForm.get('rua')?.enable();
          }
          if (!dados.bairro) {
            this.cartForm.get('bairro')?.enable();
          }

        },
        error: () => {
          alert('Erro ao buscar o CEP! Preencha manualmente!');
          this.cartForm.get('rua')?.enable();
          this.cartForm.get('bairro')?.enable();
          this.cartForm.get('cidade')?.enable();
          this.cartForm.get('uf')?.enable();
        },
      });
    }
  }

  finalizarCompra() {
    const cartFormValue = this.cartForm.getRawValue();
    console.log(cartFormValue);
    alert(`Compra aprovada!`);
    this.cartService.resetarCheckout();
    this.store.dispatch(clearCart());
    this.cartForm.reset();
    this.router.navigate(['/']);
  }

  voltarParaVitrine() {
    this.cartService.resetarCheckout();
    this.cartForm.reset();
    this.router.navigate(['/']);
  }
}
