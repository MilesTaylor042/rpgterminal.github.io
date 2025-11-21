import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { TerminalLayoutComponent } from './components/terminal-layout/terminal-layout';
import { CargoTerminal } from './components/cargo-terminal/cargo-terminal';
import { CommsTerminal } from './components/comms-terminal/comms-terminal';
import { GameStateService } from './services/game-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TerminalLayoutComponent, CargoTerminal, CommsTerminal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'avarice-terminal';
  private gameStateService = inject(GameStateService);
  gameState = toSignal(this.gameStateService.getGameState());
}
