package sk.crypto.portfolio;

import org.springframework.data.jpa.repository.JpaRepository;

// Práca s peňaženkami v databáze.
public interface WalletRepository extends JpaRepository<Wallet, String> {
}
