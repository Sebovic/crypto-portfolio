import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { form, FormField, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { User } from '../../entities/user';
import { AuthService } from '../../services/auth-service';

// Stránka s prihlasovacím formulárom.
@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  errorMessage = signal('');
  userModel = signal<User>(new User());

  // Signálny formulár a pravidlá pre meno a heslo.
  loginForm = form(this.userModel, (path) => {
    required(path.username, { message: 'Enter a username.' });
    required(path.password, { message: 'Enter a password.' });
    minLength(path.password, 6, { message: 'Password must have at least 6 characters.' });
  });

  // Po odoslaní overí údaje na serveri. Ak sedia, uloží prihlásenie a otvorí zoznam.
  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.loginForm().invalid()) {
      return;
    }
    this.authService.login(this.userModel()).subscribe({
      next: () => {
        this.authService.saveLogin(this.userModel().username);
        this.router.navigateByUrl('/coins');
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.errorMessage.set('Wrong username or password.');
        } else {
          this.errorMessage.set('Login failed. Is the REST server running?');
        }
      },
    });
  }
}
