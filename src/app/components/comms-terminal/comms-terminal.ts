import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService, Message, Frequency } from '../../services/game-state.service';

@Component({
    selector: 'app-comms-terminal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './comms-terminal.html',
    styleUrl: './comms-terminal.css',
})
export class CommsTerminal {
    private gameStateService = inject(GameStateService);
    gameState$ = this.gameStateService.getGameState();

    // Track decrypted messages
    decryptedMessages = new Set<string>();
    decryptionInputs: { [key: string]: string } = {};

    // Track selected frequency
    selectedFrequency: string | null = null;

    decryptMessage(message: Message): void {
        const inputKey = this.decryptionInputs[message.id];
        if (inputKey && inputKey === message.decryptionKey) {
            this.decryptedMessages.add(message.id);
            this.decryptionInputs[message.id] = '';
        }
    }

    isDecrypted(message: Message): boolean {
        return !message.encrypted || this.decryptedMessages.has(message.id);
    }

    selectFrequency(frequencyId: string): void {
        this.selectedFrequency = frequencyId;
    }
}
