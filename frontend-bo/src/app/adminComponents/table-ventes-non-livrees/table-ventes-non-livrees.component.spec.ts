import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableVentesNonLivreesComponent } from './table-ventes-non-livrees.component';

describe('TableVentesNonLivreesComponent', () => {
  let component: TableVentesNonLivreesComponent;
  let fixture: ComponentFixture<TableVentesNonLivreesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableVentesNonLivreesComponent]
    });
    fixture = TestBed.createComponent(TableVentesNonLivreesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
