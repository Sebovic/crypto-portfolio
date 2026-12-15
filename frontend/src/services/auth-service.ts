import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../entities/user';

// Stará sa o prihlásenie. Meno prihláseného používateľa drží v signáli aj v localStorage.
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private serverUrl = 'http://localhost:8080/';

  // Pri štarte aplikácie sa meno načíta z localStorage, takže prihlásenie prežije obnovenie stránky.
  username = signal<string>(this.loadUsername());

  // Používateľ je prihlásený, keď meno nie je prázdne.
  isLoggedIn = computed(() => this.username() !== '');

  // Pošle meno a heslo na server. Server odpovie 200 (správne) alebo 401 (nesprávne).
  login(user: User): Observable<void> {
    return this.http.post<void>(this.serverUrl + 'login', user);
  }

  // Uloží prihláseného používateľa.
  saveLogin(username: string): void {
    localStorage.setItem('username', username);
    this.username.set(username);
  }

  // Odhlási používateľa.
  logout(): void {
    localStorage.removeItem('username');
    this.username.set('');
  }

  // Prečíta meno z localStorage. Ak tam nič nie je, vráti prázdny text.
  private loadUsername(): string {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername === null) {
      return '';
    }
    return savedUsername;
  }
}
