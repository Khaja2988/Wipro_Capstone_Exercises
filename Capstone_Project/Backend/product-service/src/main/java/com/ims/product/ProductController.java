package com.ims.product;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@Tag(name = "Products & Categories", description = "Product catalog and category CRUD operations")
public class ProductController {
    private final ProductRepository productRepo;
    private final CategoryRepository categoryRepo;

    public ProductController(ProductRepository productRepo, CategoryRepository categoryRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
    }

    @GetMapping("/api/categories")
    public List<Category> getCategories() { return categoryRepo.findAll(); }

    @PostMapping("/api/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public Category createCategory(@Valid @RequestBody Category input) {
        input.setId(null);
        return categoryRepo.save(input);
    }

    @DeleteMapping("/api/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable Long id) { categoryRepo.deleteById(id); }

    @GetMapping("/api/products")
    public List<Product> getProducts(@RequestParam(required = false) String search) {
        return (search != null && !search.isBlank())
                ? productRepo.findByNameContainingIgnoreCase(search)
                : productRepo.findAll();
    }

    @GetMapping("/api/products/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found: " + id));
    }

    @PostMapping("/api/products")
    @ResponseStatus(HttpStatus.CREATED)
    public Product createProduct(@Valid @RequestBody Product input,
                                 @RequestParam(required = false) Long categoryId) {
        input.setId(null);
        if (categoryId != null) {
            input.setCategory(categoryRepo.findById(categoryId)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found: " + categoryId)));
        }
        return productRepo.save(input);
    }

    @PutMapping("/api/products/{id}")
    public Product updateProduct(@PathVariable Long id,
                                 @Valid @RequestBody Product input,
                                 @RequestParam(required = false) Long categoryId) {
        Product existing = getProduct(id);
        existing.setSku(input.getSku());
        existing.setName(input.getName());
        existing.setUnitPrice(input.getUnitPrice());
        existing.setMinThreshold(input.getMinThreshold());
        existing.setDescription(input.getDescription());
        if (categoryId != null) {
            existing.setCategory(categoryRepo.findById(categoryId).orElse(existing.getCategory()));
        }
        return productRepo.save(existing);
    }

    @DeleteMapping("/api/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProduct(@PathVariable Long id) {
        getProduct(id);
        productRepo.deleteById(id);
    }
}
