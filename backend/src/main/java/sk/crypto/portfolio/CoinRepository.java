package sk.crypto.portfolio;

import org.springframework.data.jpa.repository.JpaRepository;

// Práca s kryptomenami v databáze. Metódy ako findAll a save dodá Spring.
public interface CoinRepository extends JpaRepository<Coin, String> {
}
