import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LabelComponent } from '../label/label.component';

@Component({
    selector: 'app-number-input',
    imports: [FormsModule, LabelComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="space-y-1">
            <app-label [for]="id()" [text]="label()" />
            <input
                type="number"
                [id]="id()"
                [ngModel]="value()"
                (ngModelChange)="valueChange.emit($event)"
                (blur)="blurChange.emit()"
                [min]="min()"
                [max]="max()"
                [disabled]="disabled()"
                class="block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
            />
        </div>
    `,
})
export class NumberInputComponent {
    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    id = input.required<string>();
    label = input.required<string>();
    value = input.required<number>();
    min = input<number>(0);
    max = input<number>(999);
    disabled = input<boolean>(false);

    // ===========================================================================================
    // ==== Outputs
    // ===========================================================================================

    valueChange = output<number>();
    blurChange = output<void>();
}
