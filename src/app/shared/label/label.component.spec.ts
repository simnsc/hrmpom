import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { LabelComponent } from './label.component';

@Component({
    imports: [LabelComponent],
    template: `<app-label [for]="forId()" [text]="text()" [hint]="hint()" />`,
})
class TestHostComponent {
    forId = signal('test-input');
    text = signal('Test Label');
    hint = signal<string | undefined>(undefined);
}

describe('LabelComponent', () => {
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
        expect(label.textContent).toContain('Test Label');
    });

    it('should set the for attribute correctly', () => {
        const label = fixture.nativeElement.querySelector('label');
        expect(label.getAttribute('for')).toBe('test-input');
    });

    it('should render hint when provided', () => {
        host.hint.set('(optional)');
        fixture.detectChanges();

        const hint = fixture.nativeElement.querySelector('span');
        expect(hint.textContent).toContain('(optional)');
    });

    it('should not render hint when not provided', () => {
        const hint = fixture.nativeElement.querySelector('span');
        expect(hint).toBeNull();
    });
});
