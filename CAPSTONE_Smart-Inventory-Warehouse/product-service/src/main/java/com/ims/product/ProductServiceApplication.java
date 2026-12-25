package com.ims.product;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class ProductServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProductServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedProducts(CategoryRepository catRepo, ProductRepository prodRepo) {
        return args -> {
            if (catRepo.count() == 0) {
                Category electronics = catRepo.save(new Category(null, "Electronics", "Sensors, scanners, and IT hardware"));
                Category packaging = catRepo.save(new Category(null, "Packaging", "Boxes, pallets, and tape"));
                Category safety = catRepo.save(new Category(null, "Safety Gear", "Helmets, gloves, and vests"));

                prodRepo.save(new Product(null, "PRD-1001", "Barcode Scanner Pro", electronics, 4500.0, 15, "Wireless handheld scanner"));
                prodRepo.save(new Product(null, "PRD-1002", "Thermal Label Printer", electronics, 12800.0, 10, "4x6 shipping label printer"));
                prodRepo.save(new Product(null, "PRD-1003", "Corrugated Box (Large)", packaging, 65.0, 100, "Heavy-duty carton box"));
                prodRepo.save(new Product(null, "PRD-1004", "Industrial Safety Helmet", safety, 420.0, 25, "ANSI-certified hard hat"));
                prodRepo.save(new Product(null, "PRD-1005", "Stretch Wrap Roll", packaging, 310.0, 40, "500m clear pallet wrap"));
            }
        };
    }
}
