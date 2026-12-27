package id.lab.alp;

import id.lab.alp.items.Item;
import id.lab.alp.items.application.DuplicateItemName;
import id.lab.alp.items.application.ItemRepository;
import id.lab.alp.items.application.ItemService;
import java.util.List;
import java.util.Optional;
import java.util.function.BiFunction;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ItemServiceTest {
    private ItemRepository repository(BiFunction<String, String, Optional<Item>> insert) {
        return new ItemRepository() {
            public List<Item> list() { return List.of(); }
            public Optional<Item> insert(String name, String key) { return insert.apply(name, key); }
        };
    }

    @Test
    void usesLowercaseNameKeyWhileKeepingDisplayName() {
        var service = new ItemService(repository((name, key) -> {
            assertEquals("kabel hdmi", key);
            return Optional.of(new Item(21, name));
        }));

        assertEquals(new Item(21, "Kabel HDMI"), service.create("Kabel HDMI"));
    }

    @Test
    void rejectsDuplicateReturnedByFakeRepository() {
        var service = new ItemService(repository((name, key) -> Optional.empty()));
        assertThrows(DuplicateItemName.class, () -> service.create("Kabel HDMI"));
    }
}
