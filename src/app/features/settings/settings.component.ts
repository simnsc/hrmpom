import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NumberInputComponent } from '../../shared/number-input/number-input.component';
import { SettingsStore } from './settings.store';
import { SettingsAdapter } from './settings.adapter';

@Component({
    selector: 'app-settings',
    imports: [NumberInputComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [SettingsStore, SettingsAdapter],
    templateUrl: './settings.component.html',
})
export class SettingsComponent {
    protected readonly store = inject(SettingsStore);
}
