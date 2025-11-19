import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JakempoComponent } from './jakempo/jakempo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JakempoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jakempo-front');
}
