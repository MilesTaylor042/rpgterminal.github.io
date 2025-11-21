import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { SystemStatus } from './components/system-status/system-status';
import { CrewManifest } from './components/crew-manifest/crew-manifest';
import { Logs } from './components/logs/logs';
import { Security } from './components/security/security';
import { Emergency } from './components/emergency/emergency';

export const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard },
    { path: 'systems', component: SystemStatus },
    { path: 'crew', component: CrewManifest },
    { path: 'logs', component: Logs },
    { path: 'security', component: Security },
    { path: 'emergency', component: Emergency },
];
