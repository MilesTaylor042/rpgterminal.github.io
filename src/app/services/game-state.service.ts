import { Injectable, inject } from '@angular/core';
import { Database, objectVal, ref } from '@angular/fire/database';
import { Observable } from 'rxjs';

export interface System {
    name: string;
    status: 'OPTIMAL' | 'OFFLINE' | 'ERROR' | 'WARNING';
    details: string;
}

export interface CrewMember {
    id: string;
    name: string;
    rank: string;
    status: 'ALIVE' | 'DECEASED' | 'MIA' | 'DESTROYED';
    vitals: string;
}

export interface LogEntry {
    date: string;
    author: string;
    content: string;
    password?: string;
}

export interface Dashboard {
    fuel: number;
    hull: number;
    oxygen: number;
    reactor: string;
}

export interface AccessLevel {
    security: number;
    engineering: number;
    medical: number;
    command: number;
}

export interface DoorStatus {
    id: string;
    name: string;
    location: string;
    locked: boolean;
    malfunctioning?: boolean;
}

export interface CargoContainer {
    id: string;
    description: string;
    locked: boolean;
    requiresCode?: string;
    contents?: string;
}

export interface Message {
    id: string;
    timestamp: string;
    from: string;
    to: string;
    content: string;
    encrypted?: boolean;
    decryptionKey?: string;
}

export interface Frequency {
    id: string;
    frequency: string;
    signal: string;
    encrypted: boolean;
}

export interface EmergencyStatus {
    selfDestruct?: {
        armed: boolean;
        countdown: number;
        captainCodeEntered: boolean;
        officerCodeEntered: boolean;
    };
    distressBeacon: boolean;
    powerRouting: {
        lifeSupport: boolean;
        engines: boolean;
        weapons: boolean;
        shields: boolean;
    };
}

export interface GameState {
    terminalMode: 'offline' | 'main' | 'cargo' | 'comms';
    alerts: string[];
    shipName: string;
    dashboard: Dashboard;
    systems: System[];
    crew: CrewMember[];
    logs: LogEntry[];

    // Access control
    playerAccess?: AccessLevel;

    // Security
    doors?: DoorStatus[];
    quarantineActive?: boolean;

    // Emergency
    emergencyStatus?: EmergencyStatus;

    // Cargo
    cargoContainers?: CargoContainer[];

    // Comms
    messages?: Message[];
    frequencies?: Frequency[];
}

@Injectable({
    providedIn: 'root'
})
export class GameStateService {
    private db = inject(Database);

    getGameState(): Observable<GameState> {
        return objectVal<GameState>(ref(this.db, '/'));
    }
}
