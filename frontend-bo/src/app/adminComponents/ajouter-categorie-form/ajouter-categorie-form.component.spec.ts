import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterCategorieFormComponent } from './ajouter-categorie-form.component';

describe('AjouterCategorieFormComponent', () => {
  let component: AjouterCategorieFormComponent;
  let fixture: ComponentFixture<AjouterCategorieFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterCategorieFormComponent]
    });
    fixture = TestBed.createComponent(AjouterCategorieFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
