import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryFeeComponent } from './category-fee.component';

describe('CategoryFeeComponent', () => {
  let component: CategoryFeeComponent;
  let fixture: ComponentFixture<CategoryFeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryFeeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryFeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
