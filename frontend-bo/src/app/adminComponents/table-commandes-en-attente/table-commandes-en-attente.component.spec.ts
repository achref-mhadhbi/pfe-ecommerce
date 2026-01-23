import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCommandesEnAttenteComponent } from './table-commandes-en-attente.component';

describe('TableCommandesEnAttenteComponent', () => {
  let component: TableCommandesEnAttenteComponent;
  let fixture: ComponentFixture<TableCommandesEnAttenteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableCommandesEnAttenteComponent]
    });
    fixture = TestBed.createComponent(TableCommandesEnAttenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
