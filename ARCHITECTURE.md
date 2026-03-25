# System Architecture & Design Documentation

## 📐 Architecture Overview

### High-Level Architecture

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│                    FRONTEND LAYER (React.js)                      │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  Pages          │  Login, Register, Dashboard, Profile       │ │
│  │  Components     │  ProtectedRoute, ProductCard               │ │
│  │  Store (Zustand)│  Auth Store, Product Store                 │ │
│  │  Styles         │  Modern CSS with responsive design         │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
                              ↕ (HTTP/REST)
                        (JWT Bearer Token)
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│                  API GATEWAY & SECURITY LAYER                     │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │  CORS Configuration  │  Allowed Origins Setup                │ │
│  │  JWT Filter          │  Token Validation & Extraction        │ │
│  │  Exception Handler   │  Global error response                │ │
│  │  Request Logging     │  API call tracking                    │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
                              ↕
┌───────────────────────────────────────────────────────────────────┐
│                    BACKEND LAYER (Spring Boot)                    │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ PRESENTATION LAYER (Controllers)                            │ │
│  │  ├─ AuthController (POST /login, /register)                 │ │
│  │  ├─ ProductController (CRUD /products)                      │ │
│  │  └─ UserProfileController (GET/PUT /profile)                │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                              ↓                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ BUSINESS LOGIC LAYER (Services)                             │ │
│  │  ├─ UserService (Authentication, Profile)                   │ │
│  │  └─ ProductService (CRUD operations)                        │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                              ↓                                   │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ DATA ACCESS LAYER (Repositories)                            │ │
│  │  ├─ UserRepository (JPA)                                     │ │
│  │  └─ ProductRepository (JPA)                                 │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
                              ↕
┌───────────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER (MySQL)                         │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │ Table: users        │ id, username, password, role, ...     │ │
│  │ Table: products     │ id, name, price, stock, ...           │ │
│  │ Indexes             │ Optimized queries                      │ │
│  └─────────────────────────────────────────────────────────────┘ │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication & Authorization Flow

### JWT Authentication Flow

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       │ 1. POST /auth/login
       │    { username, password }
       ↓
┌─────────────────────────────┐
│ AuthController.login()      │
│ - Validate credentials      │
│ - Generate JWT token        │
└──────────┬──────────────────┘
           │
           │ 2. Return JWT Token
           ↓
       ┌─────────────────┐
       │  localStorage   │
       │  .setItem       │
       │  ('token')      │
       └────────┬────────┘
                │
                │ 3. Store token in header
                │    Authorization: Bearer <token>
                ↓
        ┌───────────────────┐
        │ JwtAuthenticationFilter
        │ - Extract token   │
        │ - Validate sig.   │
        │ - Check expiry    │
        └────────┬──────────┘
                 │
                 │ 4. Token valid?
                 ├─ YES → Continue to resource
                 └─ NO  → Return 401 Unauthorized
```

### Role-Based Access Control (RBAC)

```
User Types:
├─ ADMIN
│  ├─ View Products
│  ├─ Create Product
│  ├─ Update Product
│  └─ Delete Product
│
└─ USER
   ├─ View Products
   └─ ✗ Cannot manage products

Enforcement:
┌────────────────────────────┐
│ @PreAuthorize              │
│ ("hasRole('ADMIN')")       │
│                            │
│ Checks user.role == ADMIN? │
│ ├─ YES → Execute method    │
│ └─ NO  → Return 403        │
└────────────────────────────┘
```

---

## 📊 Database Design

### Entity Relationship Diagram

```
┌──────────────────────┐
│      USERS           │
├──────────────────────┤
│ ID (PK)          ●───┼───┐  (1:N relationship)
│ USERNAME (UNQ)       │   │
│ PASSWORD (BCrypt)    │   │
│ EMAIL (UNQ)          │   │
│ ROLE (ENUM)          │   │
│ FIRST_NAME           │   │
│ LAST_NAME            │   │
│ IS_ACTIVE            │   │
│ CREATED_AT           │   │
│ UPDATED_AT           │   │
│ OAUTH_PROVIDER       │   │
│ OAUTH_ID             │   │
└──────────────────────┘   │
                           │
                           │
