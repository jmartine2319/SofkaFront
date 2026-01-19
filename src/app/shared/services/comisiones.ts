import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaccion } from '../models/transaccion';
import { ComisionResponse } from '../models/comision-response';

@Injectable({
  providedIn: 'root',
})
export class ComisionesService {
  constructor(private http: HttpClient) {}

  urlBase = 'http://localhost:8080/sofka';

  consultarTransaccionesFiltro(filtro: any): Observable<Transaccion> {
    return this.http.post<Transaccion>(
      this.urlBase+'/comision/filtrar',
      filtro
    );
  }

  consultarTransacciones(): Observable<Transaccion[]> {
    return this.http.get<Transaccion[]>(
      this.urlBase+'/comision/listar'
    );
  }

  guardarTransacciones(transaccion: any): Observable<ComisionResponse> {
    return this.http.post<ComisionResponse>(
      this.urlBase+'/comision',
      transaccion
    );
  }
}