import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConsultaTransaccion } from "../features/consulta-transaccion/consulta-transaccion";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ConsultaTransaccion],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SofkaFront');
}
