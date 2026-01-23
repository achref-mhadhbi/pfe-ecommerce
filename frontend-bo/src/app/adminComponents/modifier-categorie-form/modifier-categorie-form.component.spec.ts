import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierCategorieFormComponent } from './modifier-categorie-form.component';

describe('ModifierCategorieFormComponent', () => {
  let component: ModifierCategorieFormComponent;
  let fixture: ComponentFixture<ModifierCategorieFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierCategorieFormComponent]
    });
    fixture = TestBed.createComponent(ModifierCategorieFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
