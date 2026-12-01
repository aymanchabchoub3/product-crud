import { Component, inject, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-add',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './product-add.html',
  styleUrl: './product-add.css'
})
export class ProductAdd implements OnInit {
  private fb = inject(FormBuilder);
  private productsService = inject(ProductsService);
  private router = inject(Router);

  productFormGroup?: FormGroup;
  submitted = false;

  ngOnInit(): void {
    this.productFormGroup = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      quantity: [0, Validators.required],
      selected: [true],
      available: [true]
    });
  }

  onSaveProduct() {
    this.submitted = true;
    if (this.productFormGroup?.invalid) return;
    this.productsService.save(this.productFormGroup?.value).subscribe(() => {
      alert('Success Saving product');
      this.router.navigateByUrl('/products');
    });
  }
}