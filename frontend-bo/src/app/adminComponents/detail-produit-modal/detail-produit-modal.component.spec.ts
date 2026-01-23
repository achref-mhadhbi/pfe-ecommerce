import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailProduitModalComponent } from './detail-produit-modal.component';

describe('DetailProduitModalComponent', () => {
  let component: DetailProduitModalComponent;
  let fixture: ComponentFixture<DetailProduitModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailProduitModalComponent]
    });
    fixture = TestBed.createComponent(DetailProduitModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