┌──────────────────────┐   │
│     PRODUCTS         │   │ created_by
├──────────────────────┤   │
│ ID (PK)          ●───────┘
│ NAME                 │
│ DESCRIPTION          │
│ PRICE                │
│ STOCK_QUANTITY       │
│ CATEGORY             │
│ IMAGE_URL            │
│ IS_ACTIVE            │
│ CREATED_AT           │
│ UPDATED_AT           │
│ CREATED_BY (FK)  ●───┘
│ UPDATED_BY (FK)
└──────────────────────┘
```

### Schema: Users Table

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,          -- BCrypt hashed
    email VARCHAR(100) NOT NULL UNIQUE,
    role ENUM('ADMIN', 'USER') DEFAULT 'USER',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    oauth_provider VARCHAR(50),              -- 'google', 'github'
    oauth_id VARCHAR(255),
    
    KEY idx_username (username),
    KEY idx_email (email)
);
```

### Schema: Products Table

```sql
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    category VARCHAR(100),
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT,
    
    FOREIGN KEY (created_by) REFERENCES users(id),
    FOREIGN KEY (updated_by) REFERENCES users(id),
    KEY idx_category (category),
    KEY idx_name (name),
    KEY idx_is_active (is_active)
);
```

---

## 🔄 API Design Patterns

### RESTful API Conventions

```
CREATE (POST):
POST /api/products
├─ Request: { name, price, description, category }
├─ Response: 201 Created + Product object
└─ Auth: ROLE_ADMIN

READ (GET):
GET /api/products              → List all
GET /api/products/{id}         → Get one
GET /api/products/search?kw=x  → Search

UPDATE (PUT):
PUT /api/products/{id}
├─ Request: { name, price, ... }
├─ Response: 200 OK + Updated product
└─ Auth: ROLE_ADMIN

DELETE (DELETE):
DELETE /api/products/{id}
├─ Response: 200 OK (soft delete)
└─ Auth: ROLE_ADMIN
```

### Error Response Format

```json
{
  "error": "string",
  "message": "detailed message",
  "status": 400,
  "timestamp": "2024-01-01T10:00:00Z"
}
```

---

## 🏗️ Code Organization

### Backend Structure

```
src/main/java/com/busybrains/
├── entity/
│   ├── User.java              → JPA entity representing user
│   └── Product.java           → JPA entity representing product
│
├── dto/
│   ├── LoginRequest.java      → Input DTO for login
│   ├── AuthResponse.java      → Output DTO for auth
│   ├── UserProfileDTO.java    → User profile DTO
│   ├── ProductDTO.java        → Product DTO
│   └── RegisterRequest.java   → Input DTO for registration
│
├── repository/
│   ├── UserRepository.java    → JPA repository for users
│   └── ProductRepository.java → JPA repository for products
│
├── service/
│   ├── UserService.java       → User business logic
│   └── ProductService.java    → Product business logic
│
├── controller/
│   ├── AuthController.java    → Authentication endpoints
│   ├── ProductController.java → Product endpoints
│   └── UserProfileController.java → Profile endpoints
│
├── security/
│   ├── JwtTokenProvider.java  → JWT token operations
│   └── JwtAuthenticationFilter.java → JWT filter
│
├── config/
│   ├── SecurityConfig.java    → Spring Security config
│   └── CorsConfig.java        → CORS configuration
│
└── ProductManagementApiApplication.java → Main class
```

### Frontend Structure

```
src/
├── pages/
│   ├── Login.jsx              → Login page
│   ├── Register.jsx           → Registration page
│   └── Dashboard.jsx          → Main dashboard
│
├── components/
│   └── ProtectedRoute.jsx     → Route protection HOC
│
├── store/
│   ├── authStore.js           → Auth state (Zustand)
│   └── productStore.js        → Product state (Zustand)
│
├── styles/
│   ├── app.css                → Global styles
│   ├── auth.css               → Auth pages styles
│   └── dashboard.css          → Dashboard styles
│
├── App.jsx                    → Main app component
└── main.jsx                   → Entry point
```

---

## 🔒 Security Architecture

### Password Security

