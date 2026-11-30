import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Coin } from '../../entities/coin';
import { Wallet } from '../../entities/wallet';
import { PortfolioService } from '../../services/portfolio-service';

// Stránka so zoznamom kryptomien a celkovou hodnotou.
@Component({
  selector: 'app-coins-table',
  imports: [CurrencyPipe],
  templateUrl: './coins-table.html',
  styleUrl: './coins-table.scss',
})
export class CoinsTable implements OnInit {
  portfolioService = inject(PortfolioService);
  coins = signal<Coin[]>([]);
  wallets = signal<Wallet[]>([]);
  errorMessage = signal('');

  // Celková hodnota sa prepočíta sama, keď sa zmení zoznam kryptomien.
  totalValue = computed(() => {
    let total: number = 0;
    for (const coin of this.coins()) {
      total = total + coin.quantity * coin.price;
    }
    return total;
  });

  // Po otvorení stránky načíta údaje zo servera.
  ngOnInit(): void {
    this.portfolioService.getCoins().subscribe({
      next: (coins) => this.coins.set(coins),
      error: () => this.errorMessage.set('Failed to load data. Is the REST server running?'),
    });
    this.portfolioService.getWallets().subscribe({
      next: (wallets) => this.wallets.set(wallets),
      error: () => this.errorMessage.set('Failed to load data. Is the REST server running?'),
    });
  }

  // Podľa id peňaženky nájde jej názov.
  getWalletName(walletId: string): string {
    for (const wallet of this.wallets()) {
      if (wallet.id === walletId) {
        return wallet.name;
      }
    }
    return 'Unknown wallet';
  }
}
