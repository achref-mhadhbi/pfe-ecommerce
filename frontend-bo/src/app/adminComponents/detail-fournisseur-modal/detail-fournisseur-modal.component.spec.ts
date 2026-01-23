import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailFournisseurModalComponent } from './detail-fournisseur-modal.component';

describe('DetailFournisseurModalComponent', () => {
  let component: DetailFournisseurModalComponent;
  let fixture: ComponentFixture<DetailFournisseurModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailFournisseurModalComponent]
    });
    fixture = TestBed.createComponent(DetailFournisseurModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
