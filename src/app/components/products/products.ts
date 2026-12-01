import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, startWith } from 'rxjs/operators';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../model/product.model';
import { AppDataState, DataStateEnum } from '../../state/product.state';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, NgClass, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  private productsService = inject(ProductsService);
  private router = inject(Router);

  searchKeyword = '';
  products$: Observable<AppDataState<Product[]>> | null = null;
  readonly DataStateEnum = DataStateEnum;

  ngOnInit(): void {
    this.onGetAllProducts();
  }

  private load(source$: Observable<Product[]>) {
    this.products$ = source$.pipe(
      map(data => ({ dataState: DataStateEnum.LOADED, data } as AppDataState<Product[]>)),
      startWith({ dataState: DataStateEnum.LOADING } as AppDataState<Product[]>),
      catchError(err => of({ dataState: DataStateEnum.ERROR, errorMessage: err.message } as AppDataState<Product[]>))
    );
  }

  onGetAllProducts() { this.load(this.productsService.getAllProducts()); }
  onGetSelectedProducts() { this.load(this.productsService.getSelectedProducts()); }
  onGetAvailableProducts() { this.load(this.productsService.getAvailableProducts()); }

  onSearch() {
    if (!this.searchKeyword.trim()) {
      this.onGetAllProducts();
      return;
    }
    this.load(this.productsService.searchProducts(this.searchKeyword));
  }

  onClearSearch() {
    this.searchKeyword = '';
    this.onGetAllProducts();
  }

  onSelect(p: Product) {
    this.productsService.select(p).subscribe(() => this.onGetAllProducts());
  }

  onDelete(p: Product) {
    if (confirm('Êtes-vous sûr?')) {
      this.productsService.deleteProduct(p).subscribe(() => this.onGetAllProducts());
    }
  }

  onNewProduct() { this.router.navigateByUrl('/newProduct'); }
  onEdit(p: Product) { this.router.navigateByUrl('/editProduct/' + p.id); }
}