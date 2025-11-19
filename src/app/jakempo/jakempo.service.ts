import { Injectable } from '@angular/core';

export type Choice = 'pedra' | 'papel' | 'tesoura';

@Injectable({ providedIn: 'root' })
export class JakempoService {
  choices: Choice[] = ['pedra', 'papel', 'tesoura'];
  playerChoice?: Choice;
  computerChoice?: Choice;
  playerScore = 0;
  computerScore = 0;

  private storageKey = 'jakempo.scores.v1';

  constructor() {
    this.load();
  }

  play(choice: Choice): 'player' | 'computer' | 'draw' {
    this.playerChoice = choice;
    this.computerChoice = this.randomChoice();
    const winner = this.determineWinner(this.playerChoice, this.computerChoice);
    if (winner === 'player') this.playerScore++;
    else if (winner === 'computer') this.computerScore++;
    this.save();
    return winner;
  }

  randomChoice(): Choice {
    const i = Math.floor(Math.random() * this.choices.length);
    return this.choices[i];
  }

  determineWinner(p?: Choice, c?: Choice): 'player' | 'computer' | 'draw' {
    if (!p || !c) return 'draw';
    if (p === c) return 'draw';

    if (
      (p === 'pedra' && c === 'tesoura') ||
      (p === 'papel' && c === 'pedra') ||
      (p === 'tesoura' && c === 'papel')
    ) {
      return 'player';
    }
    return 'computer';
  }

  reset(): void {
    this.playerChoice = undefined;
    this.computerChoice = undefined;
    this.playerScore = 0;
    this.computerScore = 0;
    localStorage.removeItem(this.storageKey);
  }

  private save() {
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({ playerScore: this.playerScore, computerScore: this.computerScore })
      );
    } catch (e) {
      // ignore
    }
  }

  private load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      this.playerScore = parsed.playerScore || 0;
      this.computerScore = parsed.computerScore || 0;
    } catch (e) {
      // ignore
    }
  }
}
