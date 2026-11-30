// Peňaženka, v ktorej sú uložené kryptomeny.
export class Wallet {
  // Z údajov zo servera vytvorí objekt triedy Wallet.
  public static clone(wallet: Wallet): Wallet {
    return new Wallet(wallet.name, wallet.type, wallet.id);
  }

  constructor(
    public name: string,
    public type: string,
    public id?: string,
  ) {}
}
