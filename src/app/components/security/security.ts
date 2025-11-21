import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService, DoorStatus } from '../../services/game-state.service';
import { Database, ref, update } from '@angular/fire/database';
import { firstValueFrom } from 'rxjs';

@Component({
    selector: 'app-security',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './security.html',
    styleUrl: './security.css',
})
export class Security {
    private gameStateService = inject(GameStateService);
    private db = inject(Database);
    gameState$ = this.gameStateService.getGameState();

    // Password for security section
    securityPassword: string = '';
    securityUnlocked: boolean = false;

    unlockSecurity(): void {
        // Check against Firebase or hardcoded password
        if (this.securityPassword === 'SECURITY_OVERRIDE') {
            this.securityUnlocked = true;
            this.securityPassword = '';
        }
    }

    async toggleDoorLock(doorId: string): Promise<void> {
        const currentState = await firstValueFrom(this.gameState$);
        const door = currentState?.doors?.find(d => d.id === doorId);
        if (!door) return;

        await update(ref(this.db), {
            [`doors/${currentState.doors!.indexOf(door)}/locked`]: !door.locked
        });
    }

    async toggleQuarantine(): Promise<void> {
        const currentState = await firstValueFrom(this.gameState$);
        const newQuarantineState = !currentState?.quarantineActive;

        // Update quarantine status
        await update(ref(this.db), {
            'quarantineActive': newQuarantineState
        });

        // Lock/unlock all doors based on quarantine
        if (currentState?.doors) {
            const doorUpdates: any = {};
            currentState.doors.forEach((door, index) => {
                doorUpdates[`doors/${index}/locked`] = newQuarantineState;
            });
            await update(ref(this.db), doorUpdates);
        }
    }
}
