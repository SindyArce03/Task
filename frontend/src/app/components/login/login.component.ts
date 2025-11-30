import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="header-icon-container">
        <div class="user-circle">👤</div>
      </div>
      <h2>{{ isLogin ? 'Login' : 'Register' }}</h2>
      <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
        <div class="form-group">
          <label for="username">Username</label>
          <div class="input-wrapper">
            <span class="input-icon">👤</span>
            <input type="text" id="username" [(ngModel)]="username" name="username" required placeholder="Ingresa tu usuario" #usernameInput="ngModel">
          </div>
          <div *ngIf="usernameInput.invalid && (usernameInput.dirty || usernameInput.touched)" class="field-error">
            <small *ngIf="usernameInput.errors?.['required']">El usuario es requerido.</small>
          </div>
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <div class="input-wrapper">
            <span class="input-icon">🔒</span>
            <input type="password" id="password" [(ngModel)]="password" name="password" required minlength="6" placeholder="Ingresa tu contraseña" #passwordInput="ngModel">
          </div>
          <div *ngIf="passwordInput.invalid && (passwordInput.dirty || passwordInput.touched)" class="field-error">
            <small *ngIf="passwordInput.errors?.['required']">La contraseña es requerida.</small>
            <small *ngIf="passwordInput.errors?.['minlength']">Mínimo 6 caracteres.</small>
          </div>
        </div>
        <button type="submit" [disabled]="loginForm.invalid" [class.disabled]="loginForm.invalid">{{ isLogin ? 'Login' : 'Register' }}</button>
      </form>
      <p>
        {{ isLogin ? "Don't have an account?" : "Already have an account?" }}
        <a href="#" (click)="toggleMode($event)">{{ isLogin ? 'Register' : 'Login' }}</a>
      </p>
      <p *ngIf="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  `,
  styles: [`
    .login-container { max-width: 320px; margin: 50px auto; padding: 40px 30px; border: 1px solid #dadce0; border-radius: 8px; background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .header-icon-container { display: flex; justify-content: center; margin-bottom: 10px; }
    .user-circle { width: 60px; height: 60px; background-color: #e8f0fe; color: #1a73e8; border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 2rem; }
    h2 { text-align: center; color: #202124; margin-bottom: 30px; font-weight: 400; }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 8px; color: #3c4043; font-weight: 500; font-size: 0.9rem; }
    
    .input-wrapper { position: relative; display: flex; align-items: center; }
    .input-icon { position: absolute; left: 10px; color: #5f6368; font-size: 1.1rem; pointer-events: none; }
    input { width: 100%; padding: 10px 10px 10px 35px; box-sizing: border-box; border: 1px solid #dadce0; border-radius: 4px; font-size: 1rem; color: #202124; transition: border 0.2s; }
    input:focus { border-color: #1a73e8; outline: none; }
    input.ng-invalid.ng-touched { border-color: #d93025; }
    input::placeholder { color: #bdc1c6; }
    
    .field-error { color: #d93025; font-size: 0.8rem; margin-top: 5px; }
    
    button { width: 100%; padding: 12px; background-color: #1a73e8; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 10px; font-size: 1rem; transition: background 0.2s; }
    button:hover { background-color: #1557b0; box-shadow: 0 1px 2px rgba(0,0,0,0.2); }
    button.disabled { background-color: #dadce0; cursor: not-allowed; box-shadow: none; }
    
    p { text-align: center; margin-top: 20px; font-size: 0.9rem; color: #5f6368; }
    a { color: #1a73e8; text-decoration: none; cursor: pointer; font-weight: 500; }
    a:hover { text-decoration: underline; }
    .error { color: #d93025; text-align: center; margin-top: 10px; font-size: 0.9rem; }
    
    @media (max-width: 480px) {
      .login-container { width: 90%; margin: 20px auto; padding: 30px 20px; }
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  isLogin = true;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  toggleMode(event: Event) {
    event.preventDefault();
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
  }

  onSubmit() {
    // // Username: Alphanumeric only (no spaces, accents, symbols)
    // const usernameRegex = /^[a-zA-Z0-9]+$/;
    // // Password: No spaces, ?, : (min 6 chars)
    // const passwordRegex = /^[^ ?:]{6,}$/;

    // if (!usernameRegex.test(this.username)) {
    //   this.errorMessage = 'El usuario solo puede contener letras y números (sin espacios ni acentos).';
    //   return;
    // }

    // if (!passwordRegex.test(this.password)) {
    //   this.errorMessage = 'La contraseña no debe tener espacios, ? o : y mín. 6 caracteres.';
    //   return;
    // }
    const user = { username: this.username, password: this.password };
    if (this.isLogin) {
      this.authService.login(user).subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.errorMessage = err.error.message || 'Error en login';
        }
      });
    } else {
      this.authService.register(user).subscribe({
        next: () => {
          // Auto login after register
          this.authService.login(user).subscribe({
            next: (res) => {
              localStorage.setItem('token', res.token);
              this.router.navigate(['/dashboard']);
            }
          });
        },
        error: (err) => {
          this.errorMessage = err.error.message || 'Error en registro';
        }
      });
    }
  }
}
