import { TimerPhaseLabelPipe } from './timer-phase-label.pipe';

describe('TimerPhaseLabelPipe', () => {
    it('should map phases to the German UI label', () => {
        const pipe = new TimerPhaseLabelPipe();

        expect(pipe.transform('work')).toBe('Arbeitsphase');
        expect(pipe.transform('break')).toBe('Pause');
        expect(pipe.transform('longBreak')).toBe('Lange Pause');
    });

    it('should return an empty string for unknown values', () => {
        const pipe = new TimerPhaseLabelPipe();

        expect(pipe.transform(undefined)).toBe('');
        expect(pipe.transform(null)).toBe('');
        expect(pipe.transform('other')).toBe('');
    });
});
