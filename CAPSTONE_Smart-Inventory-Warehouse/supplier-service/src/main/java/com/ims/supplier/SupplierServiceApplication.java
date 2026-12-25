package com.ims.supplier;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

interface SupplierRepository extends JpaRepository<Supplier, Long> {}

@SpringBootApplication
@EnableDiscoveryClient
@RestController
@RequestMapping("/api/suppliers")
@Tag(name = "Suppliers", description = "Supplier directory CRUD operations")
public class SupplierServiceApplication {

    private final SupplierRepository repo;

    public SupplierServiceApplication(SupplierRepository repo) {
        this.repo = repo;
    }

    public static void main(String[] args) {
        SpringApplication.run(SupplierServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedSuppliers(SupplierRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Supplier(null, "Apex Tech Distributors", "Ramesh Kumar", "orders@apextech.in", "+91-9848011223", "Hyderabad, TG"));
                repository.save(new Supplier(null, "PackRight Logistics", "Ananya Rao", "supply@packright.in", "+91-9886022334", "Bengaluru, KA"));
                repository.save(new Supplier(null, "SafeGuard Industrial", "Vikram Singh", "sales@safeguard.in", "+91-9840033445", "Chennai, TN"));
            }
        };
    }

    @GetMapping
    public List<Supplier> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public Supplier getById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Supplier not found: " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Supplier create(@Valid @RequestBody Supplier input) {
        input.setId(null);
        return repo.save(input);
    }

    @PutMapping("/{id}")
    public Supplier update(@PathVariable Long id, @Valid @RequestBody Supplier input) {
        Supplier existing = getById(id);
        existing.setName(input.getName());
        existing.setContactPerson(input.getContactPerson());
        existing.setEmail(input.getEmail());
        existing.setPhone(input.getPhone());
        existing.setAddress(input.getAddress());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id);
        repo.deleteById(id);
    }
}
