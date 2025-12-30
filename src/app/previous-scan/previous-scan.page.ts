import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IndexedDBService } from '../indexed-dbservice.service';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-previous-scan',
  templateUrl: './previous-scan.page.html',
  styleUrls: ['./previous-scan.page.scss'],
  standalone: true,
    imports: [CommonModule, IonicModule, FormsModule],
})
export class PreviousScanPage implements OnInit {

  constructor(private indexedDBService: IndexedDBService, private router: Router) { }
  scan:any;
  scannedProducts: { id: string; name: string; price: number; date: string }[] = [];

  async ngOnInit() {
    this.scannedProducts = await this.indexedDBService.getAllScannedProducts();
    // Sort by newest scan first
    this.scannedProducts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    this.scan=this.indexedDBService.getAllProducts();
    console.log(this.scan);

  }

  goBack() {
    this.router.navigate(['/home']);
  }

}
