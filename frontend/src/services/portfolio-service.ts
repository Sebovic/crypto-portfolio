import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Coin } from '../entities/coin';
import { Wallet } from '../entities/wallet';

// Všetka komunikácia so serverom je na jednom mieste.
@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private http = inject(HttpClient);
  private serverUrl = 'http://localhost:8080/';

  // Načíta zoznam kryptomien.
  getCoins(): Observable<Coin[]> {
    return this.http
      .get<Coin[]>(this.serverUrl + 'coins')
      .pipe(map((jsonCoins) => jsonCoins.map((jsonCoin) => Coin.clone(jsonCoin))));
  }

  // Načíta zoznam peňaženiek.
  getWallets(): Observable<Wallet[]> {
    return this.http
      .get<Wallet[]>(this.serverUrl + 'wallets')
      .pipe(map((jsonWallets) => jsonWallets.map((jsonWallet) => Wallet.clone(jsonWallet))));
  }

  // Uloží novú kryptomenu na server.
  addCoin(coin: Coin): Observable<Coin> {
    return this.http.post<Coin>(this.serverUrl + 'coins', coin);
  }
}
