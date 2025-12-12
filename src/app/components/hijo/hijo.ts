import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hijo',
  standalone: true, // Si usas Angular 17+ (o quítalo si usas Módulos)
  template: `
    <div style="border: 2px solid red; padding: 20px; margin: 10px;">
      <h3>Soy el Componente Hijo</h3>
      
      <p>Mensaje recibido del Padre: <strong>{{ mensajeDePadre }}</strong></p>

      <button (click)="enviarRespuesta()">Responder al Padre</button>
    </div>
  `
})
export class HijoComponent {
  // @Input permite que el Padre nos envíe datos
  @Input() mensajeDePadre: string = '';

  // @Output permite enviar eventos hacia afuera (al Padre)
  @Output() eventoRespuesta = new EventEmitter<string>();

  enviarRespuesta() {
    // Emitimos el evento con un mensaje
    this.eventoRespuesta.emit('¡Hola Papá, mensaje recibido!');
  }
}