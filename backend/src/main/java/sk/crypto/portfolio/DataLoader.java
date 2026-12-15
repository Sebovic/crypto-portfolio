package sk.crypto.portfolio;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

// Pri štarte vloží ukážkové údaje, ak je databáza prázdna.
@Component
public class DataLoader implements CommandLineRunner {

    private final WalletRepository walletRepository;
    private final CoinRepository coinRepository;
    private final UserRepository userRepository;

    public DataLoader(WalletRepository walletRepository, CoinRepository coinRepository,
            UserRepository userRepository) {
        this.walletRepository = walletRepository;
        this.coinRepository = coinRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        // Ukážkový používateľ na prihlásenie.
        if (userRepository.count() == 0) {
            userRepository.save(new User("admin", "admin123"));
        }

        if (walletRepository.count() > 0) {
            return;
        }

        Wallet ledger = walletRepository.save(new Wallet("Ledger Nano X", "Hardware"));
        Wallet binance = walletRepository.save(new Wallet("Binance", "Exchange"));
        Wallet metaMask = walletRepository.save(new Wallet("MetaMask", "Software"));

        coinRepository.save(new Coin("Bitcoin", "BTC", 0.15, 80000, ledger.getId()));
        coinRepository.save(new Coin("Ethereum", "ETH", 2, 2800, metaMask.getId()));
        coinRepository.save(new Coin("Solana", "SOL", 10, 150, binance.getId()));
    }
}
