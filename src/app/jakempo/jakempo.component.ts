import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JakempoService, Choice } from './jakempo.service';

@Component({
  selector: 'app-jakempo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jakempo.component.html',
  styleUrls: ['./jakempo.component.css']
})
export class JakempoComponent {
  resultText = '';

  constructor(public game: JakempoService) {}

  play(choice: Choice) {
    const winner = this.game.play(choice);
    if (winner === 'player') this.resultText = 'Você ganhou!';
    else if (winner === 'computer') this.resultText = 'Computador ganhou.';
    else this.resultText = 'Empate.';
  }

  reset() {
    this.game.reset();
    this.resultText = '';
  }
}
