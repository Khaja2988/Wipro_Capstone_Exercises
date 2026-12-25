package com.ims.warehouse;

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

interface WarehouseRepository extends JpaRepository<Warehouse, Long> {}

@SpringBootApplication
@EnableDiscoveryClient
@RestController
@RequestMapping("/api/warehouses")
@Tag(name = "Warehouses", description = "Warehouse locations and capacity CRUD operations")
public class WarehouseServiceApplication {

    private final WarehouseRepository repo;

    public WarehouseServiceApplication(WarehouseRepository repo) {
        this.repo = repo;
    }

    public static void main(String[] args) {
        SpringApplication.run(WarehouseServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedWarehouses(WarehouseRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Warehouse(null, "WH-HYD-01", "Hyderabad Central Hub", "Hyderabad, TG", 10000, "Suresh Reddy"));
                repository.save(new Warehouse(null, "WH-BLR-02", "Bengaluru South Depot", "Bengaluru, KA", 8500, "Meera Nair"));
                repository.save(new Warehouse(null, "WH-CHN-03", "Chennai Port Warehouse", "Chennai, TN", 12000, "Karthik Iyer"));
            }
        };
    }

    @GetMapping
    public List<Warehouse> getAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public Warehouse getById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Warehouse not found: " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Warehouse create(@Valid @RequestBody Warehouse input) {
        input.setId(null);
        return repo.save(input);
    }

    @PutMapping("/{id}")
    public Warehouse update(@PathVariable Long id, @Valid @RequestBody Warehouse input) {
        Warehouse existing = getById(id);
        existing.setCode(input.getCode());
        existing.setName(input.getName());
        existing.setLocation(input.getLocation());
        existing.setCapacity(input.getCapacity());
        existing.setManagerName(input.getManagerName());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        getById(id);
        repo.deleteById(id);
    }
}
