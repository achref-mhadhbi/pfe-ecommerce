import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierProduitFormComponent } from './modifier-produit-form.component';

describe('ModifierProduitFormComponent', () => {
  let component: ModifierProduitFormComponent;
  let fixture: ComponentFixture<ModifierProduitFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierProduitFormComponent]
    });
    fixture = TestBed.createComponent(ModifierProduitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
