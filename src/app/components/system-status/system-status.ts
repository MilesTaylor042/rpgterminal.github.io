import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-system-status',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './system-status.html',
  styleUrl: './system-status.css',
})
export class SystemStatus {
  private gameStateService = inject(GameStateService);
  gameState$ = this.gameStateService.getGameState();
}
