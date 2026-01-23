import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableVentesLivreesComponent } from './table-ventes-livrees.component';

describe('TableVentesLivreesComponent', () => {
  let component: TableVentesLivreesComponent;
  let fixture: ComponentFixture<TableVentesLivreesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableVentesLivreesComponent]
    });
    fixture = TestBed.createComponent(TableVentesLivreesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
