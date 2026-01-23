import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierFournisseurFormComponent } from './modifier-fournisseur-form.component';

describe('ModifierFournisseurFormComponent', () => {
  let component: ModifierFournisseurFormComponent;
  let fixture: ComponentFixture<ModifierFournisseurFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierFournisseurFormComponent]
    });
    fixture = TestBed.createComponent(ModifierFournisseurFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
