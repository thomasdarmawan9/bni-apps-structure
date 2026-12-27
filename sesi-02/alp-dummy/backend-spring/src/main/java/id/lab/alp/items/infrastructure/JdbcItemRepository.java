package id.lab.alp.items.infrastructure;

import id.lab.alp.items.Item;
import id.lab.alp.items.application.ItemRepository;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.springframework.context.annotation.Profile;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

@Profile("!before")
@Repository
public class JdbcItemRepository implements ItemRepository {
    private final JdbcClient jdbc;

    public JdbcItemRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    public List<Item> list() {
        return jdbc.sql("SELECT id, name FROM items ORDER BY id")
                .query((row, index) -> new Item(row.getLong("id"), row.getString("name")))
                .list();
    }

    public Optional<Item> insert(String name, String nameKey) {
        var key = new GeneratedKeyHolder();
        try {
            jdbc.sql("INSERT INTO items (name, name_key) VALUES (?, ?)")
                    .params(name, nameKey).update(key, "ID");
            return Optional.of(new Item(Objects.requireNonNull(key.getKey()).longValue(), name));
        } catch (DuplicateKeyException error) {
            return Optional.empty();
        }
    }
}
