import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private gameStateService = inject(GameStateService);
  gameState$ = this.gameStateService.getGameState();
}
