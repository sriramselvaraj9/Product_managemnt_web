package com.busybrains.init;

import com.busybrains.entity.User;
import com.busybrains.entity.Product;
import com.busybrains.entity.User.UserRole;
import com.busybrains.repository.UserRepository;
import com.busybrains.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.math.BigDecimal;

/**
 * DataInitializer - Populates database with sample data on startup
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, ProductRepository productRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Check if data already exists
        if (userRepository.count() > 0) {
            return; // Data already populated
        }

        // Create Admin User
        User adminUser = new User();
        adminUser.setUsername("admin");
        adminUser.setEmail("admin@example.com");
        adminUser.setPassword(passwordEncoder.encode("admin@123"));
        adminUser.setRole(UserRole.ADMIN);
        adminUser.setFirstName("Admin");
        adminUser.setLastName("User");
        adminUser.setCreatedAt(LocalDateTime.now());
        userRepository.save(adminUser);

        // Create Regular User
        User regularUser = new User();
        regularUser.setUsername("user");
        regularUser.setEmail("user@example.com");
        regularUser.setPassword(passwordEncoder.encode("user@123"));
        regularUser.setRole(UserRole.USER);
        regularUser.setFirstName("John");
        regularUser.setLastName("Doe");
        regularUser.setCreatedAt(LocalDateTime.now());
        userRepository.save(regularUser);

        // Create Sample Products
        createProduct("Laptop Pro", "High-performance laptop for professionals", 1299.99, 50, "Electronics");
        createProduct("Wireless Mouse", "Ergonomic wireless mouse with USB receiver", 29.99, 150, "Electronics");
        createProduct("USB-C Cable", "Fast charging USB-C cable (2 pack)", 14.99, 200, "Accessories");
        createProduct("Monitor 4K", "27 inch 4K UHD Monitor", 399.99, 30, "Electronics");
        createProduct("Mechanical Keyboard", "RGB Mechanical Gaming Keyboard", 149.99, 75, "Electronics");

        System.out.println("✅ Sample data initialized successfully!");
    }

    private void createProduct(String name, String description, double price, int stockQuantity, String category) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(BigDecimal.valueOf(price));
        product.setStockQuantity(stockQuantity);
        product.setCategory(category);
        product.setIsActive(true);
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        productRepository.save(product);
    }
}
