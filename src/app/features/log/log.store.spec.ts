import { TestBed } from '@angular/core/testing';
import { LogStore } from './log.store';

describe('LogStore', () => {
    let store: LogStore;
    let originalDateNow: typeof Date.now;

    beforeEach(() => {
        originalDateNow = Date.now;
        TestBed.configureTestingModule({
            providers: [LogStore],
        });
        store = TestBed.inject(LogStore);
    });

    afterEach(() => {
        Date.now = originalDateNow;
    });

    it('should append entries (newest first) and clear', () => {
        Date.now = (() => 111) as unknown as typeof Date.now;
        store.log('timer.start');

        Date.now = (() => 222) as unknown as typeof Date.now;
        store.log('task.create', { title: 'A' });

        const entries = store.entries();
        expect(entries.length).toBe(2);
        expect(entries[0].atMs).toBe(222);
        expect(entries[0].type).toBe('task.create');
        expect(entries[1].atMs).toBe(111);
        expect(entries[1].type).toBe('timer.start');

        store.clear();
        expect(store.entries().length).toBe(0);
    });
});
