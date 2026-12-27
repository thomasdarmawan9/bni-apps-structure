package id.lab.transfer.before.controllers;

import com.fasterxml.jackson.databind.JsonNode;
import id.lab.transfer.before.repositories.AccountTable;
import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Profile("before")
@RestController
public class TransferController {
    private final AccountTable table = new AccountTable();

    @PostMapping("/transfers/quote")
    public ResponseEntity<?> quote(@RequestBody(required = false) JsonNode body) {
        if (body == null || !body.path("accountId").isTextual() || body.path("accountId").asText().isBlank()
                || !body.path("amount").isIntegralNumber() || !body.path("amount").canConvertToLong()) {
            return ResponseEntity.badRequest().body(Map.of("error", "INVALID_REQUEST"));
        }

        var accountId = body.path("accountId").asText();
        var amount = body.path("amount").longValue();
        if (amount <= 0) return ResponseEntity.unprocessableEntity().body(Map.of("error", "INVALID_AMOUNT"));

        long fee = 2_500;
        boolean affordable = table.rows().stream()
                .anyMatch(row -> row.accountNo().equals(accountId) && amount <= row.availableBalance() - fee);
        if (!affordable) {
            return ResponseEntity.unprocessableEntity().body(Map.of("error", "INSUFFICIENT_FUNDS"));
        }
        return ResponseEntity.ok(Map.of("amount", amount, "fee", fee, "total", amount + fee));
    }
}
