import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PricingAndBooking } from './pricing-and-booking';

describe('PricingAndBooking', () => {
  let component: PricingAndBooking;
  let fixture: ComponentFixture<PricingAndBooking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PricingAndBooking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PricingAndBooking);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
