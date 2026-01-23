import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavorisDialogComponent } from './favoris-dialog.component';

describe('FavorisDialogComponent', () => {
  let component: FavorisDialogComponent;
  let fixture: ComponentFixture<FavorisDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FavorisDialogComponent]
    });
    fixture = TestBed.createComponent(FavorisDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
