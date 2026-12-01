import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environment.host}/products`);
  }

  getSelectedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environment.host}/products?selected=true`);
  }

  getAvailableProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environment.host}/products?available=true`);
  }

  searchProducts(keyword: string): Observable<Product[]> {
    if (!keyword || keyword.trim() === '') {
      return this.getAllProducts();
    }
    const cleanKeyword = keyword.trim().toLowerCase();
    return this.getAllProducts().pipe(
      map(products => products.filter(p => p.name.toLowerCase().includes(cleanKeyword)))
    );
  }

  select(product: Product): Observable<Product> {
    product.selected = !product.selected;
    return this.http.put<Product>(`${environment.host}/products/${product.id}`, product);
  }

  deleteProduct(product: Product): Observable<void> {
    return this.http.delete<void>(`${environment.host}/products/${product.id}`);
  }

  save(product: Product): Observable<Product> {
    return this.http.post<Product>(`${environment.host}/products`, product);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${environment.host}/products/${id}`);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(`${environment.host}/products/${product.id}`, product);
  }
}