import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroTransaccion } from './filtro-transaccion';

describe('FiltroTransaccion', () => {
  let component: FiltroTransaccion;
  let fixture: ComponentFixture<FiltroTransaccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroTransaccion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroTransaccion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
