import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCommandesExpedieesComponent } from './table-commandes-expediees.component';

describe('TableCommandesExpedieesComponent', () => {
  let component: TableCommandesExpedieesComponent;
  let fixture: ComponentFixture<TableCommandesExpedieesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableCommandesExpedieesComponent]
    });
    fixture = TestBed.createComponent(TableCommandesExpedieesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