```
1. User inputs password: "MyPassword123"
                ↓
2. BCrypt hashing:
   BCrypt.encode("MyPassword123")
                ↓
3. Store hash: $2a$10$dXJ3SW6Lk8...
                ↓
4. Verification:
   BCrypt.matches("MyPassword123", hash) → true
```

### JWT Token Structure

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJzdWIiOiJ1c2VyMSIsImlhdCI6MTcwMzAzMDAwMCwiZXhwIjoxNzAzMTE2NDAwfQ.
abc123def456ghi789jkl012mno345pqr678stu901

Decoded Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Decoded Payload:
{
  "sub": "admin",
  "iat": 1703030000,      // Issued at
  "exp": 1703116400       // Expiration (24h later)
}

Decoded Signature:
HMAC-SHA256(header + payload, secret)
```

---

## 🚀 Deployment Architecture

### Production Deployment

```
┌────────────────┐
│   CDN/Cache    │
│  (Static Files)│
└────────┬───────┘
         │
┌────────┴──────────────────────┐
│   Load Balancer / Nginx       │
│   (SSL/TLS Termination)       │
└────────┬──────────────────────┘
         │
    ┌────┴────┐
    │          │
┌───▼───┐  ┌──▼────┐
│ API-1 │  │ API-2 │ (Docker Containers)
│ :8080 │  │ :8080 │
└───┬───┘  └───┬───┘
    │          │
    └────┬─────┘
         │
    ┌────▼──────────┐
    │ MySQL Master  │
    │  (Primary DB) │
    └────┬──────────┘
         │
    ┌────▼──────────┐
    │MySQL Replica  │
    │ (Read-Only)   │
    └───────────────┘
```

---

## 📈 Performance Considerations

### Optimization Strategies

1. **Database Queries**
   - Indexed columns: `username`, `email`, `category`, `name`
   - Avoid N+1 queries with proper JPA configuration
   - Use pagination for large datasets

2. **Caching**
   - Cache frequently accessed products
   - Cache user authentication data
   - Use Redis for session store (production)

3. **API Response**
   - Return only necessary fields (DTO pattern)
   - Compress JSON responses
   - Implement pagination

4. **Frontend**
   - Lazy load components with React.lazy()
   - Use memoization for re-render optimization
   - Implement virtual scrolling for large lists

---

## 🧪 Testing Strategy

### Unit Tests

```
├─ UserServiceTest
│  ├─ testRegisterNewUser
│  ├─ testLoginWithValidCredentials
│  └─ testPasswordEncryption
│
├─ ProductServiceTest
│  ├─ testCreateProduct
│  ├─ testUpdateProduct
│  └─ testDeleteProduct
│
└─ JwtTokenProviderTest
   ├─ testGenerateToken
   ├─ testValidateToken
   └─ testTokenExpiration
```

### Integration Tests

```
└─ AuthControllerTest
   ├─ testLoginEndpoint
   ├─ testRegisterEndpoint
   └─ testUnauthorizedAccess
```

---

## 🔄 Development Workflow

```
1. Feature Branch
   git checkout -b feature/new-feature

2. Make Changes
   - Update backend code
   - Update frontend code
   - Write tests

3. Commit Changes
   git commit -m "feat: description"

4. Test Locally
   - Run unit tests
   - Test manually in browser
   - Verify API responses

5. Push & Pull Request
   git push origin feature/new-feature
   - Create PR
   - Review code
   - Merge to main

6. Deploy
   - Build artifacts
   - Run migrations
   - Deploy to production
```

---

## 📚 Design Patterns Used

1. **MVC (Model-View-Controller)**: Spring MVC for backend
2. **Repository Pattern**: JPA repositories for data access
3. **Service Layer Pattern**: Business logic isolation
4. **DTO Pattern**: Data Transfer Objects for API contracts
5. **Filter Pattern**: JWT authentication filter
6. **Singleton**: Spring beans
7. **Factory Pattern**: Entity creation
8. **State Management**: Zustand for frontend state

---

## 🎯 Scalability Roadmap

**Phase 1**: Current implementation (single instance)
**Phase 2**: Multiple API instances with load balancing
**Phase 3**: Database replication (master-slave)
**Phase 4**: Microservices decomposition
**Phase 5**: Event-driven architecture with message queues

