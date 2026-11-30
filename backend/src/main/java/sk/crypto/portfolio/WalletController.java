package sk.crypto.portfolio;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Adresa /wallets.
@RestController
@RequestMapping("/wallets")
@CrossOrigin(origins = "http://localhost:4200")
public class WalletController {

    private final WalletRepository walletRepository;

    public WalletController(WalletRepository walletRepository) {
        this.walletRepository = walletRepository;
    }

    // GET /wallets vráti všetky peňaženky.
    @GetMapping
    public List<Wallet> getWallets() {
        return walletRepository.findAll();
    }
}
