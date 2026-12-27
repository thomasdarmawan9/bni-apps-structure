package id.lab.alp.before;

import id.lab.alp.items.Item;
import id.lab.alp.items.api.CreateItem;
import id.lab.alp.items.api.ItemErrors;
import id.lab.alp.items.application.DuplicateItemName;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import org.springframework.context.annotation.Profile;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.web.bind.annotation.*;

@Profile("before")
@RestController
@RequestMapping("/api/items")
public class BaselineItemController {
    private final JdbcClient jdbc;

    public BaselineItemController(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    @GetMapping
    public List<Item> list() {
        return jdbc.sql("SELECT id, name FROM items ORDER BY id")
                .query((row, index) -> new Item(row.getLong("id"), row.getString("name")))
                .list();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> create(@Valid @RequestBody(required = false) CreateItem request) {
        if (request == null) return ItemErrors.missingName();

        // Baseline: controller menerapkan aturan nama unik dan menulis SQL secara langsung.
        var name = request.name();
        var key = new GeneratedKeyHolder();
        try {
            jdbc.sql("INSERT INTO items (name, name_key) VALUES (?, ?)")
                    .params(name, name.toLowerCase(Locale.ROOT)).update(key, "ID");
            return ResponseEntity.status(201).body(new Item(Objects.requireNonNull(key.getKey()).longValue(), name));
        } catch (DuplicateKeyException error) {
            throw new DuplicateItemName();
        }
    }
}
