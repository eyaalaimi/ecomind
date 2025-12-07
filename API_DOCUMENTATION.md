# API Documentation - Herotopia

## Base URL
```
http://localhost:8080/api
```

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/signup`

Register a new user account.

**Request Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "role": "USER" | "SELLER" | "SPECIALIST" | "ADMIN"
}
```

**Response:** `200 OK`
```json
{
  "message": "User registered successfully!"
}
```

**Errors:**
- `400 Bad Request` - Username or email already exists

---

### Login
**POST** `/auth/signin`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "roles": ["USER"]
}
```

---

## User Endpoints

### Get Current User
**GET** `/users/me`

Get authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "role": "USER",
  "bio": "Nature lover and eco-warrior",
  "photoUrl": "https://example.com/photo.jpg",
  "greenPoints": 150,
  "createdAt": "2024-01-01T10:00:00"
}
```

---

### Get User by ID
**GET** `/users/{id}`

Get user profile by ID.

**Response:** `200 OK`
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "role": "USER",
  "bio": "Nature lover",
  "photoUrl": "https://example.com/photo.jpg",
  "greenPoints": 150
}
```

---

### Update Profile
**PUT** `/users/me`

Update authenticated user's profile.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "bio": "Updated bio",
  "photoUrl": "https://example.com/new-photo.jpg"
}
```

**Response:** `200 OK` - Updated user object

---

## Product Endpoints

### Get All Products
**GET** `/products`

Get all approved products.

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Eco-Friendly Water Bottle",
    "description": "Reusable stainless steel bottle",
    "price": 25.99,
    "imageUrl": "https://example.com/bottle.jpg",
    "category": "Kitchen",
    "isApproved": true,
    "seller": {
      "id": 2,
      "username": "ecoseller"
    },
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

---

### Get Product by ID
**GET** `/products/{id}`

Get product details by ID.

**Response:** `200 OK` - Product object

---

### Get Products by Category
**GET** `/products/category/{category}`

Get all approved products in a category.

**Response:** `200 OK` - Array of products

---

### Get My Products (Seller)
**GET** `/products/seller/my-products`

Get all products created by authenticated seller.

**Headers:** `Authorization: Bearer <token>`

**Roles:** SELLER, ADMIN

**Response:** `200 OK` - Array of products

---

### Create Product
**POST** `/products`

Create a new product (requires seller or admin role).

**Headers:** `Authorization: Bearer <token>`

**Roles:** SELLER, ADMIN

**Request Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 29.99,
  "category": "Category",
  "imageUrl": "https://example.com/image.jpg"
}
```

**Response:** `200 OK` - Created product object

---

### Update Product
**PUT** `/products/{id}`

Update product details.

**Headers:** `Authorization: Bearer <token>`

**Roles:** SELLER, ADMIN

**Request Body:** Same as Create Product

**Response:** `200 OK` - Updated product object

---

### Approve Product
**PUT** `/products/{id}/approve`

Approve a product for marketplace listing.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN

**Response:** `200 OK` - Approved product object

---

### Delete Product
**DELETE** `/products/{id}`

Delete a product.

**Headers:** `Authorization: Bearer <token>`

**Roles:** SELLER, ADMIN

**Response:** `200 OK`

---

## Post Endpoints

### Get All Posts
**GET** `/posts`

Get all forum posts (not in groups).

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "content": "Post content here",
    "imageUrl": null,
    "likesCount": 5,
    "user": {
      "id": 1,
      "username": "johndoe"
    },
    "group": null,
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

---

### Get Post by ID
**GET** `/posts/{id}`

Get post details by ID.

**Response:** `200 OK` - Post object

---

### Get Posts by Group
**GET** `/posts/group/{groupId}`

Get all posts in a specific group.

**Response:** `200 OK` - Array of posts

---

### Create Post
**POST** `/posts`

Create a new post.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "content": "Post content",
  "imageUrl": "https://example.com/image.jpg",
  "group": {
    "id": 1
  }
}
```

**Response:** `200 OK` - Created post object

---

### Update Post
**PUT** `/posts/{id}`

