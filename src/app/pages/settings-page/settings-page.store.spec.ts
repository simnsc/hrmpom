import { TestBed } from '@angular/core/testing';
import { SettingsPageStore } from './settings-page.store';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { DEFAULT_SETTINGS } from '../../model/settings.model';
import { TimeStore } from '../../features/time/time.store';

describe('SettingsStore', () => {
    let store: SettingsPageStore;
    let adapter: SettingsAdapter;
    let timeStore: TimeStore;

    beforeEach(() => {
        localStorage.clear();
        TestBed.configureTestingModule({});
        adapter = TestBed.inject(SettingsAdapter);
        timeStore = TestBed.inject(TimeStore);
        store = TestBed.inject(SettingsPageStore);
    });

    afterEach(() => {
        timeStore.reset();
        localStorage.clear();
    });

    describe('initial load', () => {
        it('should load defaults when no stored values exist', () => {
            expect(store.workMinutes()).toBe(DEFAULT_SETTINGS.workMinutes);
            expect(store.breakMinutes()).toBe(DEFAULT_SETTINGS.breakMinutes);
            expect(store.longBreakMinutes()).toBe(DEFAULT_SETTINGS.longBreakMinutes);
            expect(store.isLocked()).toBe(false);
        });

        it('should load stored values when they exist', () => {
            adapter.saveWorkMinutes(40);
            adapter.saveBreakMinutes(8);
            adapter.saveLongBreakMinutes(22);

            // Re-create store to test loading
            TestBed.resetTestingModule();
            TestBed.configureTestingModule({});
            const newStore = TestBed.inject(SettingsPageStore);

            expect(newStore.workMinutes()).toBe(40);
            expect(newStore.breakMinutes()).toBe(8);
            expect(newStore.longBreakMinutes()).toBe(22);
        });
    });

    describe('setWorkMinutes', () => {
        it('should update work minutes in store', () => {
            store.setWorkMinutes(30);
            expect(store.workMinutes()).toBe(30);
        });

        it('should not update work minutes when locked', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();
            store.setWorkMinutes(30);
            expect(store.workMinutes()).toBe(DEFAULT_SETTINGS.workMinutes);
        });
    });

    describe('setBreakMinutes', () => {
        it('should update break minutes in store', () => {
            store.setBreakMinutes(10);
            expect(store.breakMinutes()).toBe(10);
        });

        it('should not update break minutes when locked', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();
            store.setBreakMinutes(10);
            expect(store.breakMinutes()).toBe(DEFAULT_SETTINGS.breakMinutes);
        });
    });

    describe('setLongBreakMinutes', () => {
        it('should update long break minutes in store', () => {
            store.setLongBreakMinutes(20);
            expect(store.longBreakMinutes()).toBe(20);
        });

        it('should not update long break minutes when locked', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();
            store.setLongBreakMinutes(20);
            expect(store.longBreakMinutes()).toBe(DEFAULT_SETTINGS.longBreakMinutes);
        });
    });

    describe('persist methods', () => {
        it('should persist work minutes to adapter on persistWorkMinutes call', () => {
            store.setWorkMinutes(45);
            store.persistWorkMinutes();

            const loaded = adapter.load();
            expect(loaded.workMinutes).toBe(45);
        });

        it('should update timer duration immediately when work minutes are persisted (idle/stopped)', () => {
            store.setWorkMinutes(30);
            store.persistWorkMinutes();

            expect(timeStore.initialDurationSeconds()).toBe(30 * 60);
            expect(timeStore.remainingSeconds()).toBe(30 * 60);
        });

        it('should persist break minutes to adapter on persistBreakMinutes call', () => {
            store.setBreakMinutes(12);
            store.persistBreakMinutes();

            const loaded = adapter.load();
            expect(loaded.breakMinutes).toBe(12);
        });

        it('should persist long break minutes to adapter on persistLongBreakMinutes call', () => {
            store.setLongBreakMinutes(18);
            store.persistLongBreakMinutes();

            const loaded = adapter.load();
            expect(loaded.longBreakMinutes).toBe(18);
        });
    });

    describe('isLocked', () => {
        it('should be true when timer is running', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();

            expect(store.isLocked()).toBe(true);
        });

        it('should be true when timer is paused', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();
            timeStore.pause();

            expect(store.isLocked()).toBe(true);
        });

        it('should be false when timer is stopped', () => {
            timeStore.setInitialDurationSeconds(60);
            timeStore.start();
            timeStore.stop();

            expect(store.isLocked()).toBe(false);
        });
    });
});
