import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-terminal-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './terminal-layout.html',
  styleUrl: './terminal-layout.css'
})
export class TerminalLayoutComponent {
  private gameStateService = inject(GameStateService);
  gameState$ = this.gameStateService.getGameState();
}
