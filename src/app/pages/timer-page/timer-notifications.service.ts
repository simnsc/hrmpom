import { inject, Injectable } from '@angular/core';
import { TimerPhase } from './timer-page.store';
import { TimerPhaseLabelPipe } from '../../shared/pipes/timer-phase-label.pipe';

@Injectable({ providedIn: 'root' })
export class TimerNotificationsService {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private timerPhaseLabelPipe = inject(TimerPhaseLabelPipe);

    // ===========================================================================================
    // ==== Permission
    // ===========================================================================================

    /**
     * Requests permission to show notifications.
     */
    requestPermissionBestEffort(): void {
        if (typeof Notification === 'undefined') {
            return;
        }

        if (Notification.permission !== 'default') {
            return;
        }

        // Do not block timer start on permission.
        void Notification.requestPermission().catch(() => undefined);
    }

    // ===========================================================================================
    // ==== Notify
    // ===========================================================================================

    /**
     * Notifies the user that the timer has ended.
     */
    notifyPhaseEndedIfHidden(params: { phase: TimerPhase; activeTaskTitle?: string | null }): void {
        // Only when browser is hidden
        if (document.visibilityState === 'visible') {
            return;
        }

        if (typeof Notification === 'undefined') {
            return;
        }

        if (Notification.permission !== 'granted') {
            return;
        }

        const phaseLabel = this.timerPhaseLabelPipe.transform(params.phase);
        const body = params.activeTaskTitle
            ? `${phaseLabel} beendet: ${params.activeTaskTitle}`
            : `${phaseLabel} beendet.`;

        try {
            new Notification('Timer abgelaufen', { body });
        } catch (error) {
            console.error('Notification error', error);
        }
    }
}
