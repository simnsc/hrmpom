import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NumberInputComponent } from '../../shared/number-input/number-input.component';
import { SettingsPageStore } from './settings-page.store';
import { SettingsAdapter } from '../../features/settings/settings.adapter';

@Component({
    selector: 'app-settings',
    imports: [NumberInputComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [SettingsPageStore, SettingsAdapter],
    templateUrl: './settings-page.component.html',
})
export class SettingsPageComponent {
    protected readonly store = inject(SettingsPageStore);
}
