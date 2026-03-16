import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from './product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];
  errorMessage: string = '';
  newProduct: Product = { title: '', description: '', category: ''};

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (res) => {
        console.log(res);
        this.products = res.products;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load products.';
        console.error(err);
      }
    });
  }

  onAddProduct(): void {
    this.products.push(this.newProduct);
    this.newProduct = { title: '', description: '', category: ''};
  }
}
