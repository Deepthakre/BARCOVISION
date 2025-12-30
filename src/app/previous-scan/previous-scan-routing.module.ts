import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PreviousScanPage } from './previous-scan.page';

const routes: Routes = [
  {
    path: '',
    component: PreviousScanPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PreviousScanPageRoutingModule {}
