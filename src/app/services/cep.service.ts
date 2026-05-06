import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CepService {
  http = inject(HttpClient);  
  apiUrl = `https://viacep.com.br/ws/`;

  constructor() { }

  getCep(cep: string){
    return this.http.get<any>(`${this.apiUrl}${cep}/json/`);
  }
}
