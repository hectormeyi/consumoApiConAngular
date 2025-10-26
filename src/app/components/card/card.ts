import { Component, Input } from '@angular/core';
import { Character } from '../../character-interface';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
 @Input() character: Character | null = null;

  getStatusClass(): string {
    if (!this.character) return 'status-unknown';
    
    const status = this.character.status.toLowerCase();
    if (status === 'alive') return 'status-alive';
    if (status === 'dead') return 'status-dead';
    return 'status-unknown';
  }

  getStatusText(): string {
    if (!this.character) return '';
    return `${this.character.status} - ${this.character.species || 'Unknown'}`;
  }
}
