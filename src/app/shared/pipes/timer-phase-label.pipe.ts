import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'timerPhaseLabel' })
export class TimerPhaseLabelPipe implements PipeTransform {
    transform(phase: string | null | undefined): string {
        if (phase === 'work') {
            return 'Arbeitsphase';
        }
        if (phase === 'break') {
            return 'Pause';
        }
        if (phase === 'longBreak') {
            return 'Lange Pause';
        }

        return '';
    }
}
