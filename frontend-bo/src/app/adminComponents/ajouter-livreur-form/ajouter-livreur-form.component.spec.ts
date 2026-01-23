import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjouterLivreurFormComponent } from './ajouter-livreur-form.component';

describe('AjouterLivreurFormComponent', () => {
  let component: AjouterLivreurFormComponent;
  let fixture: ComponentFixture<AjouterLivreurFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AjouterLivreurFormComponent]
    });
    fixture = TestBed.createComponent(AjouterLivreurFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
