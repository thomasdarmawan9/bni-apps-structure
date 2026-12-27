package id.lab.alp.items.api;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateItem(
        @NotBlank(message = "Name is required")
        @Size(max = 80, message = "Name must be at most 80 characters")
        String name) {
    @JsonCreator(mode = JsonCreator.Mode.DELEGATING)
    public static CreateItem fromJson(JsonNode body) {
        var name = body == null ? null : body.get("name");
        return new CreateItem(name != null && name.isTextual()
                ? name.asText().replaceAll("^[\\s\\p{Z}\\x{FEFF}]+|[\\s\\p{Z}\\x{FEFF}]+$", "")
                : null);
    }
}
