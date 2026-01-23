import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableFournisseursComponent } from './table-fournisseurs.component';

describe('TableFournisseursComponent', () => {
  let component: TableFournisseursComponent;
  let fixture: ComponentFixture<TableFournisseursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableFournisseursComponent]
    });
    fixture = TestBed.createComponent(TableFournisseursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
