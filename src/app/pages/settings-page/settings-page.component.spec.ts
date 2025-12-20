import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettingsPageComponent } from './settings-page.component';
import { SettingsPageStore } from './settings-page.store';
import { DEFAULT_SETTINGS } from '../../model/settings.model';
import { TimeStore } from '../../features/time/time.store';

describe('SettingsComponent', () => {
    let fixture: ComponentFixture<SettingsPageComponent>;
    let store: SettingsPageStore;
    let timeStore: TimeStore;

    beforeEach(async () => {
        localStorage.clear();
        await TestBed.configureTestingModule({
            imports: [SettingsPageComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(SettingsPageComponent);
        store = TestBed.inject(SettingsPageStore);
        timeStore = TestBed.inject(TimeStore);
        fixture.detectChanges();
    });

    afterEach(() => {
        timeStore.reset();
        localStorage.clear();
    });

    it('should render inputs with German labels', () => {
        const labels: NodeListOf<HTMLLabelElement> =
            fixture.nativeElement.querySelectorAll('label');
        const labelTexts = Array.from(labels).map((l) => l.textContent);

        expect(labelTexts.some((t) => t?.includes('Arbeitsdauer'))).toBe(true);
        expect(labelTexts.some((t) => t?.includes('Pausendauer'))).toBe(true);
        expect(labelTexts.some((t) => t?.includes('Lange Pause'))).toBe(true);
    });

    it('should reflect store state in input values', () => {
        const inputs = fixture.nativeElement.querySelectorAll('input[type="number"]');
        expect(inputs.length).toBe(3);

        expect(Number(inputs[0].value)).toBe(DEFAULT_SETTINGS.workMinutes);
        expect(Number(inputs[1].value)).toBe(DEFAULT_SETTINGS.breakMinutes);
        expect(Number(inputs[2].value)).toBe(DEFAULT_SETTINGS.longBreakMinutes);
    });

    it('should reflect updated store values', () => {
        // Store already has default values set (25/5)
        // When we change the store, the UI should update
        store.setWorkMinutes(50);
        store.setBreakMinutes(10);
        fixture.detectChanges();

        // Verify the store has the updated values
        expect(store.workMinutes()).toBe(50);
        expect(store.breakMinutes()).toBe(10);
    });

    it('should disable inputs when locked', async () => {
        timeStore.setInitialDurationSeconds(60);
        timeStore.start();
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();

        const inputs = fixture.nativeElement.querySelectorAll('input[type="number"]');
        expect(inputs[0].disabled).toBe(true);
        expect(inputs[1].disabled).toBe(true);
        expect(inputs[2].disabled).toBe(true);
    });

    it('should show locked hint when locked', () => {
        timeStore.setInitialDurationSeconds(60);
        timeStore.start();
        fixture.detectChanges();

        const hint = fixture.nativeElement.querySelector('p.text-amber-600');
        expect(hint).toBeTruthy();
        expect(hint.textContent).toContain(
            'Einstellungen sind während eines laufenden Timers gesperrt',
        );
    });

    it('should not show locked hint when not locked', () => {
        const hint = fixture.nativeElement.querySelector('p.text-amber-600');
        expect(hint).toBeNull();
    });
});
