# Product Management System - Full Stack Application

A professional, production-ready Full Stack Product Management Application built with **React** (Frontend) and **Spring Boot** (Backend) with JWT authentication, role-based access control, and OAuth2 integration.

## 🎯 Project Overview

This application demonstrates enterprise-level development practices with:

- **Modern Tech Stack**: React 18, Spring Boot 3.1, MySQL 8.0
- **Security**: JWT authentication, BCrypt password hashing, RBAC
- **Architecture**: Clean separation of concerns, RESTful APIs
- **Scalability**: Stateless JWT-based authentication
- **Production Ready**: Error handling, logging, CORS configuration

## 📋 Table of Contents

- [Features](#features)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Backend Setup](#backend-setup)
- [Frontend Setup](#frontend-setup)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Authentication](#authentication)
- [Testing](#testing)
- [Deployment](#deployment)

## ✨ Features

### Authentication & Authorization
- ✅ User Registration with validation
- ✅ JWT-based Login system
- ✅ Role-Based Access Control (RBAC)
- ✅ Secure password storage with BCrypt
- ✅ OAuth2 Google Login (configured)

### Product Management (Admin)
- ✅ Create, Read, Update, Delete (CRUD) products
- ✅ Product categorization
- ✅ Inventory management
- ✅ Soft delete (deactivation) of products

### User Management
- ✅ User profile viewing
- ✅ Profile information updates
- ✅ Password change functionality
- ✅ Account management

### User Interface
- ✅ Responsive React dashboard
- ✅ Real-time product updates
- ✅ Role-based UI rendering
- ✅ Modern, professional styling

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                        │
│  ┌──────────┬─────────────┬──────────────┬──────────────────┐   │
│  │  Login   │  Register   │  Dashboard   │  User Profile    │   │
│  └──────────┴─────────────┴──────────────┴──────────────────┘   │
│                           ▼                                      │
│                   Axios API Calls                               │
└─────────────────────────────────────────────────────────────────┘
            │
            │ HTTP/JWT
            ▼
┌─────────────────────────────────────────────────────────────────┐
│                  Backend (Spring Boot)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Security Filter (JWT)                       │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │  Auth Controller  │  Product Controller            │  │   │
│  │  │  Profile Controller                                │  │   │
│  │  ├────────────────────────────────────────────────────┤  │   │
│  │  │  UserService      │  ProductService               │  │   │
│  │  ├────────────────────────────────────────────────────┤  │   │
│  │  │  UserRepository   │  ProductRepository            │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ▼                                      │
│                    MySQL Database                               │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Users Table  │  Products Table                          │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 📋 Prerequisites

### Required Software

- **Java 17+** - [Download](https://www.oracle.com/java/technologies/downloads/#java17)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **Maven 3.8+** - [Download](https://maven.apache.org/download.cgi)
- **MySQL 8.0+** - [Download](https://www.mysql.com/downloads/)
- **Git** - [Download](https://git-scm.com/)

### System Requirements

- **OS**: Windows, macOS, or Linux
- **RAM**: Minimum 4GB
- **Disk Space**: 1GB free

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Configure Database

Edit `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/product_management_db
    username: root
    password: root  # Change to your MySQL password
```

### Step 3: Create Database

```bash
mysql -u root -p
CREATE DATABASE product_management_db;
```

### Step 4: Initialize Database Schema

```bash
mysql -u root -p product_management_db < database-init.sql
```

This will create:
- `users` table with predefined admin and user accounts
- `products` table with sample products

### Step 5: Build the Application

```bash
mvn clean install
```

### Step 6: Run the Application

```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### API Health Check

```bash
curl http://localhost:8080/api/auth/health
```

Expected response: `"API is running"`

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### Step 4: Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## 💾 Database Setup

### Initial Users

The `database-init.sql` script creates these predefined users:

| Username | Password  | Role  | Email                |
|----------|-----------|-------|----------------------|
| admin    | admin@123 | ADMIN | admin@busybrains.com |
| user     | user@123  | USER  | user@busybrains.com  |

**Important**: Change these passwords in production!

### Database Schema

#### Users Table

```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    role VARCHAR(20) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    oauth_provider VARCHAR(50),
    oauth_id VARCHAR(255)
);
```

#### Products Table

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
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    created_by BIGINT,
    updated_by BIGINT
);
```

## 📡 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Authentication Endpoints

#### 1. Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin@123"
}

Response:
{
  "token": "eyJhbGci...",
  "type": "Bearer",
  "id": 1,
  "username": "admin",
  "email": "admin@busybrains.com",
  "role": "ADMIN"
}
```

#### 2. Register
```http
POST /auth/register
Content-Type: application/json

{
  "username": "newuser",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}

Response:
{
  "token": "eyJhbGci...",
  "type": "Bearer",
  "id": 3,
  "username": "newuser",
  "email": "user@example.com",
  "role": "USER"
}
```

### Product Endpoints

#### 3. Get All Products
```http
GET /products
Authorization: Bearer {token}

Response:
[
  {
    "id": 1,
    "name": "Laptop Pro",
    "description": "High-performance laptop",
    "price": 1299.99,
    "stockQuantity": 50,
    "category": "Electronics",
    "isActive": true
  }
]
```

#### 4. Get Product by ID
```http
GET /products/{id}
Authorization: Bearer {token}
```

#### 5. Get Products by Category
```http
GET /products/category/{category}
Authorization: Bearer {token}
```

#### 6. Search Products
```http
GET /products/search?keyword=laptop
Authorization: Bearer {token}
```

#### 7. Create Product (Admin only)
```http
POST /products
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "New Product",
  "description": "Product description",
  "price": 99.99,
  "stockQuantity": 100,
  "category": "Electronics"
}

Response: 201 Created
```

#### 8. Update Product (Admin only)
```http
PUT /products/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Product",
  "price": 129.99,
  "stockQuantity": 80
}
```

#### 9. Delete Product (Admin only)
```http
DELETE /products/{id}
Authorization: Bearer {token}

Response: 200 OK
```

### Profile Endpoints

#### 10. Get User Profile
```http
GET /profile
Authorization: Bearer {token}

Response:
{
  "id": 1,
  "username": "admin",
  "email": "admin@busybrains.com",
  "firstName": "Admin",
  "lastName": "User",
  "role": "ADMIN",
  "isActive": true
}
```

#### 11. Update User Profile
```http
PUT /profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Admin"
}
```

#### 12. Change Password
```http
PUT /profile/change-password
Authorization: Bearer {token}
Content-Type: application/json

{
  "oldPassword": "admin@123",
  "newPassword": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}

Response: 200 OK
```

## 🔐 Authentication

### JWT Token Flow

1. **Login Request** → Backend validates credentials
2. **Token Generation** → Backend generates JWT token with user info
3. **Token Storage** → Frontend stores in localStorage
4. **Token Usage** → Frontend sends in Authorization header for all requests
5. **Token Validation** → Backend validates token signature and expiration

### Security Best Practices

✅ **Implemented**:
- BCrypt password hashing
- JWT token-based stateless authentication
- Role-based access control (RBAC)
- CORS configuration
- Input validation on frontend & backend
- Secure password change mechanism
- Token expiration (24 hours)

✅ **To Implement in Production**:
- HTTPS/TLS encryption
- Refresh token mechanism
- Rate limiting
- Request logging & auditing
- SQL injection prevention
- XSS protection
- CSRF tokens

## 🧪 Testing

### Using Postman

1. **Import API Collection** - Create a new Postman collection
2. **Set Base URL** - `http://localhost:8080/api`
3. **Login Test**:
   - POST `/auth/login`
   - Body: `{"username": "admin", "password": "admin@123"}`
   - Copy the token from response

4. **Test Protected Endpoints**:
   - Add header: `Authorization: Bearer {token}`
   - GET `/products`
   - POST `/products` (Admin)

### Automated Testing

#### Backend Tests

```bash
mvn test
```

#### Frontend Tests

```bash
npm test
```

### Manual Testing Checklist

- [ ] User can register with new account
- [ ] User can login with credentials
- [ ] Invalid credentials show error
- [ ] Admin can create products
- [ ] Users cannot create products
- [ ] Users can view all products
- [ ] User can update profile
- [ ] User can change password
- [ ] Token expires after 24 hours
- [ ] Logout clears token and user state

## 🚀 Deployment

### Deploy Backend to Production

#### Using Docker

```dockerfile
# Dockerfile
FROM openjdk:17-jdk-slim
COPY target/product-management-api-1.0.0.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

Build and run:
```bash
docker build -t product-api .
docker run -p 8080:8080 --env-file .env product-api
```

#### Using Heroku

```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Deploy Frontend to Production

#### Using Vercel

```bash
npm install -g vercel
vercel
```

#### Using Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

#### Using GitHub Pages

```bash
npm run build
# Push dist folder to gh-pages branch
```

## 📊 Project Structure

```
product-management-app/
├── backend/
│   ├── src/main/java/com/busybrains/
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── ProductController.java
│   │   │   └── UserProfileController.java
│   │   ├── service/
│   │   │   ├── UserService.java
│   │   │   └── ProductService.java
│   │   ├── entity/
│   │   │   ├── User.java
│   │   │   └── Product.java
│   │   ├── repository/
│   │   │   ├── UserRepository.java
│   │   │   └── ProductRepository.java
│   │   ├── security/
│   │   │   ├── JwtTokenProvider.java
│   │   │   └── JwtAuthenticationFilter.java
│   │   ├── config/
│   │   │   ├── SecurityConfig.java
│   │   │   └── CorsConfig.java
│   │   ├── dto/
│   │   │   ├── LoginRequest.java
│   │   │   ├── AuthResponse.java
│   │   │   └── ProductDTO.java
│   │   └── ProductManagementApiApplication.java
│   ├── src/main/resources/
│   │   └── application.yml
│   ├── database-init.sql
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── store/
│   │   │   ├── authStore.js
│   │   │   └── productStore.js
│   │   ├── styles/
│   │   │   ├── app.css
│   │   │   ├── auth.css
│   │   │   └── dashboard.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
└── README.md
```

## 🔧 Troubleshooting

### Backend Issues

**Problem**: Port 8080 already in use
```bash
# Find and kill process on port 8080
lsof -i :8080
kill -9 <PID>
```

**Problem**: MySQL connection error
```bash
# Verify MySQL is running and credentials are correct
mysql -u root -p -e "SELECT 1"
```

**Problem**: Build fails
```bash
# Clear Maven cache
mvn clean
mvn dependency:resolve
```

### Frontend Issues

**Problem**: Dependencies conflict
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Problem**: CORS errors
- Ensure backend is running on port 8080
- Check CORS configuration in `SecurityConfig.java`

## 📝 Environment Variables

### Backend (.env or application.yml)

```yaml
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000

SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/product_management_db
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=root

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:8080/api
```

## 📚 Learning Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [JWT Tutorial](https://jwt.io/introduction)
- [Spring Security Guide](https://spring.io/guides/topicals/spring-security-architecture)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**BusyBrains Team**

- Portfolio: [busybrains.com](https://busybrains.com)
- GitHub: [@busybrains](https://github.com/busybrains)

## 🎓 Educational Value

This project demonstrates:

✅ Full-stack development best practices
✅ Microservices architecture patterns
✅ RESTful API design
✅ Database design and normalization
✅ Authentication & authorization
✅ Role-based access control
✅ State management in React
✅ Spring Boot framework mastery
✅ Professional code organization
✅ Production-ready security practices

## 📞 Support

For issues and questions:
1. Check [Troubleshooting](#troubleshooting) section
2. Review [API Documentation](#api-documentation)
3. Open an issue on GitHub

---

**Made with ❤️ for learning and professional development**
