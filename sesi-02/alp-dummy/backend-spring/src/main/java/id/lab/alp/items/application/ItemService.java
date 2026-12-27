package id.lab.alp.items.application;

import id.lab.alp.items.Item;
import java.util.List;
import java.util.Locale;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Profile("!before")
@Service
public class ItemService {
    private final ItemRepository repository;

    public ItemService(ItemRepository repository) {
        this.repository = repository;
    }

    public List<Item> list() {
        return repository.list();
    }

    public Item create(String name) {
        return repository.insert(name, name.toLowerCase(Locale.ROOT)).orElseThrow(DuplicateItemName::new);
    }
}
