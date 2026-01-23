import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterFournisseurFormComponent } from './ajouter-fournisseur-form.component';

describe('AjouterFournisseurFormComponent', () => {
  let component: AjouterFournisseurFormComponent;
  let fixture: ComponentFixture<AjouterFournisseurFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterFournisseurFormComponent]
    });
    fixture = TestBed.createComponent(AjouterFournisseurFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
