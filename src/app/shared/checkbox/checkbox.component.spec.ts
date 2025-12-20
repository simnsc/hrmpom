import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckboxComponent } from './checkbox.component';

@Component({
    imports: [CheckboxComponent],
    template: `
        <app-checkbox
            [checked]="checked"
            [disabled]="disabled"
            [ariaLabel]="ariaLabel"
            [class]="class"
            (checkedChange)="onCheckedChange($event)"
        />
    `,
})
class TestHostComponent {
    checked = false;
    disabled = false;
    ariaLabel: string | null = null;
    class = '';
    lastEmittedChecked: boolean | null = null;

    onCheckedChange(value: boolean): void {
        this.lastEmittedChecked = value;
    }
}

describe('CheckboxComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let host: TestHostComponent;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [TestHostComponent],
        });

        fixture = TestBed.createComponent(TestHostComponent);
        host = fixture.componentInstance;
    });

    function getInput(): HTMLInputElement {
        return fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
    }

    it('should reflect checked and disabled state on the native input', () => {
        host.checked = true;
        host.disabled = true;
        fixture.detectChanges();

        const input = getInput();
        expect(input.checked).toBe(true);
        expect(input.disabled).toBe(true);
    });

    it('should emit checkedChange with the new checked state', () => {
        host.checked = false;
        fixture.detectChanges();

        const input = getInput();
        input.checked = true;
        input.dispatchEvent(new Event('change'));

        expect(host.lastEmittedChecked).toBe(true);
    });

    it('should set aria-label when provided', () => {
        host.ariaLabel = 'Toggle';
        fixture.detectChanges();

        const input = getInput();
        expect(input.getAttribute('aria-label')).toBe('Toggle');
    });
});
