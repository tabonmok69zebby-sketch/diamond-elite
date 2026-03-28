import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pubb } from './pubb';

describe('Pubb', () => {
  let component: Pubb;
  let fixture: ComponentFixture<Pubb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pubb],
    }).compileComponents();

    fixture = TestBed.createComponent(Pubb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
