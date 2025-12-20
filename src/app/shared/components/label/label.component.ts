import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'app-label',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <label [for]="for()" class="block text-sm font-medium text-slate-700">
            {{ text() }}
            @if (hint()) {
                <span class="ml-1 text-xs font-normal text-slate-500">{{ hint() }}</span>
            }
        </label>
    `,
})
export class LabelComponent {
    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    for = input.required<string>();
    text = input.required<string>();
    hint = input<string>();
}
