import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
    selector: 'app-button',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <button
            [type]="type()"
            [disabled]="disabled()"
            [attr.aria-label]="ariaLabel()"
            class="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 disabled:cursor-not-allowed disabled:opacity-50"
            [class]="buttonClass()"
        >
            <ng-content />
        </button>
    `,
})
export class ButtonComponent {
    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    variant = input<ButtonVariant>('primary');
    type = input<ButtonType>('button');
    disabled = input<boolean>(false);
    ariaLabel = input<string | null>(null);

    // ===========================================================================================
    // ==== Class
    // ===========================================================================================

    protected readonly buttonClass = computed(() => {
        switch (this.variant()) {
            case 'primary':
                return 'bg-slate-900 text-white';
            default:
                return 'border border-slate-300 bg-white text-slate-900';
        }
    });
}
