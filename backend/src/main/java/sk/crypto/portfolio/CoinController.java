package sk.crypto.portfolio;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Adresa /coins. CrossOrigin povolí volania z Angular aplikácie.
@RestController
@RequestMapping("/coins")
@CrossOrigin(origins = "http://localhost:4200")
public class CoinController {

    private final CoinRepository coinRepository;
    private final WalletRepository walletRepository;

    public CoinController(CoinRepository coinRepository, WalletRepository walletRepository) {
        this.coinRepository = coinRepository;
        this.walletRepository = walletRepository;
    }

    // GET /coins vráti všetky kryptomeny.
    @GetMapping
    public List<Coin> getCoins() {
        return coinRepository.findAll();
    }

    // POST /coins uloží novú kryptomenu. Ak peňaženka neexistuje, vráti chybu 400.
    @PostMapping
    public ResponseEntity<Coin> addCoin(@Valid @RequestBody Coin coin) {
        if (!walletRepository.existsById(coin.getWalletId())) {
            return ResponseEntity.badRequest().build();
        }
        coin.setId(null);
        Coin savedCoin = coinRepository.save(coin);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCoin);
    }
}
