package id.lab.transfer.after.accounts.api;

import java.util.OptionalLong;

@FunctionalInterface
public interface AvailableBalance {
    OptionalLong find(String accountId);
}
