package id.lab.alp.items.application;

import id.lab.alp.items.Item;
import java.util.List;
import java.util.Optional;

public interface ItemRepository {
    List<Item> list();
    Optional<Item> insert(String name, String nameKey);
}
