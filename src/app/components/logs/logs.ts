import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService, LogEntry } from '../../services/game-state.service';

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, AsyncPipe, FormsModule],
  templateUrl: './logs.html',
  styleUrl: './logs.css',
})
export class Logs {
  private gameStateService = inject(GameStateService);
  gameState$ = this.gameStateService.getGameState();

  // Track which logs have been unlocked (by date)
  unlockedLogs = new Set<string>();

  // Track password input for each log
  passwordInputs: { [key: string]: string } = {};

  checkPassword(log: LogEntry): void {
    const inputPassword = this.passwordInputs[log.date];
    if (inputPassword && inputPassword === log.password) {
      this.unlockedLogs.add(log.date);
      this.passwordInputs[log.date] = ''; // Clear input after successful unlock
    }
  }

  isLocked(log: LogEntry): boolean {
    return !!log.password && !this.unlockedLogs.has(log.date);
  }
}
