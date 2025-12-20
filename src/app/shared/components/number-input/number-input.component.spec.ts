import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { NumberInputComponent } from './number-input.component';

@Component({
    imports: [NumberInputComponent],
    template: `
        <app-number-input
            [id]="inputId"
            [label]="label"
            [value]="value"
            [min]="min"
            [max]="max"
            [disabled]="disabled"
            (valueChange)="onValueChange($event)"
            (blurChange)="onBlur()"
        />
    `,
})
class TestHostComponent {
    inputId = 'work-minutes';
    label = 'Arbeitsdauer (Minuten)';
    value = 25;
    min = 0;
    max = 999;
    disabled = false;
    lastValue?: number;
    blurCalled = false;

    onValueChange(value: number): void {
        this.lastValue = value;
    }

    onBlur(): void {
        this.blurCalled = true;
    }
}

describe('NumberInputComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let host: TestHostComponent;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHostComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        host = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should render the label text', () => {
        const label = fixture.nativeElement.querySelector('label');
        expect(label.textContent).toContain('Arbeitsdauer (Minuten)');
    });

    it('should forward id to input and for attribute', () => {
        const input = fixture.nativeElement.querySelector('input');
        const label = fixture.nativeElement.querySelector('label');
        expect(input.id).toBe('work-minutes');
        expect(label.getAttribute('for')).toBe('work-minutes');
    });

    it('should apply min and max attributes', () => {
        const input = fixture.nativeElement.querySelector('input');
        expect(input.min).toBe('0');
        expect(input.max).toBe('999');
    });

    it('should disable input when disabled is true', async () => {
        host.disabled = true;
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();

        const input = fixture.nativeElement.querySelector('input');
        expect(input.disabled).toBe(true);
    });

    it('should emit value changes', () => {
        const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
        input.value = '30';
        input.dispatchEvent(new Event('input'));
        fixture.detectChanges();

        expect(host.lastValue).toBe(30);
    });

    it('should emit blur event', () => {
        const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
        input.dispatchEvent(new Event('blur'));
        fixture.detectChanges();

        expect(host.blurCalled).toBe(true);
    });
});
