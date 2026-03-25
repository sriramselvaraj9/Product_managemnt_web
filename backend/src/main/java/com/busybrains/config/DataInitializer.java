package com.busybrains.config;

import com.busybrains.entity.User;
import com.busybrains.entity.Product;
import com.busybrains.repository.UserRepository;
import com.busybrains.repository.ProductRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.math.BigDecimal;

/**
 * Initialize H2 database with sample data on application startup
 */
@Component
@Slf4j
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        log.info("Initializing database with sample data...");

        // Check if users already exist
        if (userRepository.count() == 0) {
            // Create Admin User
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@busybrains.com");
            admin.setPassword(passwordEncoder.encode("admin@123"));
            admin.setRole(User.UserRole.ADMIN);
            admin.setCreatedAt(LocalDateTime.now());
            userRepository.save(admin);
            log.info("✓ Admin user created: admin / admin@123");

            // Create Regular User
            User user = new User();
            user.setUsername("user");
            user.setEmail("user@busybrains.com");
            user.setPassword(passwordEncoder.encode("user@123"));
            user.setRole(User.UserRole.USER);
            user.setCreatedAt(LocalDateTime.now());
            userRepository.save(user);
            log.info("✓ Regular user created: user / user@123");
        }

        // Check if products already exist
        if (productRepository.count() == 0) {
            // Product 1
            Product p1 = new Product();
            p1.setName("Laptop Pro");
            p1.setDescription("High-performance laptop for professionals");
            p1.setPrice(new BigDecimal("1299.99"));
            p1.setStockQuantity(50);
            p1.setCategory("Electronics");
            p1.setIsActive(true);
            p1.setCreatedAt(LocalDateTime.now());
            productRepository.save(p1);

            // Product 2
            Product p2 = new Product();
            p2.setName("Wireless Mouse");
            p2.setDescription("Ergonomic wireless mouse with USB receiver");
            p2.setPrice(new BigDecimal("29.99"));
            p2.setStockQuantity(150);
            p2.setCategory("Electronics");
            p2.setIsActive(true);
            p2.setCreatedAt(LocalDateTime.now());
            productRepository.save(p2);

            // Product 3
            Product p3 = new Product();
            p3.setName("USB-C Cable");
            p3.setDescription("Fast charging USB-C cable (2 pack)");
            p3.setPrice(new BigDecimal("14.99"));
            p3.setStockQuantity(200);
            p3.setCategory("Accessories");
            p3.setIsActive(true);
            p3.setCreatedAt(LocalDateTime.now());
            productRepository.save(p3);

            // Product 4
            Product p4 = new Product();
            p4.setName("Monitor 4K");
            p4.setDescription("27 inch 4K UHD Monitor");
            p4.setPrice(new BigDecimal("399.99"));
            p4.setStockQuantity(30);
            p4.setCategory("Electronics");
            p4.setIsActive(true);
            p4.setCreatedAt(LocalDateTime.now());
            productRepository.save(p4);

            // Product 5
            Product p5 = new Product();
            p5.setName("Mechanical Keyboard");
            p5.setDescription("RGB Mechanical Gaming Keyboard");
            p5.setPrice(new BigDecimal("149.99"));
            p5.setStockQuantity(75);
            p5.setCategory("Electronics");
            p5.setIsActive(true);
            p5.setCreatedAt(LocalDateTime.now());
            productRepository.save(p5);

            log.info("✓ 5 sample products created");
        }

        log.info("Database initialization completed!");
    }
}
