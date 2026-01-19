import { Component , Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ComisionesService } from '../../app/shared/services/comisiones';
import { DataModal } from '../../app/shared/models/data-modal';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  protected titulo: string = '';
  protected idTransaccion: number | null = null;
  protected formGestion: FormGroup;
  private fb = inject(FormBuilder);

  constructor(
    private comisionesService: ComisionesService,
    public dialogRef: MatDialogRef<Formulario>,
    @Inject(MAT_DIALOG_DATA) public data: DataModal
  ) {
    this.formGestion = this.fb.group({
      monto: ['', [Validators.required]],
      fecha: ['', [Validators.required]]
    });

    // Obtener titulo del data
    this.titulo = data?.titulo || 'Formulario';
    this.idTransaccion = data?.transaccion?.id || null;

  }


  protected convertirFechaParaGuardar(fecha: string): string {
    if (!fecha) return '';
    const [dia, mes, año] = fecha.split('-');
    return `${año}/${mes}/${dia}`;
  }

  protected cancel(): void {
    this.dialogRef.close();
  }

  protected submit(): void {
    if (this.formGestion.valid) {
      const datosFormulario = {
        ...this.formGestion.value,
        fecha: this.convertirFechaParaGuardar(this.formGestion.value.fecha),
        id: this.idTransaccion
      };
      console.log('Datos a guardar:', datosFormulario);
      this.comisionesService.guardarTransacciones(datosFormulario)
        .subscribe(response => {
          this.dialogRef.close(response);
        });
    }
  }
}
