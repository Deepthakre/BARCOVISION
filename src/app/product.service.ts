import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/products'; // Spring Boot API URL

  constructor(private http: HttpClient) {}

  addProduct(product: { name: string; price: number; barcode: string }): Observable<any> {
    return this.http.post(this.apiUrl, product);
  }

  getProductByBarcode(barcode: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/barcode/${barcode}`);
  }
}