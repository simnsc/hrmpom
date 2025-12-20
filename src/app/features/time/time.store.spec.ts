import { TestBed } from '@angular/core/testing';
import { SettingsAdapter } from '../settings/settings.adapter';
import { DEFAULT_SETTINGS } from '../settings/settings.model';
import { formatSecondsToMmSs, TimeStore } from './time.store';

describe('TimeStore', () => {
    let store: TimeStore;
    let nowMs = 0;
    let originalSetTimeout: typeof window.setTimeout;
    let originalClearTimeout: typeof window.clearTimeout;
    let originalDateNow: typeof Date.now;

    beforeEach(() => {
        localStorage.clear();

        originalSetTimeout = window.setTimeout;
        originalClearTimeout = window.clearTimeout;
        originalDateNow = Date.now;

        window.setTimeout = (() => 0 as unknown as number) as unknown as typeof window.setTimeout;
        window.clearTimeout = (() => undefined) as unknown as typeof window.clearTimeout;

        Date.now = (() => nowMs) as unknown as typeof Date.now;

        nowMs = 0;

        TestBed.configureTestingModule({
            providers: [TimeStore, SettingsAdapter],
        });

        TestBed.inject(SettingsAdapter);
        store = TestBed.inject(TimeStore);
    });

    afterEach(() => {
        localStorage.clear();

        window.setTimeout = originalSetTimeout;
        window.clearTimeout = originalClearTimeout;
        Date.now = originalDateNow;
    });

    function setNowMs(value: number): void {
        nowMs = value;
    }

    it('should initialize from default settings (workMinutes)', () => {
        expect(store.initialDurationSeconds()).toBe(DEFAULT_SETTINGS.workMinutes * 60);
        expect(store.remainingMmSs()).toBe('25:00');
        expect(store.status()).toBe('idle');
    });

    it('should start and count down based on absolute time', () => {
        setNowMs(0);
        store.start();
        expect(store.status()).toBe('running');

        setNowMs(10_000);
        store.refresh();
        expect(store.remainingMmSs()).toBe('24:50');
    });

    it('should pause and resume', () => {
        setNowMs(0);
        store.start();

        setNowMs(5_000);
        store.refresh();
        const remainingAt5s = store.remainingSeconds();

        store.pause();
        expect(store.status()).toBe('paused');

        setNowMs(20_000);
        store.refresh();
        expect(store.remainingSeconds()).toBe(remainingAt5s);

        store.resume();
        expect(store.status()).toBe('running');

        setNowMs(30_000);
        store.refresh();
        expect(store.remainingSeconds()).toBeLessThan(remainingAt5s);
    });

    it('should stop and reset to initial duration', () => {
        setNowMs(0);
        store.start();

        setNowMs(12_345);
        store.refresh();
        expect(store.remainingSeconds()).toBeLessThan(DEFAULT_SETTINGS.workMinutes * 60);

        store.stop();
        expect(store.status()).toBe('stopped');
        expect(store.remainingSeconds()).toBe(DEFAULT_SETTINGS.workMinutes * 60);
    });

    it('should reset to idle and initial duration', () => {
        setNowMs(0);
        store.start();

        setNowMs(12_345);
        store.refresh();
        expect(store.status()).toBe('running');
        expect(store.remainingSeconds()).toBeLessThan(DEFAULT_SETTINGS.workMinutes * 60);

        store.reset();
        expect(store.status()).toBe('idle');
        expect(store.remainingSeconds()).toBe(DEFAULT_SETTINGS.workMinutes * 60);
    });

    it('formatSecondsToMmSs should format mm:ss', () => {
        expect(formatSecondsToMmSs(0)).toBe('00:00');
        expect(formatSecondsToMmSs(9)).toBe('00:09');
        expect(formatSecondsToMmSs(65)).toBe('01:05');
    });

    it('setInitialDurationSeconds should not override remaining while paused', () => {
        setNowMs(0);
        store.start();

        setNowMs(5_000);
        store.refresh();
        store.pause();

        const remainingWhilePaused = store.remainingSeconds();
        store.setInitialDurationSeconds(100);

        expect(store.initialDurationSeconds()).toBe(100);
        expect(store.remainingSeconds()).toBe(remainingWhilePaused);
    });
});
