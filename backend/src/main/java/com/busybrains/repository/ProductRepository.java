package com.busybrains.repository;

import com.busybrains.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Product Repository - Database operations for Product entity
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByIsActiveTrue();

    @Query("SELECT p FROM Product p WHERE p.isActive = true AND p.category = ?1")
    List<Product> findByCategory(String category);

    List<Product> findByNameContainingIgnoreCase(String name);
}
