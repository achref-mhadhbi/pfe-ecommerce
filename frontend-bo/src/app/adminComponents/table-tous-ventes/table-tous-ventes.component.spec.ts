import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableTousVentesComponent } from './table-tous-ventes.component';

describe('TableTousVentesComponent', () => {
  let component: TableTousVentesComponent;
  let fixture: ComponentFixture<TableTousVentesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableTousVentesComponent]
    });
    fixture = TestBed.createComponent(TableTousVentesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
