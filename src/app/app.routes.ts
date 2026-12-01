import { Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Home } from './components/home/home';
import { ProductAdd } from './components/product-add/product-add';
import { ProductEdit } from './components/product-edit/product-edit';

export const routes: Routes = [
  { path: 'products', component: Products },
  { path: 'newProduct', component: ProductAdd },
  { path: 'editProduct/:id', component: ProductEdit },
  { path: '', component: Home }
];