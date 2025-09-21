import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);
  private id = 1;

  show(message: string, type: ToastType = 'info', ms = 2000) {
    const t: Toast = { id: this.id++, message, type };
    this.toasts.update(list => [...list, t]);
    setTimeout(() => this.dismiss(t.id), ms);
  }
  dismiss(id: number) {
    this.toasts.update(list => list.filter(x => x.id !== id));
  }
}
