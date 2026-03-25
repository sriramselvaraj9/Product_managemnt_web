-- Product Management Database Schema Initialization

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    oauth_provider VARCHAR(50),
    oauth_id VARCHAR(255),
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    category VARCHAR(100),
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT,
    INDEX idx_category (category),
    INDEX idx_name (name),
    INDEX idx_is_active (is_active)
);

-- Insert Predefined Users (Passwords are encoded in application)
-- admin / admin@123 with ROLE_ADMIN
INSERT INTO users (username, password, email, role, first_name, last_name, is_active) 
VALUES (
    'admin',
    '$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy02qKm', -- BCrypt encoded: admin@123
    'admin@busybrains.com',
    'ADMIN',
    'Admin',
    'User',
    TRUE
) ON DUPLICATE KEY UPDATE id=id;

-- user / user@123 with ROLE_USER
INSERT INTO users (username, password, email, role, first_name, last_name, is_active)
VALUES (
    'user',
    '$2a$10$N9qo8uLOickgx2ZMRZoMye/ZY3CcpTJaF5J3HgC6/N/Y5qjLcRhCG', -- BCrypt encoded: user@123
    'user@busybrains.com',
    'USER',
    'Regular',
    'User',
    TRUE
) ON DUPLICATE KEY UPDATE id=id;

-- Insert Sample Products
INSERT INTO products (name, description, price, stock_quantity, category, is_active)
VALUES 
('Laptop Pro', 'High-performance laptop for professionals', 1299.99, 50, 'Electronics', TRUE),
('Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 29.99, 150, 'Electronics', TRUE),
('USB-C Cable', 'Fast charging USB-C cable (2 pack)', 14.99, 200, 'Accessories', TRUE),
('Monitor 4K', '27 inch 4K UHD Monitor', 399.99, 30, 'Electronics', TRUE),
('Mechanical Keyboard', 'RGB Mechanical Gaming Keyboard', 149.99, 75, 'Electronics', TRUE);
