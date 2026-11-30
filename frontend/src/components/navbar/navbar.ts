import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Menu v hornej časti stránky.
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {}
