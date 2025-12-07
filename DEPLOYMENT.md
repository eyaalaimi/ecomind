# Deployment Guide - Herotopia

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Production Deployment](#production-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Database Migration](#database-migration)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Java**: JDK 17 or higher
- **Maven**: v3.6.0 or higher
- **MySQL**: v8.0 or higher
- **Git**: Latest version

### Optional Tools
- **Docker**: For containerized deployment
- **Nginx**: For reverse proxy
- **PM2**: For Node.js process management

---

## Local Development Setup

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd herotopia
```

### Step 2: Database Setup

1. **Start MySQL Server**
```bash
# Windows
net start MySQL80

# Linux/Mac
sudo systemctl start mysql
```

2. **Create Database**
```bash
mysql -u root -p
```

```sql
CREATE DATABASE herotopia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'herotopia_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON herotopia.* TO 'herotopia_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

3. **Run Schema Script**
```bash
mysql -u herotopia_user -p herotopia < database/schema.sql
```

### Step 3: Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Configure application.properties**
```bash
# Edit src/main/resources/application.properties
```

Update the following properties:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/herotopia?useSSL=false&serverTimezone=UTC
spring.datasource.username=herotopia_user
spring.datasource.password=your_password
jwt.secret=your_secret_key_here_minimum_256_bits
jwt.expiration=86400000
```

3. **Build the project**
```bash
mvn clean install
```

4. **Run the backend**
```bash
mvn spring-boot:run
```

Backend will be available at: `http://localhost:8080`

### Step 4: Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API endpoint** (if needed)
Edit `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:8080/api';
```

4. **Start development server**
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

### Step 5: Verify Installation

1. Open browser and navigate to `http://localhost:5173`
2. Register a new user
3. Login and test features

---

## Production Deployment

### Option 1: Traditional Server Deployment

#### Backend Deployment

1. **Build production JAR**
```bash
cd backend
mvn clean package -DskipTests
```

2. **Copy JAR to server**
```bash
scp target/backend-0.0.1-SNAPSHOT.jar user@server:/opt/herotopia/
```

3. **Create systemd service** (Linux)
```bash
sudo nano /etc/systemd/system/herotopia-backend.service
```

```ini
[Unit]
Description=Herotopia Backend
After=syslog.target network.target

[Service]
User=herotopia
ExecStart=/usr/bin/java -jar /opt/herotopia/backend-0.0.1-SNAPSHOT.jar
SuccessExitStatus=143
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

4. **Start service**
```bash
sudo systemctl daemon-reload
sudo systemctl start herotopia-backend
sudo systemctl enable herotopia-backend
```

#### Frontend Deployment

1. **Build production bundle**
```bash
cd frontend
npm run build
```

2. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/herotopia
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/herotopia/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /ws {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
    }
}
```

3. **Enable site and restart Nginx**
```bash
sudo ln -s /etc/nginx/sites-available/herotopia /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

4. **Copy build files**
```bash
sudo mkdir -p /var/www/herotopia
sudo cp -r dist/* /var/www/herotopia/
```

### Option 2: Docker Deployment

#### Backend Dockerfile
Create `backend/Dockerfile`:
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

#### Frontend Dockerfile
Create `frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: herotopia
      MYSQL_USER: herotopia_user
      MYSQL_PASSWORD: password
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql

  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/herotopia
      SPRING_DATASOURCE_USERNAME: herotopia_user
      SPRING_DATASOURCE_PASSWORD: password
    depends_on:
      - mysql

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

#### Deploy with Docker
```bash
docker-compose up -d
```

---

## Environment Configuration

### Production Environment Variables

#### Backend (application-prod.properties)
```properties
# Database
spring.datasource.url=jdbc:mysql://production-db-host:3306/herotopia?useSSL=true
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# JPA
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false

# Security
jwt.secret=${JWT_SECRET}
jwt.expiration=86400000

# Server
server.port=8080
server.error.include-message=never
```

#### Frontend (.env.production)
```env
VITE_API_URL=https://api.your-domain.com
```

---

## Database Migration

### Initial Setup
```bash
mysql -u root -p herotopia < database/schema.sql
```

### Backup Database
```bash
mysqldump -u herotopia_user -p herotopia > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
mysql -u herotopia_user -p herotopia < backup_20240101.sql
```

---

## SSL/HTTPS Setup

### Using Let's Encrypt (Certbot)

1. **Install Certbot**
```bash
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx
```

2. **Obtain Certificate**
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

3. **Auto-renewal**
```bash
sudo certbot renew --dry-run
```

---

## Performance Optimization

### Backend Optimizations

1. **Enable caching**
Add to `application.properties`:
```properties
spring.cache.type=caffeine
spring.cache.caffeine.spec=maximumSize=500,expireAfterAccess=600s
```

2. **Connection pooling**
```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
```

### Frontend Optimizations

1. **Enable compression in Nginx**
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

2. **Browser caching**
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## Monitoring and Logging

### Backend Logging
Configure `logback-spring.xml`:
```xml
<configuration>
    <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>/var/log/herotopia/application.log</file>
        <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>/var/log/herotopia/application-%d{yyyy-MM-dd}.log</fileNamePattern>
            <maxHistory>30</maxHistory>
        </rollingPolicy>
        <encoder>
            <pattern>%d{HH:mm:ss.SSS} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>
    <root level="INFO">
        <appender-ref ref="FILE" />
    </root>
</configuration>
```

### Health Checks
Backend health endpoint: `http://localhost:8080/actuator/health`

---

## Troubleshooting

### Common Issues

#### Backend won't start
- Check MySQL is running
- Verify database credentials
- Check port 8080 is not in use
- Review logs: `tail -f /var/log/herotopia/application.log`

#### Frontend can't connect to backend
- Verify API URL in `api.js`
- Check CORS configuration
- Verify backend is running
- Check network/firewall rules

#### Database connection errors
- Verify MySQL service is running
- Check database exists
- Verify user permissions
- Check connection string

#### JWT token errors
- Verify JWT secret is set
- Check token expiration
- Clear browser localStorage

### Logs Location

- **Backend logs**: `/var/log/herotopia/application.log`
- **Nginx logs**: `/var/log/nginx/error.log`
- **MySQL logs**: `/var/log/mysql/error.log`

---

## Security Checklist

- [ ] Change default passwords
- [ ] Use strong JWT secret (256+ bits)
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Disable unnecessary ports
- [ ] Regular security updates
- [ ] Database backups configured
- [ ] Rate limiting implemented
- [ ] Input validation enabled
- [ ] SQL injection prevention
- [ ] XSS protection enabled

---

## Maintenance

### Regular Tasks

1. **Database backups** (Daily)
```bash
0 2 * * * /usr/bin/mysqldump -u herotopia_user -p'password' herotopia > /backups/herotopia_$(date +\%Y\%m\%d).sql
```

2. **Log rotation** (Weekly)
3. **Security updates** (Monthly)
4. **Performance monitoring** (Continuous)

---

## Support

For deployment issues, contact the development team or refer to the main README.md file.
