import { Component, inject, OnInit, signal } from '@angular/core';
import { form, FormField, maxLength, min, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Coin } from '../../entities/coin';
import { Wallet } from '../../entities/wallet';
import { PortfolioService } from '../../services/portfolio-service';

// Stránka s formulárom na pridanie kryptomeny.
@Component({
  selector: 'app-add-coin',
  imports: [FormField],
  templateUrl: './add-coin.html',
  styleUrl: './add-coin.scss',
})
export class AddCoin implements OnInit {
  portfolioService = inject(PortfolioService);
  router = inject(Router);
  wallets = signal<Wallet[]>([]);
  errorMessage = signal('');
  coinModel = signal<Coin>(new Coin());

  // Signálny formulár a pravidlá, ktoré kontrolujú vstup.
  coinForm = form(this.coinModel, (path) => {
    required(path.name, { message: 'Enter a name.' });
    minLength(path.name, 2, { message: 'Name must have at least 2 characters.' });
    required(path.symbol, { message: 'Enter a symbol.' });
    minLength(path.symbol, 2, { message: 'Symbol must have at least 2 characters.' });
    maxLength(path.symbol, 6, { message: 'Symbol can have at most 6 characters.' });
    required(path.quantity, { message: 'Enter a quantity.' });
    min(path.quantity, 0.00000001, { message: 'Quantity must be greater than 0.' });
    required(path.price, { message: 'Enter a price.' });
    min(path.price, 0.00000001, { message: 'Price must be greater than 0.' });
    required(path.walletId, { message: 'Select a wallet.' });
  });

  // Peňaženky treba do výberového zoznamu.
  ngOnInit(): void {
    this.portfolioService.getWallets().subscribe({
      next: (wallets) => this.wallets.set(wallets),
      error: () => this.errorMessage.set('Failed to load wallets. Is the REST server running?'),
    });
  }

  // Po odoslaní uloží kryptomenu a vráti sa na zoznam.
  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.coinForm().invalid()) {
      return;
    }
    this.portfolioService.addCoin(this.coinModel()).subscribe({
      next: () => this.router.navigateByUrl('/coins'),
      error: () => this.errorMessage.set('Failed to save the coin. Is the REST server running?'),
    });
  }
}
