# Quick Start Guide - Product Management System

## ⚡ 5-Minute Setup

### Prerequisites Check
```bash
# Verify Java
java -version

# Verify Node.js
node --version

# Verify MySQL
mysql --version
```

All should be 16.0+ for Node, 17.0+ for Java

---

## 🔴 Step 1: Database Setup (2 min)

### 1.1 Create Database
```bash
mysql -u root -p
# Enter password when prompted

# In MySQL terminal:
CREATE DATABASE product_management_db;
EXIT;
```

### 1.2 Initialize Schema
```bash
cd backend
mysql -u root -p product_management_db < database-init.sql
# Enter password when prompted
```

✅ Database ready!

---

## 🔵 Step 2: Start Backend (1 min)

### 2.1 Build Backend
```bash
cd backend
mvn clean install
```

### 2.2 Run Backend
```bash
mvn spring-boot:run
```

**Expected output:**
```
Started ProductManagementApiApplication in X.XXX seconds
```

✅ Backend running on `http://localhost:8080`

---

## 🟢 Step 3: Start Frontend (1 min)

### 3.1 Open new terminal and install
```bash
cd frontend
npm install
```

### 3.2 Run Frontend
```bash
npm run dev
```

**Expected output:**
```
Local:   http://localhost:3000
```

✅ Frontend running on `http://localhost:3000`

---

## 🟡 Step 4: Login & Test (1 min)

### Open browser and go to: `http://localhost:3000`

### Login with demo credentials:

**Admin User:**
- Username: `admin`
- Password: `admin@123`

**Regular User:**
- Username: `user`
- Password: `user@123`

---

## ✅ Verify Everything Works

### Admin User Can:
- ✅ See all products
- ✅ Create new products
- ✅ Update products
- ✅ Delete products

### Regular User Can:
- ✅ See all products
- ✅ View profile
- ✅ Cannot manage products (no buttons)

---

## 🧪 Test API Directly (Optional)

### Using Postman or curl:

**1. Get Token:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin@123"}'
```

**2. Copy token from response**

**3. Get Products:**
```bash
curl -X GET http://localhost:8080/api/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📁 Project Structure

```
product-management-app/
├── backend/          ← Spring Boot API
│   ├── src/
│   ├── pom.xml
│   └── database-init.sql
├── frontend/         ← React UI
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md         ← Full Documentation
```

---

## 🚀 What's Implemented

### Backend
- ✅ Spring Boot 3.1 REST API
- ✅ JWT Authentication
- ✅ Role-Based Access Control (RBAC)
- ✅ Product CRUD operations
- ✅ User Management
- ✅ Password security with BCrypt

### Frontend
- ✅ React 18 with modern hooks
- ✅ Navigation with React Router
- ✅ State management with Zustand
- ✅ Professional UI components
- ✅ Responsive design
- ✅ Error handling

### Database
- ✅ MySQL schema with migrations
- ✅ Users & Products tables
- ✅ Predefined test users

---

## 🔧 Troubleshooting

### Issue: Port 8080 already in use

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8080
kill -9 <PID>
```

### Issue: MySQL connection failed

```bash
# Check MySQL is running and correct credentials
mysql -u root -p
```

### Issue: Dependencies not found

```bash
cd backend
mvn dependency:resolve
mvn clean install
```

---

## 📚 Next Steps

### Learn the Code:
1. Examine `/backend/src` for Spring Boot implementation
2. Review `/frontend/src` for React components
3. Read `README.md` for architecture details

### Extend Features:
- Add OAuth2 Google Login
- Implement product reviews
- Add order management
- Create admin dashboard analytics

### Deploy:
- Docker containerization
- Cloud deployment (AWS, Azure, GCP)
- CI/CD pipeline setup

---

## 💡 Tips

### For Development:
- Use VS Code for frontend
- Use IntelliJ IDEA for backend
- Postman for API testing

### For Learning:
- Check `application.yml` to understand config
- Review `SecurityConfig.java` for auth setup
- Study `ProductDTO.java` for API contracts

### For Best Practices:
- Follow the existing code structure
- Use proper exception handling
- Add unit tests for new features
- Document all APIs

---

## 📞 Need Help?

Refer to the main **README.md** for:
- Complete API documentation
- Database schema details
- Security best practices
- Deployment guide
- Production checklist

---

**You're all set! Happy coding! 🎉**
