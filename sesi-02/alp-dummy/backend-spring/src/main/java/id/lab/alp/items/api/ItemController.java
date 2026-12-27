package id.lab.alp.items.api;

import id.lab.alp.items.Item;
import id.lab.alp.items.application.ItemService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.context.annotation.Profile;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Profile("!before")
@RestController
@RequestMapping("/api/items")
public class ItemController {
    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<Item> list() {
        return service.list();
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> create(@Valid @RequestBody(required = false) CreateItem request) {
        if (request == null) return ItemErrors.missingName();
        return ResponseEntity.status(201).body(service.create(request.name()));
    }
}
