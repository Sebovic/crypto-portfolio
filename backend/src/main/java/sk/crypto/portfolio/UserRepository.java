package sk.crypto.portfolio;

import org.springframework.data.jpa.repository.JpaRepository;

// Práca s používateľmi v databáze.
public interface UserRepository extends JpaRepository<User, String> {

    // Spring podľa názvu metódy sám vytvorí dotaz. Ak používateľ neexistuje, vráti null.
    User findByUsername(String username);
}
