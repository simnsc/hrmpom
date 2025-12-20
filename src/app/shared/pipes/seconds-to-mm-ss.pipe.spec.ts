import { SecondsToMmSsPipe } from './seconds-to-mm-ss.pipe';

describe('SecondsToMmSsPipe', () => {
    it('should format seconds as mm:ss', () => {
        const pipe = new SecondsToMmSsPipe();

        expect(pipe.transform(0)).toBe('00:00');
        expect(pipe.transform(9)).toBe('00:09');
        expect(pipe.transform(65)).toBe('01:05');
    });
});
