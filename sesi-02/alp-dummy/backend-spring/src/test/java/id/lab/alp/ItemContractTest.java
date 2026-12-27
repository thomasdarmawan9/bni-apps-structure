package id.lab.alp;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

abstract class ItemHttpContract {
    @Autowired MockMvc mvc;
    @Autowired JdbcClient jdbc;

    @BeforeEach
    void emptyDatabase() {
        jdbc.sql("DELETE FROM items").update();
    }

    @Test
    void listAndCreate() throws Exception {
        mvc.perform(get("/api/items"))
            .andExpect(status().isOk()).andExpect(content().json("[]"));

        mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"  Kabel HDMI  \"}"))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").isNumber()).andExpect(jsonPath("$.name").value("Kabel HDMI"));

        mvc.perform(get("/api/items"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").value("Kabel HDMI"));
    }

    @Test
    void rejectsBlankWrongTypeAndOverlongName() throws Exception {
        for (var invalid : new String[]{"{\"name\":\"   \"}", "{\"name\":32}", "{}", "null"}) {
            mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON).content(invalid))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(jsonPath("$.message").value("Name is required"));
        }
        mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\"" + "x".repeat(81) + "\"}"))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
            .andExpect(jsonPath("$.message").value("Name must be at most 80 characters"));
        mvc.perform(get("/api/items")).andExpect(status().isOk()).andExpect(content().json("[]"));
    }

    @Test
    void reportsDuplicateNameAsConflict() throws Exception {
        mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Kabel HDMI\"}"))
            .andExpect(status().isCreated());
        mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"kabel hdmi\"}"))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.code").value("DUPLICATE_ITEM"))
            .andExpect(jsonPath("$.message").value("An item with that name already exists"));
        mvc.perform(get("/api/items")).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void reportsMalformedJsonAndWrongMediaType() throws Exception {
        mvc.perform(post("/api/items").contentType(MediaType.APPLICATION_JSON).content("{\"name\":"))
            .andExpect(status().isBadRequest()).andExpect(jsonPath("$.code").value("INVALID_JSON"));
        mvc.perform(post("/api/items").contentType(MediaType.TEXT_PLAIN).content("Kabel HDMI"))
            .andExpect(status().isUnsupportedMediaType())
            .andExpect(jsonPath("$.code").value("UNSUPPORTED_MEDIA_TYPE"));
    }
}

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:alp_before;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@ActiveProfiles("before")
class ItemBeforeTest extends ItemHttpContract {}

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:alp_after;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@ActiveProfiles("after")
class ItemAfterTest extends ItemHttpContract {}
