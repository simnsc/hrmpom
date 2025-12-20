import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-checkbox',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <input
            type="checkbox"
            [checked]="checked()"
            [disabled]="disabled()"
            [attr.aria-label]="ariaLabel()"
            [class]="inputClass()"
            (change)="onChange($event)"
        />
    `,
})
export class CheckboxComponent {
    checked = input<boolean>(false);
    disabled = input<boolean>(false);
    ariaLabel = input<string | null>(null);

    /** Additional Tailwind/utility classes applied to the underlying `<input>` element. */
    class = input<string>('');

    checkedChange = output<boolean>();

    protected readonly inputClass = computed(() => {
        const base =
            'h-4 w-4 rounded border-slate-300 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 disabled:cursor-not-allowed disabled:opacity-50';

        const extra = this.class().trim();
        if (extra.length === 0) {
            return base;
        }

        return `${base} ${extra}`;
    });

    protected onChange(event: Event): void {
        const inputElement = event.target as HTMLInputElement | null;
        this.checkedChange.emit(inputElement?.checked ?? false);
    }
}