Update post content.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "content": "Updated content",
  "imageUrl": "https://example.com/new-image.jpg"
}
```

**Response:** `200 OK` - Updated post object

---

### Like Post
**POST** `/posts/{id}/like`

Like a post (increments like count).

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK` - Updated post object

---

### Delete Post
**DELETE** `/posts/{id}`

Delete a post.

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

## Initiative Endpoints

### Get All Initiatives
**GET** `/initiatives`

Get all environmental initiatives.

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Beach Cleanup",
    "description": "Join us for a beach cleanup event",
    "location": "Santa Monica Beach",
    "dateTime": "2024-02-15T10:00:00",
    "greenPointsReward": 50,
    "organizer": {
      "id": 1,
      "username": "admin"
    },
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

---

### Get Initiative by ID
**GET** `/initiatives/{id}`

Get initiative details by ID.

**Response:** `200 OK` - Initiative object

---

### Get Initiative Participants
**GET** `/initiatives/{id}/participants`

Get all participants of an initiative.

**Response:** `200 OK`
```json
[
  {
    "id": {
      "initiativeId": 1,
      "userId": 2
    },
    "user": {
      "id": 2,
      "username": "johndoe"
    },
    "joinedAt": "2024-01-05T14:30:00"
  }
]
```

---

### Create Initiative
**POST** `/initiatives`

Create a new initiative.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN

**Request Body:**
```json
{
  "title": "Initiative Title",
  "description": "Description",
  "location": "Location",
  "dateTime": "2024-02-15T10:00:00",
  "greenPointsReward": 50
}
```

**Response:** `200 OK` - Created initiative object

---

### Update Initiative
**PUT** `/initiatives/{id}`

Update initiative details.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN

**Request Body:** Same as Create Initiative

**Response:** `200 OK` - Updated initiative object

---

### Join Initiative
**POST** `/initiatives/{id}/join`

Join an initiative and earn green points.

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`

---

### Delete Initiative
**DELETE** `/initiatives/{id}`

Delete an initiative.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN

**Response:** `200 OK`

---

## Article Endpoints

### Get All Articles
**GET** `/articles`

Get all articles.

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "title": "Article Title",
    "content": "Article content...",
    "category": "Mental Health",
    "author": {
      "id": 1,
      "username": "specialist"
    },
    "createdAt": "2024-01-01T10:00:00"
  }
]
```

---

### Get Article by ID
**GET** `/articles/{id}`

Get article details by ID.

**Response:** `200 OK` - Article object

---

### Get Articles by Category
**GET** `/articles/category/{category}`

Get all articles in a category.

**Response:** `200 OK` - Array of articles

---

### Create Article
**POST** `/articles`

Create a new article.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN, SPECIALIST

**Request Body:**
```json
{
  "title": "Article Title",
  "content": "Article content...",
  "category": "Mental Health"
}
```

**Response:** `200 OK` - Created article object

---

### Update Article
**PUT** `/articles/{id}`

Update article details.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN, SPECIALIST

**Request Body:** Same as Create Article

**Response:** `200 OK` - Updated article object

---

### Delete Article
**DELETE** `/articles/{id}`

Delete an article.

**Headers:** `Authorization: Bearer <token>`

**Roles:** ADMIN

**Response:** `200 OK`

---

## WebSocket Endpoints

### Connect to WebSocket
```
ws://localhost:8080/ws
```

### Send Public Message
**Destination:** `/app/chat.send`

**Payload:**
```json
{
  "content": "Message content",
  "sender": {
    "id": 1
  }
}
```

**Subscribe to:** `/topic/public`

---

### Send Private Message
**Destination:** `/app/chat.private`

**Payload:**
```json
{
  "content": "Private message",
  "sender": {
    "id": 1
  },
  "receiver": {
    "id": 2
  }
}
```

**Subscribe to:** `/queue/messages`

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error description"
}
```

### 401 Unauthorized
```json
{
  "message": "Error: Unauthorized"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Rate Limiting

Currently, there are no rate limits implemented. This should be added in production.

## Pagination

Pagination is not yet implemented. All list endpoints return all results. This should be added for production use.

## Filtering and Sorting

Basic filtering is available through category endpoints. Advanced filtering and sorting should be implemented as needed.
