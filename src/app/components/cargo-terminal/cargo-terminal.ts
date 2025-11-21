import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService, CargoContainer } from '../../services/game-state.service';
import { Database, ref, update } from '@angular/fire/database';
import { firstValueFrom } from 'rxjs';

@Component({
    selector: 'app-cargo-terminal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './cargo-terminal.html',
    styleUrl: './cargo-terminal.css',
})
export class CargoTerminal {
    private gameStateService = inject(GameStateService);
    private db = inject(Database);
    gameState$ = this.gameStateService.getGameState();

    // Track password inputs for locked containers
    passwordInputs: { [key: string]: string } = {};

    // Track unlocked containers (local state)
    unlockedContainers = new Set<string>();

    async unlockContainer(container: CargoContainer): Promise<void> {
        const inputPassword = this.passwordInputs[container.id];
        if (inputPassword && inputPassword === container.requiresCode) {
            this.unlockedContainers.add(container.id);
            this.passwordInputs[container.id] = '';

            // Persist to Firebase
            const currentState = await firstValueFrom(this.gameState$);
            if (currentState?.cargoContainers) {
                const containerIndex = currentState.cargoContainers.findIndex(c => c.id === container.id);
                if (containerIndex !== -1) {
                    await update(ref(this.db), {
                        [`cargoContainers/${containerIndex}/locked`]: false
                    });
                }
            }
        }
    }

    isLocked(container: CargoContainer): boolean {
        return container.locked && !this.unlockedContainers.has(container.id);
    }
}
