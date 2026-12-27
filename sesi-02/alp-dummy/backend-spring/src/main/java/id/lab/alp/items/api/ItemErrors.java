package id.lab.alp.items.api;

import id.lab.alp.items.application.DuplicateItemName;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class ItemErrors {
    public record ApiError(String code, String message) {}

    public static ResponseEntity<ApiError> missingName() {
        return ResponseEntity.badRequest().body(new ApiError("VALIDATION_ERROR", "Name is required"));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> invalid(MethodArgumentNotValidException error) {
        var field = error.getBindingResult().getFieldError("name");
        var message = field == null ? "Name is required" : field.getDefaultMessage();
        return ResponseEntity.badRequest().body(new ApiError("VALIDATION_ERROR", message));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> unreadable() {
        return ResponseEntity.badRequest().body(new ApiError("INVALID_JSON", "Malformed JSON body"));
    }

    @ExceptionHandler(DuplicateItemName.class)
    public ResponseEntity<ApiError> duplicate() {
        return ResponseEntity.status(409).body(new ApiError("DUPLICATE_ITEM", "An item with that name already exists"));
    }

    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<ApiError> unsupportedMediaType() {
        return ResponseEntity.status(415).body(new ApiError("UNSUPPORTED_MEDIA_TYPE", "Request must be JSON"));
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiError> notFound() {
        return ResponseEntity.status(404).body(new ApiError("NOT_FOUND", "Route not found"));
    }
}
