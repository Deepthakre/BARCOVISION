import { Injectable } from '@angular/core';
import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface ProductDB extends DBSchema {
  Products: {
    key: string;
    value: { key: string; name: string; price: number };
  };
  Sales: {
    key: string;
    value: { id: string; name: string; price: number; date: string };
  };
}

@Injectable({
  providedIn: 'root',
})
export class IndexedDBService {
  private db!: IDBPDatabase<ProductDB>;
  private isInitialized = false;

  constructor() {
    this.initDB();
  }

  async initDB() {
    this.db = await openDB<ProductDB>('ProductDB', 2, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('Products')) {
          db.createObjectStore('Products', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('Sales')) {
          db.createObjectStore('Sales', { keyPath: 'id' });
        }
      },
    });
    this.isInitialized = true;
  }

  private async ensureInitialized() {
    if (!this.isInitialized) {
      await this.initDB();
    }
  }

  async addProduct(barcode: string, name: string, price: number) {
    await this.ensureInitialized();
    await this.db.put('Products', { key: barcode, name, price });
  }

  async getProduct(barcode: string) {
    await this.ensureInitialized();
    return await this.db.get('Products', barcode);
  }

  async getAllProducts() {
    await this.ensureInitialized();
    return await this.db.getAll('Products');
  }

  async addSale(name: string, price: number) {
    await this.ensureInitialized();
    const id = new Date().getTime().toString();
    const date = new Date().toISOString();
    await this.db.add('Sales', { id, name, price, date });
  }

  async getSalesBetweenDates(start: Date, end: Date) {
    await this.ensureInitialized();
    const allSales = await this.db.getAll('Sales');
    return allSales.filter(sale => {
      const saleDate = new Date(sale.date);
      return saleDate >= start && saleDate <= end;
    });
  }

  async getBestSellingProducts() {
    await this.ensureInitialized();
    const allSales = await this.db.getAll('Sales');
    const countMap: { [key: string]: number } = {};

    allSales.forEach(sale => {
      countMap[sale.name] = (countMap[sale.name] || 0) + 1;
    });

    const sorted = Object.entries(countMap)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));

    return sorted;
  }

  async getAllScannedProducts() {
    await this.ensureInitialized();
    return await this.db.getAll('Sales');
  }
  
}
