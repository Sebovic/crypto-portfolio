import { Routes } from '@angular/router';
import { AddCoin } from '../pages/add-coin/add-coin';
import { CoinsTable } from '../pages/coins-table/coins-table';

// Určuje, ktorá adresa zobrazí ktorú stránku.
export const routes: Routes = [
  { path: 'coins', component: CoinsTable },
  { path: 'add', component: AddCoin },
  { path: '', pathMatch: 'full', redirectTo: 'coins' },
  { path: '**', redirectTo: 'coins' },
];
