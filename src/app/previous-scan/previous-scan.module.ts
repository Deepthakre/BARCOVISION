import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PreviousScanPageRoutingModule } from './previous-scan-routing.module';

import { PreviousScanPage } from './previous-scan.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PreviousScanPageRoutingModule
  ],
  declarations: []
})
export class PreviousScanPageModule {}
