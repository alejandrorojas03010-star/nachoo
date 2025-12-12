import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PadreComponent } from './components/padre/padre';


@Component({
  selector: 'app-root',
  // 2. Agrégalo a la lista
  imports: [RouterOutlet, PadreComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // ...
}