import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultaTransaccion } from './consulta-transaccion';

describe('ConsultaTransaccion', () => {
  let component: ConsultaTransaccion;
  let fixture: ComponentFixture<ConsultaTransaccion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaTransaccion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultaTransaccion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
