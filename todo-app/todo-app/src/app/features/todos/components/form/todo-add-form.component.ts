import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AutofocusDirective } from '../../../../shared/directives/autofocus.directive';

@Component({
  selector: 'app-todo-add-form',
  imports: [ReactiveFormsModule, AutofocusDirective],
  templateUrl: './todo-add-form.component.html',
  styleUrl: './todo-add-form.component.css'
})
export class TodoAddFormComponent {
  @Output() create = new EventEmitter<{ title: string; priority: 'low'|'medium'|'high' }>();

  submitting = false;
  private fb = inject(FormBuilder);
  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    priority: ['medium' as const]
  });

  submit(){
    if(this.form.invalid) return;
    const { title, priority } = this.form.value;
    this.submitting = true;
    this.create.emit({ title: title!.trim(), priority: (priority ?? 'medium') as any });
    this.form.reset({ title: '', priority: 'medium' });
    this.submitting = false;
  }
}
