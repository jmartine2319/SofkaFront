import { Component ,inject} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ComisionesService } from '../../app/shared/services/comisiones';

@Component({
  selector: 'app-filtro-transaccion',
  imports: [ReactiveFormsModule],
  templateUrl: './filtro-transaccion.html',
  styleUrl: './filtro-transaccion.css',
})
export class FiltroTransaccion {
  protected formFiltro: FormGroup;
  private fb = inject(FormBuilder);
  private comisionesService = inject(ComisionesService);

  constructor(public dialogRef: MatDialogRef<FiltroTransaccion>) {
    this.formFiltro = this.fb.group({
      fechaInicio: ['', [Validators.required]],
      fechaFin: ['', [Validators.required]]
    });
  }

  protected aplicarFiltro(): void {
    const filtro = this.formFiltro.value;
    // Lógica para aplicar el filtro
  }

  protected limpiarFiltro(): void {
    this.formFiltro.reset();
  }

  protected cancel(): void {
    this.dialogRef.close();
  }

  protected convertirParaFiltrar(fecha: string): string {
    if (!fecha) return '';
    const [dia, mes, año] = fecha.split('-');
    return `${año}/${mes}/${dia}`;
  }

  protected submit(): void {
    if (this.formFiltro.valid) {
      const filtro = this.formFiltro.value;
      filtro.fechaInicio = this.convertirParaFiltrar(filtro.fechaInicio);
      filtro.fechaFin = this.convertirParaFiltrar(filtro.fechaFin);
      this.comisionesService.consultarTransaccionesFiltro(filtro)
        .subscribe(response => {
          this.dialogRef.close(response);
        });
    }
  }
}
