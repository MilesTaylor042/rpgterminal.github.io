import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService } from '../../services/game-state.service';
import { Database, ref, update, get } from '@angular/fire/database';
import { firstValueFrom } from 'rxjs';

@Component({
    selector: 'app-emergency',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './emergency.html',
    styleUrl: './emergency.css',
})
export class Emergency {
    private gameStateService = inject(GameStateService);
    private db = inject(Database);
    gameState$ = this.gameStateService.getGameState();

    async toggleDistressBeacon(): Promise<void> {
        const currentState = await firstValueFrom(this.gameState$);
        const newValue = !currentState?.emergencyStatus?.distressBeacon;

        await update(ref(this.db), {
            'emergencyStatus/distressBeacon': newValue
        });
    }

    async toggleEmergencyPower(system: 'lifeSupport' | 'engines' | 'weapons' | 'shields'): Promise<void> {
        const currentState = await firstValueFrom(this.gameState$);
        if (!currentState?.emergencyStatus?.powerRouting) return;

        const routing = currentState.emergencyStatus.powerRouting;
        const currentValue = routing[system];

        // Count currently active systems
        const activeCount = [
            routing.lifeSupport,
            routing.engines,
            routing.weapons,
            routing.shields
        ].filter(v => v).length;

        // If trying to activate and already have 2 active, don't allow
        if (!currentValue && activeCount >= 2) {
            console.log('Maximum 2 systems can have emergency power');
            return;
        }

        // Toggle the system
        await update(ref(this.db), {
            [`emergencyStatus/powerRouting/${system}`]: !currentValue
        });
    }

    activateFireSuppression(section: string): void {
        console.log('Fire suppression activated for:', section);
        // Could add Firebase write here if needed
    }
}
