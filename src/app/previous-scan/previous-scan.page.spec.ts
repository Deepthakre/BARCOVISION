import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreviousScanPage } from './previous-scan.page';

describe('PreviousScanPage', () => {
  let component: PreviousScanPage;
  let fixture: ComponentFixture<PreviousScanPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviousScanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
