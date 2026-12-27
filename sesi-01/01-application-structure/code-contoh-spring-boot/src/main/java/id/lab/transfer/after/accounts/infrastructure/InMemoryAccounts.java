package id.lab.transfer.after.accounts.infrastructure;

import id.lab.transfer.after.accounts.api.AvailableBalance;
import java.util.Map;
import java.util.OptionalLong;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Profile("!before")
@Repository
public class InMemoryAccounts implements AvailableBalance {
    private final Map<String, Long> balances = Map.of("A-100", 250_000L);

    @Override
    public OptionalLong find(String accountId) {
        var balance = balances.get(accountId);
        return balance == null ? OptionalLong.empty() : OptionalLong.of(balance);
    }
}
