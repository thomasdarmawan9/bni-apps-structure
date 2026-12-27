package id.lab.transfer.after.transfers.application;

import id.lab.transfer.after.accounts.api.AvailableBalance;
import id.lab.transfer.after.transfers.domain.TransferQuote;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Profile("!before")
@Service
public class QuoteTransfer {
    private final AvailableBalance accounts;

    public QuoteTransfer(AvailableBalance accounts) {
        this.accounts = accounts;
    }

    public TransferQuote.Result execute(String accountId, long amount) {
        return TransferQuote.calculate(amount, accounts.find(accountId).orElse(0));
    }
}
