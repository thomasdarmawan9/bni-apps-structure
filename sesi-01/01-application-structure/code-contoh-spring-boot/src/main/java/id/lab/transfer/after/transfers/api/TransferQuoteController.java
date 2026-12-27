package id.lab.transfer.after.transfers.api;

import com.fasterxml.jackson.databind.JsonNode;
import id.lab.transfer.after.transfers.application.QuoteTransfer;
import id.lab.transfer.after.transfers.domain.TransferQuote;
import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Profile("!before")
@RestController
public class TransferQuoteController {
    private final QuoteTransfer useCase;

    public TransferQuoteController(QuoteTransfer useCase) {
        this.useCase = useCase;
    }

    @PostMapping("/transfers/quote")
    public ResponseEntity<?> quote(@RequestBody(required = false) JsonNode body) {
        if (body == null || !body.path("accountId").isTextual() || body.path("accountId").asText().isBlank()
                || !body.path("amount").isIntegralNumber() || !body.path("amount").canConvertToLong()) {
            return ResponseEntity.badRequest().body(Map.of("error", "INVALID_REQUEST"));
        }
        var result = useCase.execute(body.path("accountId").asText(), body.path("amount").longValue());
        if (result instanceof TransferQuote.Success success) return ResponseEntity.ok(success.quote());
        var rejection = (TransferQuote.Rejection) result;
        return ResponseEntity.unprocessableEntity().body(Map.of("error", rejection.error().name()));
    }
}
