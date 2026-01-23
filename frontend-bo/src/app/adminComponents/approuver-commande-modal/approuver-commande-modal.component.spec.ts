import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprouverCommandeModalComponent } from './approuver-commande-modal.component';

describe('ApprouverCommandeModalComponent', () => {
  let component: ApprouverCommandeModalComponent;
  let fixture: ComponentFixture<ApprouverCommandeModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApprouverCommandeModalComponent]
    });
    fixture = TestBed.createComponent(ApprouverCommandeModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
