import { Component } from '@angular/core';
import { HijoComponent } from '../hijo/hijo';

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [HijoComponent], // Importamos el componente hijo para usarlo en el HTML
  template: `
    <div style="border: 2px solid blue; padding: 20px;">
      <h1>Soy el Componente Padre</h1>
      
      <p>Voy a enviar este mensaje al hijo: "Orden de limpiar el cuarto"</p>
      
      <p>Respuesta del Hijo: <strong>{{ respuestaRecibida }}</strong></p>

      <hr>

      <app-hijo 
        [mensajeDePadre]="'Orden de limpiar el cuarto'" 
        (eventoRespuesta)="recibirDato($event)">
      </app-hijo>
    </div>
  `
})
export class PadreComponent {
  respuestaRecibida: string = '';

  // Esta función se ejecuta cuando el hijo emite el evento
  recibirDato(mensaje: string) {
    this.respuestaRecibida = mensaje;
    alert('El padre recibió: ' + mensaje); // Una alerta visual para tu expo
  }
}