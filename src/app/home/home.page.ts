import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BarcodeScanner } from '@awesome-cordova-plugins/barcode-scanner/ngx';
import { IonicModule, ToastController } from '@ionic/angular';
import * as JsBarcode from 'jsbarcode';
import * as CryptoJS from 'crypto-js';
import { IndexedDBService } from '../indexed-dbservice.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
})
export class HomePage implements OnInit {
  // For barcode generation
  product = { name: '', price: '' };
  barcodeValue: string = '';

  // For barcode scanning
  scannedProducts: { name: string; price: number }[] = [];

  @ViewChild('barcode', { static: false }) barcodeElement!: ElementRef;

  constructor(
    private barcodeScanner: BarcodeScanner,
    private indexedDBService: IndexedDBService,
    private toastController: ToastController,
    private router: Router,
  ) {}

  async ngOnInit() {
    await this.indexedDBService.initDB();
  }

  // Barcode Generation Functions
  hashInput(text: string): string {
    return CryptoJS.SHA256(text).toString(CryptoJS.enc.Hex).substring(0, 16);
  }

  async generateBarcode() {
    if (!this.product.name || !this.product.price) {
      this.presentToast('Please enter product name and price', 'danger');
      return;
    }

    if (isNaN(Number(this.product.price))) {
      this.presentToast('Please enter a valid price', 'danger');
      return;
    }

    const inputText = `${this.product.name} - ${this.product.price}`;
    const hashedValue = this.hashInput(inputText);

    await this.indexedDBService.addProduct(
      hashedValue,
      this.product.name,
      parseFloat(this.product.price)
    );

    this.barcodeValue = hashedValue;

    setTimeout(async () => {
      JsBarcode(this.barcodeElement.nativeElement, this.barcodeValue, {
        format: 'CODE128',
        displayValue: true,
        width: 2,
        height: 60,
        margin: 10,
        fontSize: 16,
        lineColor: '#3880ff',
      });
      this.presentToast('Barcode generated successfully!', 'success');
    }, 100);
  }

  clearGenerator() {
    this.product = { name: '', price: '' };
    this.barcodeValue = '';
  }

  // Barcode Scanning Functions
  async scanBarcode() {
    try {
      const barcodeData = await this.barcodeScanner.scan();
      if (barcodeData.text) {
        const scannedProduct = await this.indexedDBService.getProduct(barcodeData.text);
        
        if (scannedProduct) {
          this.scannedProducts.push(scannedProduct);
          // Add this sale to the Sales store
          await this.indexedDBService.addSale(scannedProduct.name, scannedProduct.price);
          this.presentToast(`Scanned: ${scannedProduct.name}`, 'success');
        } else {
          this.presentToast('Product not found!', 'warning');
        }
      }
    } catch (err) {
      console.log('Error while scanning:', err);
      this.presentToast('Scanning failed. Please try again.', 'danger');
    }
  }

  getTotalBill(): number {
    return this.scannedProducts.reduce((total, product) => total + product.price, 0);
  }

  clearScannedProducts() {
    this.scannedProducts = [];
  }

  // Utility Function
  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
      position: 'top'
    });
    await toast.present();
  }

  goToReports() {
    this.router.navigate(['/reports']);
  }
  goToPreviousScans() {
    this.router.navigate(['/previous-scan']);
  }
  
 
}  