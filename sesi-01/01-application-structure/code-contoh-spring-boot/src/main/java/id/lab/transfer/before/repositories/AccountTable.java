package id.lab.transfer.before.repositories;

import java.util.List;

public class AccountTable {
    public record AccountRow(String accountNo, long availableBalance) {}

    public List<AccountRow> rows() {
        return List.of(new AccountRow("A-100", 250_000));
    }
}
