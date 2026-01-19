import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComisionesService } from '../../app/shared/services/comisiones';
import { Formulario } from '../formulario/formulario';
import { MatDialog } from '@angular/material/dialog';
import { Transaccion } from '../../app/shared/models/transaccion';
import { FiltroTransaccion } from '../filtro-transaccion/filtro-transaccion';
import { Encabezado } from "../encabezado/encabezado";
import { Piepagina } from "../piepagina/piepagina";

@Component({
  selector: 'app-consulta-transaccion',
  imports: [CommonModule, Encabezado, Piepagina],
  templateUrl: './consulta-transaccion.html',
  styleUrl: './consulta-transaccion.css',
})
export class ConsultaTransaccion {

  readonly dialog = inject(MatDialog);
  private cdr = inject(ChangeDetectorRef);
  protected transaccionLista: Transaccion[] = [];
  private filtroActual: any = null;

  constructor(
    private comisionesService: ComisionesService
  ) {
    this.consultarTransacciones();
  }

  protected consultarTransacciones(): void {
    this.comisionesService.consultarTransacciones().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.transaccionLista = Array.isArray(data) ? data : [data];
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al consultar transacciones:', err);
      }
    });
  }

  protected abrirModal(index: number): void {
    let item: Transaccion | null = null;
    let titulo = 'Agregar Transacción';
    
    if (index >= 0) {
      titulo = 'Editar Transacción';
      item = this.transaccionLista[index];
    }
    
    const dialogRef = this.dialog.open(Formulario, {
      width: '600px',
      data: {
        transaccion: item,
        titulo: titulo
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('Modal cerrado, recargando lista...');
      // Recarga la lista después de cerrar el modal
      setTimeout(() => {
        if (this.filtroActual) {
          console.log('Aplicando filtro:', this.filtroActual);
          this.comisionesService.consultarTransaccionesFiltro(this.filtroActual).subscribe({
            next: (data) => {
              this.transaccionLista = Array.isArray(data) ? data : [data];
              this.cdr.markForCheck();
            }
          });
        } else {
          console.log('Recargando todas las transacciones');
          this.consultarTransacciones();
        }
      }, 500);
    });
  }

  protected abrirFiltro(): void {
    
    const dialogRef = this.dialog.open(FiltroTransaccion, {
      width: '600px',
      data: {
        transaccion: null,
        titulo: 'Filtrar Transacciones'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.transaccionLista = result as Transaccion[];
        this.cdr.markForCheck();
      }
    });
      
  }

  public filtrarTransacciones(filtro: any): void {
    this.filtroActual = filtro;
    this.comisionesService.consultarTransaccionesFiltro(filtro).subscribe(data => {
      this.transaccionLista = [data as Transaccion];
    });
  }

}
