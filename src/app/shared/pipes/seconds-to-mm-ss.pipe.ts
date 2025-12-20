import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'secondsToMmSs' })
export class SecondsToMmSsPipe implements PipeTransform {
    transform(totalSeconds: number | null | undefined): string {
        if (totalSeconds === null || totalSeconds === undefined) {
            return '00:00';
        }

        const safeSeconds = Math.max(0, Math.floor(totalSeconds));
        const minutes = Math.floor(safeSeconds / 60);
        const seconds = safeSeconds % 60;

        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}
