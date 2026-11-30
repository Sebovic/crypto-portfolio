// Kryptomena tak, ako ju posiela server.
export class Coin {
  // Z údajov zo servera vytvorí objekt triedy Coin.
  public static clone(coin: Coin): Coin {
    return new Coin(coin.name, coin.symbol, coin.quantity, coin.price, coin.walletId, coin.id);
  }

  constructor(
    public name: string = '',
    public symbol: string = '',
    public quantity: number = 0,
    public price: number = 0,
    public walletId: string = '',
    public id?: string,
  ) {}
}
