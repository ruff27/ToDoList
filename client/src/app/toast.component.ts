import { Component, inject } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { ToastService } from './toast';

@Component({
  selector: 'app-toasts',
  standalone: true,
  imports: [CommonModule, NgFor],
  template: `
    <div class="toast-container" aria-live="polite" aria-atomic="true">
      <div *ngFor="let t of toastSvc.toasts()" class="toast" [class.ok]="t.type==='success'" [class.err]="t.type==='error'">
        {{ t.message }}
      </div>
    </div>
  `,
  styles: [`
    .toast-container{position:fixed;top:16px;right:16px;display:flex;flex-direction:column;gap:8px;z-index:9999}
    .toast{background:#1f2937;color:#fff;padding:.6rem .9rem;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.2);opacity:.96}
    .toast.ok{background:#16a34a}
    .toast.err{background:#dc2626}
  `]
})
export class ToastsComponent {
  toastSvc = inject(ToastService);
}
