import { TestBed } from '@angular/core/testing';
import { SettingsAdapter } from './settings.adapter';
import { DEFAULT_SETTINGS } from '../../model/settings.model';

describe('SettingsAdapter', () => {
    let adapter: SettingsAdapter;

    beforeEach(() => {
        localStorage.clear();
        TestBed.configureTestingModule({});
        adapter = TestBed.inject(SettingsAdapter);
    });

    afterEach(() => {
        localStorage.clear();
    });

    describe('load', () => {
        it('should return default values when nothing is stored', () => {
            const settings = adapter.load();

            expect(settings.workMinutes).toBe(DEFAULT_SETTINGS.workMinutes);
            expect(settings.breakMinutes).toBe(DEFAULT_SETTINGS.breakMinutes);
            expect(settings.longBreakMinutes).toBe(DEFAULT_SETTINGS.longBreakMinutes);
        });

        it('should return stored values when they exist', () => {
            adapter.saveWorkMinutes(30);
            adapter.saveBreakMinutes(10);
            adapter.saveLongBreakMinutes(20);

            const settings = adapter.load();

            expect(settings.workMinutes).toBe(30);
            expect(settings.breakMinutes).toBe(10);
            expect(settings.longBreakMinutes).toBe(20);
        });
    });

    describe('saveWorkMinutes', () => {
        it('should persist work minutes and retrieve via load', () => {
            adapter.saveWorkMinutes(45);

            const settings = adapter.load();
            expect(settings.workMinutes).toBe(45);
        });
    });

    describe('saveBreakMinutes', () => {
        it('should persist break minutes and retrieve via load', () => {
            adapter.saveBreakMinutes(15);

            const settings = adapter.load();
            expect(settings.breakMinutes).toBe(15);
        });

        it('should allow zero for break minutes', () => {
            adapter.saveBreakMinutes(0);

            const settings = adapter.load();
            expect(settings.breakMinutes).toBe(0);
        });
    });

    describe('saveLongBreakMinutes', () => {
        it('should persist long break minutes and retrieve via load', () => {
            adapter.saveLongBreakMinutes(25);

            const settings = adapter.load();
            expect(settings.longBreakMinutes).toBe(25);
        });

        it('should allow zero for long break minutes', () => {
            adapter.saveLongBreakMinutes(0);

            const settings = adapter.load();
            expect(settings.longBreakMinutes).toBe(0);
        });
    });
});
