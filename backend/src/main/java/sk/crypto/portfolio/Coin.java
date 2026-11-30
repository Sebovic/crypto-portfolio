package sk.crypto.portfolio;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

// Kryptomena. Každý objekt je jeden riadok v databáze.
// Anotácie nad poľami kontrolujú, či server dostal správne údaje.
@Entity
public class Coin {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @NotBlank
    @Size(min = 2)
    private String name;

    @NotBlank
    @Size(min = 2, max = 6)
    private String symbol;

    @Positive
    private double quantity;

    @Positive
    private double price;

    @NotBlank
    private String walletId;

    public Coin() {
    }

    public Coin(String name, String symbol, double quantity, double price, String walletId) {
        this.name = name;
        this.symbol = symbol;
        this.quantity = quantity;
        this.price = price;
        this.walletId = walletId;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSymbol() {
        return symbol;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public double getQuantity() {
        return quantity;
    }

    public void setQuantity(double quantity) {
        this.quantity = quantity;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getWalletId() {
        return walletId;
    }

    public void setWalletId(String walletId) {
        this.walletId = walletId;
    }
}
