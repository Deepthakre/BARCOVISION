

import { Component, OnInit } from '@angular/core';
import { IndexedDBService } from '../indexed-dbservice.service';
import { Router } from '@angular/router';
import * as JsBarcode from 'jsbarcode'; // Import JsBarcode
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
})
export class ProductsPage implements OnInit {
  products: { key: string; name: string; price: number }[] = []; // Array to store products
  isModalOpen = false; // Track modal state
  selectedProduct: { key: string; name: string; price: number } | null = null; // Selected product for modal

  constructor(
    private indexedDBService: IndexedDBService, // Inject the service
    private router: Router // Inject Router for navigation
  ) {}

  async ngOnInit() {
    await this.loadProducts(); // Load products when the page initializes
  }

  // Load all products from IndexedDB
  async loadProducts() {
    this.products = await this.indexedDBService.getAllProducts();
  }

  // Open the barcode modal
  openBarcodeModal(product: { key: string; name: string; price: number }) {
    this.selectedProduct = product; // Set the selected product
    this.isModalOpen = true; // Open the modal

    // Generate the barcode after the modal is opened
    setTimeout(() => {
      const barcodeElement = document.getElementById(`barcode-${product.key}`);
      if (barcodeElement) {
        JsBarcode(barcodeElement, product.key, { // Use the exact barcode value from the database
          format: 'CODE128', // Use CODE128 format
          displayValue: false, // Hide the default text below the barcode (we'll add it manually)
          width: 2, // Adjust line width
          height: 100, // Increase height for better scannability
          margin: 10,
        });
      }
    }, 100);
  }

  // Close the barcode modal
  closeBarcodeModal() {
    this.isModalOpen = false; // Close the modal
    this.selectedProduct = null; // Clear the selected product
  }

  // Navigate back to the home page
  goBack() {
    this.router.navigate(['/home']);
  }
}