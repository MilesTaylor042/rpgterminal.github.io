import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-crew-manifest',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './crew-manifest.html',
  styleUrl: './crew-manifest.css',
})
export class CrewManifest {
  private gameStateService = inject(GameStateService);
  gameState$ = this.gameStateService.getGameState();
}
