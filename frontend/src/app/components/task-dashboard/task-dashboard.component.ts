import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task';
import { AuthService } from '../../services/auth';
import { ListService } from '../../services/list.service';
import { TaskModalComponent } from '../task-modal/task-modal.component';

@Component({
  selector: 'app-task-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskModalComponent],
  template: `
    <div class="app-container">
      <!-- Mobile Overlay -->
      <div class="sidebar-overlay" *ngIf="isSidebarOpen" (click)="toggleSidebar()"></div>

      <!-- Sidebar -->
      <aside class="sidebar" [class.open]="isSidebarOpen">
        <div class="logo">
          <span class="checkmark-icon">✔</span>Tareas
          <button class="close-sidebar-btn" (click)="toggleSidebar()">×</button>
        </div>
        <button class="create-btn" (click)="openModal()">
          <span class="plus-icon">+</span> Crear
        </button>
        
        <nav>
          <a [class.active]="!selectedListId" (click)="selectList(null)">
            <span class="nav-icon">📋</span> Todas las tareas
          </a>
          <a *ngFor="let list of lists" [class.active]="selectedListId === list.id" (click)="selectList(list.id)">
            <span class="nav-icon">📝</span> {{ list.name }}
            <span class="delete-list" (click)="deleteList(list.id, $event)">×</span>
          </a>
        </nav>

        <div class="add-list">
          <input type="text" [(ngModel)]="newListTitle" placeholder="+ Crear lista" (keyup.enter)="addList()">
        </div>
        
        <div class="user-info">
          <button (click)="logout()">Cerrar Sesión</button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <header>
          <button class="menu-btn" (click)="toggleSidebar()">☰</button>
          <h1>{{ getSelectedListName() }}</h1>
        </header>

        <div class="tasks-container">
          <div *ngIf="tasks.length === 0" class="empty-state">
            <div class="empty-img">🎉</div>
            <p>No hay tareas aquí</p>
          </div>
          
          <ul class="task-list">
            <li *ngFor="let task of filteredTasks()" class="task-item">
              <input type="checkbox" [checked]="task.completed" (change)="toggleTask(task)" class="checkbox">
              <div class="task-details" (click)="openModal(task)">
                <span [class.completed]="task.completed" class="task-title">{{ task.title }}</span>
                <span class="task-meta" *ngIf="task.description || task.dueDate">
                  {{ task.dueDate | date:'mediumDate' }} <span *ngIf="task.description">- 📝</span>
                </span>
              </div>
              <button class="delete-btn" (click)="deleteTask(task.id)">🗑️</button>
            </li>
          </ul>
        </div>
      </main>

      <!-- Modal -->
      <app-task-modal 
        *ngIf="showModal" 
        [task]="currentTask" 
        [lists]="lists"
        (closeEvent)="closeModal()" 
        (saveEvent)="saveTask($event)">
      </app-task-modal>
    </div>
  `,
  styles: [`
    .app-container { display: flex; height: 100vh; background-color: #ffffff; color: #3c4043; font-family: 'Roboto', sans-serif; position: relative; overflow: hidden; }
    
    /* Sidebar */
    .sidebar { width: 260px; background-color: #f8f9fa; padding: 20px; display: flex; flex-direction: column; border-right: none; transition: transform 0.3s ease; z-index: 100; }
    .logo { font-size: 1.5rem; font-weight: bold; margin-bottom: 30px; color: #3c4043; display: flex; align-items: center; gap: 6px; }
    .checkmark-icon { background: #1a73e8; color: white; width: 28px; height: 28px; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 1rem; }
    .close-sidebar-btn { display: none; background: none; border: none; font-size: 2rem; cursor: pointer; color: #5f6368; margin-left: auto; }
    
    .create-btn { background-color: #ffffff; color: #1a73e8; border: 1px solid #dadce0; padding: 10px 24px; border-radius: 24px; cursor: pointer; font-weight: bold; margin-bottom: 20px; width: fit-content; box-shadow: 0 1px 2px rgba(0,0,0,0.1); display: flex; align-items: center; gap: 8px; font-size: 0.9rem; transition: background 0.2s, box-shadow 0.2s; }
    .create-btn:hover { background-color: #f1f3f4; box-shadow: 0 2px 4px rgba(0,0,0,0.15); }
    .plus-icon { font-size: 1.2rem; }
    
    nav a { display: flex; align-items: center; gap: 10px; padding: 10px 20px; cursor: pointer; border-radius: 0 24px 24px 0; margin-left: -20px; color: #3c4043; text-decoration: none; font-weight: 500; }
    nav a:hover { background-color: #f1f3f4; }
    nav a.active { background-color: #e8f0fe; color: #1a73e8; }
    .nav-icon { font-size: 1.1rem; }
    .delete-list { margin-left: auto; opacity: 0; color: #5f6368; font-size: 1.2rem; }
    nav a:hover .delete-list { opacity: 1; }

    .add-list { margin-top: 10px; padding-left: 10px; }
    .add-list input { background: transparent; border: none; color: #5f6368; padding: 10px; width: 100%; outline: none; font-size: 0.9rem; }
    .add-list input:focus { color: #3c4043; }
    
    .user-info { margin-top: auto; }
    .user-info button { background: none; border: 1px solid #dadce0; color: #5f6368; padding: 8px 16px; border-radius: 4px; cursor: pointer; width: 100%; }
    .user-info button:hover { background-color: #f1f3f4; }

    /* Main Content */
    .main-content { flex: 1; padding: 20px 50px; overflow-y: auto; background-color: #ffffff; display: flex; flex-direction: column; }
    header { display: flex; align-items: center; gap: 15px; margin-bottom: 30px; }
    header h1 { font-size: 1.8rem; color: #202124; font-weight: 400; margin: 0; }
    .menu-btn { display: none; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #5f6368; padding: 0; }
    
    .tasks-container { max-width: 800px; width: 100%; }
    .empty-state { text-align: center; margin-top: 50px; color: #5f6368; }
    .empty-img { font-size: 4rem; margin-bottom: 20px; }

    .task-item { display: flex; align-items: center; padding: 12px 0; border-bottom: 1px solid #f1f3f4; transition: background 0.1s; }
    .task-item:hover { background-color: #fafafa; padding-left: 10px; padding-right: 10px; border-radius: 4px; margin-left: -10px; margin-right: -10px; }
    .checkbox { margin-right: 15px; transform: scale(1.2); cursor: pointer; accent-color: #1a73e8; }
    .task-details { flex: 1; cursor: pointer; display: flex; flex-direction: column; }
    .task-title { font-size: 1rem; color: #3c4043; }
    .task-meta { font-size: 0.8rem; color: #5f6368; margin-top: 4px; display: flex; align-items: center; gap: 5px; }
    .completed { text-decoration: line-through; color: #5f6368; }
    .delete-btn { background: none; border: none; cursor: pointer; opacity: 0; transition: opacity 0.2s; font-size: 1.1rem; }
    .task-item:hover .delete-btn { opacity: 1; }

    /* Responsive Design */
    @media (max-width: 768px) {
      .sidebar { position: fixed; top: 0; left: 0; height: 100%; transform: translateX(-100%); box-shadow: 2px 0 5px rgba(0,0,0,0.2); }
      .sidebar.open { transform: translateX(0); }
      .sidebar-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 90; }
      .close-sidebar-btn { display: block; }
      .menu-btn { display: block; }
      .main-content { padding: 20px; }
      .task-item:hover { margin-left: 0; margin-right: 0; padding-left: 0; padding-right: 0; }
    }
  `]
})
export class TaskDashboardComponent implements OnInit {
  tasks: any[] = [];
  lists: any[] = [];
  selectedListId: number | null = null;
  newListTitle = '';

