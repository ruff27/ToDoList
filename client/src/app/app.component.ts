import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo } from './todo';
import { ToastsComponent } from './toast.component';
import { ToastService } from './toast';
import { HttpErrorResponse } from '@angular/common/http';
import { ValidationProblem } from './http-problem';

type Filter = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, FormsModule, ToastsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App {
  readonly title = signal('To-Do App');
  todos = signal<Todo[]>([]);
  loading = signal(true);
  newTitle = '';
  editingId = signal<number | null>(null);
  draftTitle = signal('');
  filter = signal<Filter>('all');

  validationError = signal<string | null>(null);
  editValidationError = signal<string | null>(null);

  private todoService = inject(TodoService);
  private toast = inject(ToastService);

  private parseValidation(err: HttpErrorResponse): string | null {
    const body = err?.error as ValidationProblem;

    return body?.errors?.['Title']?.[0]
      ?? body?.title
      ?? body?.detail
      ?? null;
  }

  constructor() { this.load(); }

  filtered = computed(() => {
    const f = this.filter();
    const items = this.todos();
    if (f === 'active') return items.filter(t => !t.done);
    if (f === 'completed') return items.filter(t => t.done);
    return items;
  });

  remaining = computed(() => this.todos().filter(t => !t.done).length);

  load() {
    this.loading.set(true);
    this.todoService.getTodos().subscribe({
      next: (r) => { this.todos.set(r); this.loading.set(false); },
      error: () => { this.loading.set(false); this.toast.show('Failed to load todos', 'error'); }
    });
  }

  add() {
    const title = this.newTitle.trim();
    if (!title) {
      this.validationError.set('Title is required.');
      return;
    }

    this.todoService.addTodo(title).subscribe({
      next: (t) => {
        this.todos.update(list => [...list, t]);
        this.newTitle = '';
        this.validationError.set(null);
        this.toast.show('Task added', 'success');
      },
      error: (err: HttpErrorResponse) => {
        const msg = this.parseValidation(err);
        if (msg) this.validationError.set(msg);
        this.toast.show(msg || 'Failed to add task', 'error');
      }
    });
  }

  onTitleInput() {
    if (this.validationError()) {
      this.validationError.set(null);
    }
  }

  remove(id: number) {
    if (!confirm('Delete this task?')) return;
    const prev = this.todos();
    this.todos.set(prev.filter(x => x.id !== id));
    this.todoService.deleteTodo(id).subscribe({
      next: () => this.toast.show('Deleted', 'success'),
      error: () => { this.todos.set(prev); this.toast.show('Failed to delete', 'error'); }
    });
  }

  toggle = (t: Todo) => {
    const updated = { ...t, done: !t.done };
    const prev = this.todos();
    this.todos.set(prev.map(x => x.id === t.id ? updated : x));
    this.todoService.updateTodo(updated).subscribe({
      next: () => this.toast.show(updated.done ? 'Marked as done' : 'Marked as active', 'success'),
      error: () => { this.todos.set(prev); this.toast.show('Failed to update', 'error'); }
    });
  };

  startEdit(t: Todo) {
    this.editingId.set(t.id);
    this.draftTitle.set(t.title);
  }
  cancelEdit() {
    this.editValidationError.set(null);
    this.editingId.set(null);
  }
  saveEdit(t: Todo) {
    const title = this.draftTitle().trim();
    if (!title) {
      this.editValidationError.set('Title is required.');
      return;
    }

    const updated = { ...t, title };
    const prev = this.todos();
    this.todos.set(prev.map(x => x.id === t.id ? updated : x));

    this.todoService.updateTodo(updated).subscribe({
      next: () => {
        this.editValidationError.set(null);
        this.toast.show('Updated', 'success');
        this.editingId.set(null);
      },
      error: (err: HttpErrorResponse) => {
        // revert on failure
        this.todos.set(prev);
        const msg = this.parseValidation(err);
        if (msg) this.editValidationError.set(msg);
        this.toast.show(msg || 'Failed to update', 'error');
      }
    });
  }
}
