import { LogMessagePipe } from './log-message.pipe';

describe('LogMessagePipe', () => {
    it('should render templates with placeholders', () => {
        const pipe = new LogMessagePipe();

        expect(
            pipe.transform({
                id: '1',
                atMs: 0,
                type: 'tasks.sample.add',
                data: { count: 3 },
            }),
        ).toBe('Beispielaufgaben erstellt: 3');
        expect(
            pipe.transform({
                id: '2',
                atMs: 0,
                type: 'task.solve.toggle',
                data: { state: 'erledigt', title: 'A' },
            }),
        ).toBe('Aufgabe erledigt: A');
    });

    it('should render static templates without data', () => {
        const pipe = new LogMessagePipe();
        expect(
            pipe.transform({
                id: '1',
                atMs: 0,
                type: 'timer.start',
            }),
        ).toBe('Timer gestartet');
    });
});