  showModal = false;
  currentTask: any = {};

  isSidebarOpen = false;

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private listService: ListService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadData();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadData() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.cdr.detectChanges();
    });
    this.listService.getLists().subscribe(lists => {
      this.lists = lists;
      this.cdr.detectChanges();
    });
  }

  selectList(id: number | null) {
    this.selectedListId = id;
    if (window.innerWidth < 768) {
      this.isSidebarOpen = false; // Close sidebar on selection on mobile
    }
  }

  getSelectedListName() {
    if (!this.selectedListId) return 'Todas las tareas';
    const list = this.lists.find(l => l.id === this.selectedListId);
    return list ? list.name : 'Lista';
  }

  filteredTasks() {
    if (!this.selectedListId) return this.tasks;
    return this.tasks.filter(t => t.ListId === this.selectedListId);
  }

  addList() {
    if (!this.newListTitle.trim()) return;
    this.listService.createList({ name: this.newListTitle }).subscribe(list => {
      this.lists.push(list);
      this.newListTitle = '';
      this.cdr.detectChanges();
    });
  }

  deleteList(id: number, event: Event) {
    event.stopPropagation();
    if (confirm('¿Eliminar lista y sus tareas?')) {
      this.listService.deleteList(id).subscribe(() => {
        this.lists = this.lists.filter(l => l.id !== id);
        if (this.selectedListId === id) {
          this.selectList(null);
        }
        this.cdr.detectChanges();
      });
    }
  }

  openModal(task?: any) {
    this.currentTask = task ? { ...task } : { title: '', isAllDay: false, ListId: this.selectedListId };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.cdr.detectChanges();
  }

  saveTask(task: any) {
    // Optimistic close: Close modal immediately to feel responsive
    this.closeModal();

    if (task.id) {
      this.taskService.updateTask(task.id, task).subscribe({
        next: (updated) => {
          const index = this.tasks.findIndex(t => t.id === updated.id);
          if (index !== -1) {
            this.tasks[index] = updated;
            this.tasks = [...this.tasks]; // Trigger change detection
            this.cdr.detectChanges();
          }
        },
        error: (err) => {
          console.error('Error updating task', err);
          alert('Error al guardar la tarea');
        }
      });
    } else {
      this.taskService.createTask(task).subscribe({
        next: (created) => {
          this.tasks = [...this.tasks, created]; // Trigger change detection
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error creating task', err);
          alert('Error al crear la tarea');
        }
      });
    }
  }

  toggleTask(task: any) {
    // Optimistic update: Update UI immediately
    task.completed = !task.completed;
    this.cdr.detectChanges();

    this.taskService.updateTask(task.id, { completed: task.completed }).subscribe({
      next: (updated) => {
        // Sync with server response
        const index = this.tasks.findIndex(t => t.id === updated.id);
        if (index !== -1) {
          this.tasks[index] = updated;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        // Revert on error
        console.error('Error toggling task', err);
        task.completed = !task.completed;
        this.cdr.detectChanges();
      }
    });
  }

  deleteTask(id: number) {
    // Optimistic delete
    const previousTasks = [...this.tasks];
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.cdr.detectChanges();

    this.taskService.deleteTask(id).subscribe({
      error: (err) => {
        console.error('Error deleting task', err);
        this.tasks = previousTasks; // Revert
        this.cdr.detectChanges();
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
