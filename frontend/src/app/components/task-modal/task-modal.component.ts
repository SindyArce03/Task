import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-overlay" (click)="close()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <input type="text" [(ngModel)]="task.title" placeholder="Agregar título" class="title-input" autofocus [class.invalid]="isSubmitted && !task.title">
          <button class="close-btn" (click)="close()">×</button>
        </div>
        <div *ngIf="isSubmitted && !task.title" class="error-msg">El título es requerido</div>
        
        <div class="modal-body">
          <div class="form-row">
            <i class="icon">⏰</i>
            <input type="date" [(ngModel)]="task.dueDate">
            <input type="time" [(ngModel)]="task.dueTime" *ngIf="!task.isAllDay">
            <label>
              <input type="checkbox" [(ngModel)]="task.isAllDay"> Todo el día
            </label>
          </div>

          <div class="form-row">
            <i class="icon">🔁</i>
            <select [(ngModel)]="task.repeatOption" name="repeatOption">
              <option [ngValue]="null">No se repite</option>
              <option value="daily">Diariamente</option>
              <option value="weekly">Semanalmente</option>
              <option value="monthly">Mensualmente</option>
              <option value="yearly">Anualmente</option>
            </select>
          </div>

          <div class="form-row">
            <i class="icon">≡</i>
            <textarea [(ngModel)]="task.description" placeholder="Agregar descripción"></textarea>
          </div>

          <div class="form-row">
            <i class="icon">📋</i>
            <select [(ngModel)]="task.ListId">
              <option [ngValue]="null">Mis tareas</option>
              <option *ngFor="let list of lists" [value]="list.id">{{ list.name }}</option>
            </select>
          </div>
        </div>

        <div class="modal-footer">
          <button class="save-btn" (click)="save()">Guardar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 1000; }
    .modal-content { background: #ffffff; color: #3c4043; width: 500px; border-radius: 8px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
    .modal-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
    .title-input { background: transparent; border: none; border-bottom: 2px solid #1a73e8; color: #202124; font-size: 1.5rem; width: 100%; outline: none; padding: 5px 0; }
    .title-input.invalid { border-bottom-color: #d93025; }
    .error-msg { color: #d93025; font-size: 0.8rem; margin-top: -15px; margin-bottom: 15px; }
    .close-btn { background: none; border: none; color: #5f6368; font-size: 1.5rem; cursor: pointer; }
    .modal-body { display: flex; flex-direction: column; gap: 15px; }
    .form-row { display: flex; align-items: center; gap: 10px; }
    .icon { width: 24px; text-align: center; color: #1a73e8; }
    input, select, textarea { background: #f1f3f4; border: 1px solid #dadce0; color: #202124; padding: 8px; border-radius: 4px; }
    textarea { width: 100%; resize: vertical; min-height: 80px; }
    .modal-footer { display: flex; justify-content: flex-end; margin-top: 20px; }
    .save-btn { background: #1a73e8; color: white; border: none; padding: 8px 20px; border-radius: 18px; cursor: pointer; font-weight: bold; }
    .save-btn:hover { background: #1557b0; }
    
    @media (max-width: 768px) {
      .modal-content { width: 95%; margin: 10px; padding: 15px; }
      .title-input { font-size: 1.2rem; }
      .form-row { flex-wrap: wrap; }
      .modal-footer { margin-top: 15px; }
    }
  `]
})
export class TaskModalComponent {
  @Input() task: any = { title: '', isAllDay: false };
  @Input() lists: any[] = [];
  @Output() closeEvent = new EventEmitter<void>();
  @Output() saveEvent = new EventEmitter<any>();

  isSubmitted = false;

  close() {
    this.closeEvent.emit();
  }

  save() {
    this.isSubmitted = true;
    if (!this.task.title || !this.task.title.trim()) {
      return;
    }
    this.saveEvent.emit(this.task);
  }
}
