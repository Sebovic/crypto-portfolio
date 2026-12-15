import { Routes } from '@angular/router';
import { authGuard } from '../guards/auth-guard';
import { AddCoin } from '../pages/add-coin/add-coin';
import { CoinsTable } from '../pages/coins-table/coins-table';
import { Login } from '../pages/login/login';

// Určuje, ktorá adresa zobrazí ktorú stránku.
// canActivate: [authGuard] znamená, že stránku uvidí len prihlásený používateľ.
export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'coins', component: CoinsTable, canActivate: [authGuard] },
  { path: 'add', component: AddCoin, canActivate: [authGuard] },
  { path: '', pathMatch: 'full', redirectTo: 'coins' },
  { path: '**', redirectTo: 'coins' },
];
