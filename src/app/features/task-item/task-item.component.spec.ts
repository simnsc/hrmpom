import { TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { Task } from '../../model/task.model';

describe('TaskItemComponent', () => {
    it('should render a drag handle for inactive tasks', () => {
        TestBed.configureTestingModule({
            imports: [TaskItemComponent],
        });

        const fixture = TestBed.createComponent(TaskItemComponent);
        fixture.componentRef.setInput('task', new Task('1', 'A', 0, false));
        fixture.componentRef.setInput('isActive', false);
        fixture.detectChanges();

        const handle = fixture.nativeElement.querySelector(
            'button[aria-label="Aufgabe verschieben"]',
        );
        expect(handle).toBeTruthy();
    });

    it('should not render a drag handle for the active task', () => {
        TestBed.configureTestingModule({
            imports: [TaskItemComponent],
        });

        const fixture = TestBed.createComponent(TaskItemComponent);
        fixture.componentRef.setInput('task', new Task('1', 'A', 0, false));
        fixture.componentRef.setInput('isActive', true);
        fixture.detectChanges();

        const handle = fixture.nativeElement.querySelector(
            'button[aria-label="Aufgabe verschieben"]',
        );
        expect(handle).toBeFalsy();
    });
});
