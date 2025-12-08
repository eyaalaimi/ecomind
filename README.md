<<<<<<< HEAD
# ecomind
=======
# HEROTOPIA - Full-Stack Web Application

## Project Overview

Herotopia is a comprehensive digital platform that combines mental health support, social engagement, eco-friendly marketplace, and environmental initiatives. The platform is built with a modern tech stack featuring React.js for the frontend and Spring Boot for the backend.

## Technology Stack

### Frontend
- **Framework**: React.js 18 with Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Security**: Spring Security with JWT
- **Database**: MySQL
- **ORM**: Spring Data JPA (Hibernate)
- **Real-time**: WebSocket (STOMP)
- **Build Tool**: Maven

### Database
- **DBMS**: MySQL 8.0+
- **Schema**: Fully normalized relational database

## Project Structure

```
herotopia/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── layouts/         # Layout components
│   │   ├── store/           # Redux store and slices
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── public/              # Static assets
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                  # Spring Boot backend
│   ├── src/main/java/com/herotopia/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # JPA repositories
│   │   ├── service/         # Business logic
│   │   ├── security/        # Security configuration
│   │   ├── exception/       # Exception handling
│   │   └── HerotopiaApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── database/                 # Database scripts
    └── schema.sql           # Database schema
```

## Features

### 1. Social Pillar
- User registration & authentication (JWT)
- User profiles with bio, photo, and green points
- Forum system with categories
- Posts, comments, and likes
- Discussion groups (public & private)
- Real-time chat (one-to-one and group)
- Specialist directory
- Content reporting system

### 2. Economic Pillar (Marketplace)
- Eco-friendly product marketplace
- Seller accounts with product management
- Product CRUD operations with image support
- Admin approval workflow for products
- Shopping cart functionality
- Order management system
- Product reviews and ratings
- Sales dashboard for sellers

### 3. Environmental Pillar
- Environmental initiatives listing
- Initiative details with location and participants
- Join initiatives and earn green points
- Create/manage initiatives (Admin/Organizer)
- Events calendar
- Event participation tracking

### 4. Content & Learning
- Blog articles with categories
- Article details with comments
- Guides for mental health & ecology
- Search and filter functionality

### 5. Admin Dashboard
- User management
- Content moderation (reported posts/comments)
- Product approval system
- Initiative and event management
- KPI dashboard with analytics

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user

### Users
- `GET /api/users/me` - Get current user
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users` - Get all users (Admin)
- `PUT /api/users/me` - Update profile
- `DELETE /api/users/{id}` - Delete user (Admin)

### Products
- `GET /api/products` - Get all approved products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/seller/my-products` - Get seller's products
- `POST /api/products` - Create product (Seller/Admin)
- `PUT /api/products/{id}` - Update product
- `PUT /api/products/{id}/approve` - Approve product (Admin)
- `DELETE /api/products/{id}` - Delete product

### Posts
- `GET /api/posts` - Get all forum posts
- `GET /api/posts/{id}` - Get post by ID
- `GET /api/posts/group/{groupId}` - Get posts by group
- `POST /api/posts` - Create post
- `PUT /api/posts/{id}` - Update post
- `POST /api/posts/{id}/like` - Like post
- `DELETE /api/posts/{id}` - Delete post

### Initiatives
- `GET /api/initiatives` - Get all initiatives
- `GET /api/initiatives/{id}` - Get initiative by ID
- `GET /api/initiatives/{id}/participants` - Get participants
- `POST /api/initiatives` - Create initiative (Admin)
- `PUT /api/initiatives/{id}` - Update initiative (Admin)
- `POST /api/initiatives/{id}/join` - Join initiative
- `DELETE /api/initiatives/{id}` - Delete initiative (Admin)

### Articles
- `GET /api/articles` - Get all articles
- `GET /api/articles/{id}` - Get article by ID
- `GET /api/articles/category/{category}` - Get articles by category
- `POST /api/articles` - Create article (Admin/Specialist)
- `PUT /api/articles/{id}` - Update article
- `DELETE /api/articles/{id}` - Delete article (Admin)

### Messages (WebSocket)
- `/app/chat.send` - Send public message
- `/app/chat.private` - Send private message
- `/topic/public` - Subscribe to public messages
- `/queue/messages` - Subscribe to private messages

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE herotopia;
```

2. Run the schema script:
```bash
mysql -u root -p herotopia < database/schema.sql
```

3. Update `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Default Users

After running the application, you can create users through the registration page. The first admin user should be created manually in the database or through a seeder script.

## Environment Variables

### Backend (application.properties)
- `spring.datasource.url` - Database connection URL
- `spring.datasource.username` - Database username
- `spring.datasource.password` - Database password
- `jwt.secret` - JWT secret key
- `jwt.expiration` - JWT expiration time (milliseconds)

### Frontend
- API base URL is configured in `src/services/api.js`
- Default: `http://localhost:8080/api`

## Security

- JWT-based authentication
- Role-based access control (USER, SELLER, SPECIALIST, ADMIN)
- Password encryption using BCrypt
- CORS configuration for cross-origin requests
- Protected routes on frontend and backend

## Key Features Implementation

### Authentication Flow
1. User registers with username, email, password, and role
2. Backend validates and creates user with encrypted password
3. User logs in with credentials
4. Backend generates JWT token
5. Frontend stores token in localStorage
6. Token is sent with each authenticated request

### Green Points System
- Users earn green points by joining initiatives
- Points are awarded automatically when joining
- Points are displayed on user profile and dashboard

### Product Approval Workflow
1. Seller creates product (status: not approved)
2. Admin reviews product
3. Admin approves/rejects product
4. Only approved products appear in marketplace

## Future Enhancements

- File upload for product images and user avatars
- Payment integration for marketplace
- Email notifications
- Advanced search and filtering
- Mobile responsive improvements
- Progressive Web App (PWA) features
- Analytics dashboard for admins
- Multi-language support

## License

This project is proprietary and confidential.

## Support

For support and questions, please contact the development team.
>>>>>>> d26cd7dfe7788a4a331f9d5f046dfba12e281fdd
