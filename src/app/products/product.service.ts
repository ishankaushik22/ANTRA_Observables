import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id?: number;
  title: string;
  description: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<{products: Product[]}> {
    return this.http.get<{products: Product[]}>(this.url);
 
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.url}/add`, product);
  }
}
