import { Component, inject, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-edit',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css'
})
export class ProductEdit implements OnInit {
  private fb = inject(FormBuilder);
  private productsService = inject(ProductsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  productFormGroup?: FormGroup;
  submitted = false;
  productId!: number;

  ngOnInit(): void {
    this.productId = +this.route.snapshot.params['id'];
    this.productsService.getProduct(this.productId).subscribe(product => {
      this.productFormGroup = this.fb.group({
        id: [product.id],
        name: [product.name, Validators.required],
        price: [product.price, Validators.required],
        quantity: [product.quantity, Validators.required],
        selected: [product.selected],
        available: [product.available]
      });
    });
  }

  onUpdateProduct() {
    this.submitted = true;
    if (this.productFormGroup?.invalid) return;
    this.productsService.updateProduct(this.productFormGroup?.value).subscribe(() => {
      alert('Success updating product');
      this.router.navigateByUrl('/products');
    });
  }
}