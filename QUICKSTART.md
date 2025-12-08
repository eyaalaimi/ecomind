# 🚀 Quick Start Guide - Herotopia

Get Herotopia up and running in 5 minutes!

---

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js 18+ installed
- ✅ Java 17+ installed
- ✅ Maven 3.6+ installed
- ✅ MySQL 8.0+ installed and running

---

## Step 1: Database Setup (2 minutes)

### Create Database
```bash
mysql -u root -p
```

```sql
CREATE DATABASE herotopia;
EXIT;
```

### Run Schema
```bash
cd c:\Users\eyaal\Desktop\herotopia
mysql -u root -p herotopia < database/schema.sql
```

---

## Step 2: Backend Setup (1 minute)

### Configure Database Connection
Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Start Backend
```bash
cd backend
mvn spring-boot:run
```

✅ Backend running at: **http://localhost:8080**

---

## Step 3: Frontend Setup (2 minutes)

### Install Dependencies & Start
```bash
cd frontend
npm install
npm run dev
```

✅ Frontend running at: **http://localhost:5173**

---

## Step 4: Test the Application

1. **Open Browser:** http://localhost:5173
2. **Register:** Click "Get Started" and create an account
3. **Login:** Sign in with your credentials
4. **Explore:** Try the Dashboard, Forum, Marketplace, Initiatives!

---

## Default Test Data

After setup, you can create test users:

### Regular User
- Username: `testuser`
- Email: `user@test.com`
- Password: `password123`
- Role: USER

### Seller
- Username: `testseller`
- Email: `seller@test.com`
- Password: `password123`
- Role: SELLER

### Admin (create manually in database)
```sql
USE herotopia;
UPDATE users SET role = 'ADMIN' WHERE username = 'yourusername';
```

---

## Troubleshooting

### Backend won't start
```bash
# Check if port 8080 is free
netstat -ano | findstr :8080

# Check MySQL is running
mysql -u root -p -e "SELECT 1"
```

### Frontend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Database connection error
- Verify MySQL is running
- Check username/password in `application.properties`
- Ensure database `herotopia` exists

---

## Quick Commands Reference

### Backend
```bash
# Start backend
cd backend && mvn spring-boot:run

# Build JAR
mvn clean package

# Run tests
mvn test
```

### Frontend
```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Database
```bash
# Backup database
mysqldump -u root -p herotopia > backup.sql

# Restore database
mysql -u root -p herotopia < backup.sql

# Access MySQL
mysql -u root -p herotopia
```

---

## What to Try First

1. **Create a Post** - Go to Forum and share your thoughts
2. **Browse Marketplace** - Check out eco-friendly products
3. **Join an Initiative** - Earn green points!
4. **Update Profile** - Add a bio and customize your account
5. **Read Articles** - Learn about mental health and ecology

---

## Need Help?

- 📖 **Full Documentation:** See `README.md`
- 🔌 **API Reference:** See `API_DOCUMENTATION.md`
- 🚀 **Deployment:** See `DEPLOYMENT.md`
- 💾 **Database:** See `DATABASE_ERD.md`
- 📋 **Overview:** See `PROJECT_SUMMARY.md`

---

## Success Indicators

You'll know everything is working when:
- ✅ Backend logs show "Started HerotopiaApplication"
- ✅ Frontend shows the landing page
- ✅ You can register and login
- ✅ Dashboard displays your stats
- ✅ All navigation links work

---

**🎉 Congratulations! Herotopia is now running!**

Enjoy exploring the platform and building a better, greener community!
