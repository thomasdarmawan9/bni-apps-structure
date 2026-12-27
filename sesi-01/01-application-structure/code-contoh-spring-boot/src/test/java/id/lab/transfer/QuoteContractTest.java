package id.lab.transfer;

import id.lab.transfer.after.transfers.application.QuoteTransfer;
import id.lab.transfer.after.transfers.domain.TransferQuote;
import java.util.OptionalLong;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

abstract class QuoteHttpContract {
    @Autowired MockMvc mvc;

    @Test
    void quotesTransfer() throws Exception {
        mvc.perform(post("/transfers/quote").contentType(MediaType.APPLICATION_JSON)
                .content("{\"accountId\":\"A-100\",\"amount\":50000}"))
            .andExpect(status().isOk())
            .andExpect(content().json("{\"amount\":50000,\"fee\":2500,\"total\":52500}"));
    }

    @Test
    void distinguishesRequestFormatAndDomainRules() throws Exception {
        mvc.perform(post("/transfers/quote").contentType(MediaType.APPLICATION_JSON)
                .content("{\"accountId\":\"A-100\",\"amount\":\"50000\"}"))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.error").value("INVALID_REQUEST"));
        mvc.perform(post("/transfers/quote").contentType(MediaType.APPLICATION_JSON)
                .content("{\"accountId\":\"A-100\",\"amount\":0}"))
            .andExpect(status().isUnprocessableEntity()).andExpect(jsonPath("$.error").value("INVALID_AMOUNT"));
        mvc.perform(post("/transfers/quote").contentType(MediaType.APPLICATION_JSON)
                .content("{\"accountId\":\"A-100\",\"amount\":250000}"))
            .andExpect(status().isUnprocessableEntity()).andExpect(jsonPath("$.error").value("INSUFFICIENT_FUNDS"));
    }
}

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("before")
class QuoteBeforeTest extends QuoteHttpContract {}

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("after")
class QuoteAfterTest extends QuoteHttpContract {}

class QuoteUseCaseTest {
    @Test
    void usesInjectedBalanceWithoutSpringOrDatabase() {
        var useCase = new QuoteTransfer(id -> OptionalLong.of(52_500));
        assertEquals(new TransferQuote.Success(new TransferQuote(50_000, 2_500, 52_500)),
                useCase.execute("fixture", 50_000));
    }
}
