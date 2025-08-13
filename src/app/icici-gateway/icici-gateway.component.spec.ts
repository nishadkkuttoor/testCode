import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IciciGatewayComponent } from './icici-gateway.component';

describe('IciciGatewayComponent', () => {
  let component: IciciGatewayComponent;
  let fixture: ComponentFixture<IciciGatewayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IciciGatewayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IciciGatewayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
