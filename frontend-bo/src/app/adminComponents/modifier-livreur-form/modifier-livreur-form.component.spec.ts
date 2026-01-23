import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierLivreurFormComponent } from './modifier-livreur-form.component';

describe('ModifierLivreurFormComponent', () => {
  let component: ModifierLivreurFormComponent;
  let fixture: ComponentFixture<ModifierLivreurFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModifierLivreurFormComponent]
    });
    fixture = TestBed.createComponent(ModifierLivreurFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
