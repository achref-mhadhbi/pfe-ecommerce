import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvoirRecuCommandeComponent } from './avoir-recu-commande.component';

describe('AvoirRecuCommandeComponent', () => {
  let component: AvoirRecuCommandeComponent;
  let fixture: ComponentFixture<AvoirRecuCommandeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AvoirRecuCommandeComponent]
    });
    fixture = TestBed.createComponent(AvoirRecuCommandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
