import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';

// Menu v hornej časti stránky. Podľa prihlásenia ukazuje iné odkazy.
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  authService = inject(AuthService);
  router = inject(Router);

  // Odhlási používateľa a otvorí prihlásenie.
  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
