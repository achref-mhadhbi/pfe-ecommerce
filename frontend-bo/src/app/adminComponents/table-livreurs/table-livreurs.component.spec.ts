import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableLivreursComponent } from './table-livreurs.component';

describe('TableLivreursComponent', () => {
  let component: TableLivreursComponent;
  let fixture: ComponentFixture<TableLivreursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableLivreursComponent]
    });
    fixture = TestBed.createComponent(TableLivreursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
