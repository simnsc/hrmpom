import { TestBed } from '@angular/core/testing';
import { SettingsPageStore } from './settings-page.store';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { DEFAULT_SETTINGS } from '../../features/settings/settings.model';

describe('SettingsStore', () => {
    let store: SettingsPageStore;
    let adapter: SettingsAdapter;

    beforeEach(() => {
        localStorage.clear();
        TestBed.configureTestingModule({});
        adapter = TestBed.inject(SettingsAdapter);
        store = TestBed.inject(SettingsPageStore);
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('initial load', () => {
        it('should load defaults when no stored values exist', () => {
            expect(store.workMinutes()).toBe(DEFAULT_SETTINGS.workMinutes);
            expect(store.breakMinutes()).toBe(DEFAULT_SETTINGS.breakMinutes);
            expect(store.isLocked()).toBe(DEFAULT_SETTINGS.isLocked);
        });

        it('should load stored values when they exist', () => {
            adapter.saveWorkMinutes(40);
            adapter.saveBreakMinutes(8);

            // Re-create store to test loading
            TestBed.resetTestingModule();
            TestBed.configureTestingModule({});
            const newStore = TestBed.inject(SettingsPageStore);

            expect(newStore.workMinutes()).toBe(40);
            expect(newStore.breakMinutes()).toBe(8);
        });
    });

    describe('setWorkMinutes', () => {
        it('should update work minutes in store', () => {
            store.setWorkMinutes(30);
            expect(store.workMinutes()).toBe(30);
        });

        it('should not update work minutes when locked', () => {
            store.setLocked(true);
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
            store.setLocked(true);
            store.setBreakMinutes(10);
            expect(store.breakMinutes()).toBe(DEFAULT_SETTINGS.breakMinutes);
        });
    });

    describe('persist methods', () => {
        it('should persist work minutes to adapter on persistWorkMinutes call', () => {
            store.setWorkMinutes(45);
            store.persistWorkMinutes();

            const loaded = adapter.load();
            expect(loaded.workMinutes).toBe(45);
        });

        it('should persist break minutes to adapter on persistBreakMinutes call', () => {
            store.setBreakMinutes(12);
            store.persistBreakMinutes();

            const loaded = adapter.load();
            expect(loaded.breakMinutes).toBe(12);
        });
    });

    describe('computed settings', () => {
        it('should provide computed settings object', () => {
            store.setWorkMinutes(50);
            store.setBreakMinutes(15);
            store.setLocked(true);

            expect(store.workMinutes()).toBe(50);
            expect(store.breakMinutes()).toBe(15);
            expect(store.isLocked()).toBe(true);
        });
    });
});
