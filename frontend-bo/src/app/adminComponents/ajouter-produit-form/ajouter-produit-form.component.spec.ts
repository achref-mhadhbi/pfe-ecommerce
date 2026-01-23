import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterProduitFormComponent } from './ajouter-produit-form.component';

describe('AjouterProduitFormComponent', () => {
  let component: AjouterProduitFormComponent;
  let fixture: ComponentFixture<AjouterProduitFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterProduitFormComponent]
    });
    fixture = TestBed.createComponent(AjouterProduitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
