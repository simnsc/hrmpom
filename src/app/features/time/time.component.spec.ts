import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SettingsAdapter } from '../settings/settings.adapter';
import { TasksAdapter } from '../tasks/tasks.adapter';
import { TasksStore } from '../tasks/tasks.store';
import { TimeStore } from './time.store';
import { TimerPageStore } from '../../pages/timer-page/timer-page.store';
import { TimeComponent } from './time.component';
import { TimerPhaseLabelPipe } from '../../shared/pipes/timer-phase-label.pipe';

describe('TimeComponent', () => {
    let fixture: ComponentFixture<TimeComponent>;
    let timeStore: TimeStore;

    let nowMs = 0;
    let originalSetTimeout: typeof window.setTimeout;
    let originalClearTimeout: typeof window.clearTimeout;
    let originalDateNow: typeof Date.now;

    beforeEach(async () => {
        localStorage.clear();

        originalSetTimeout = window.setTimeout;
        originalClearTimeout = window.clearTimeout;
        originalDateNow = Date.now;

        window.setTimeout = (() => 0 as unknown as number) as unknown as typeof window.setTimeout;
        window.clearTimeout = (() => undefined) as unknown as typeof window.clearTimeout;
        Date.now = (() => nowMs) as unknown as typeof Date.now;

        nowMs = 0;

        await TestBed.configureTestingModule({
            imports: [TimeComponent],
            providers: [
                SettingsAdapter,
                TasksAdapter,
                TasksStore,
                TimeStore,
                TimerPhaseLabelPipe,
                TimerPageStore,
            ],
        }).compileComponents();

        const settingsAdapter = TestBed.inject(SettingsAdapter);
        settingsAdapter.saveWorkMinutes(1);
        settingsAdapter.saveBreakMinutes(1);
        settingsAdapter.saveLongBreakMinutes(7);

        timeStore = TestBed.inject(TimeStore);

        fixture = TestBed.createComponent(TimeComponent);
        fixture.detectChanges();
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

    it('should render cycle progress as 1 / 4 initially', () => {
        expect(fixture.nativeElement.textContent).toContain('Zyklus: 1 / 4');
    });

    it('should keep cycle progress at 1 / 4 after a finished work phase (during break)', () => {
        const timerStore = TestBed.inject(TimerPageStore);

        setNowMs(0);
        timerStore.start();

        setNowMs(60_000);
        timeStore.refresh();
        timerStore.continueToNextPhase();
        fixture.detectChanges();

        expect(fixture.nativeElement.textContent).toContain('Zyklus: 1 / 4');
    });

    it('should update cycle progress to 2 / 4 when the second work block starts', () => {
        const timerStore = TestBed.inject(TimerPageStore);

        setNowMs(0);
        timerStore.start();

        // 1st work finished -> break (after explicit continue)
        setNowMs(60_000);
        timeStore.refresh();
        timerStore.continueToNextPhase();
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Zyklus: 1 / 4');

        // 1st break finished -> 2nd work (after explicit continue)
        setNowMs(120_000);
        timeStore.refresh();
        timerStore.continueToNextPhase();
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Zyklus: 2 / 4');
    });

    it('should show overdue badge and allow continuing to next phase', () => {
        const timerStore = TestBed.inject(TimerPageStore);

        setNowMs(0);
        timerStore.start();

        setNowMs(60_000);
        timeStore.refresh(); // finished
        fixture.detectChanges();

        expect(fixture.nativeElement.textContent).toContain('Überfällig');
        expect(fixture.nativeElement.textContent).toContain('Timer ist abgelaufen');

        const buttons = Array.from(
            fixture.nativeElement.querySelectorAll('button'),
        ) as HTMLButtonElement[];
        const continueButton = buttons.find((b) => b.textContent?.trim() === 'Fortsetzen');
        expect(continueButton).toBeTruthy();

        continueButton?.click();
        fixture.detectChanges();

        expect(fixture.nativeElement.textContent).not.toContain('Überfällig');
    });
});
