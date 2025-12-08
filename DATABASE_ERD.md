# Database Schema & ERD - Herotopia

## Entity Relationship Diagram

```
┌─────────────────────┐
│       USERS         │
├─────────────────────┤
│ PK id               │
│    username (UNIQUE)│
│    email (UNIQUE)   │
│    password         │
│    role (ENUM)      │
│    bio              │
│    photo_url        │
│    green_points     │
│    created_at       │
└─────────────────────┘
         │
         │ 1:1
         ▼
┌─────────────────────┐
│ SPECIALIST_PROFILES │
├─────────────────────┤
│ PK id               │
│ FK user_id          │
│    specialization   │
│    credentials      │
│    availability     │
└─────────────────────┘

┌─────────────────────┐
│      PRODUCTS       │
├─────────────────────┤
│ PK id               │
│ FK seller_id        │
│    name             │
│    description      │
│    price            │
│    image_url        │
│    category         │
│    is_approved      │
│    created_at       │
└─────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────┐
│      REVIEWS        │
├─────────────────────┤
│ PK id               │
│ FK user_id          │
│ FK product_id       │
│    rating           │
│    comment          │
│    created_at       │
└─────────────────────┘

┌─────────────────────┐
│       ORDERS        │
├─────────────────────┤
│ PK id               │
│ FK buyer_id         │
│    total_amount     │
│    status (ENUM)    │
│    created_at       │
└─────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────┐
│    ORDER_ITEMS      │
├─────────────────────┤
│ PK id               │
│ FK order_id         │
│ FK product_id       │
│    quantity         │
│    price            │
└─────────────────────┘

┌─────────────────────┐
│ DISCUSSION_GROUPS   │
├─────────────────────┤
│ PK id               │
│    name             │
│    description      │
│    is_private       │
│ FK created_by       │
│    created_at       │
└─────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────┐
│       POSTS         │
├─────────────────────┤
│ PK id               │
│ FK user_id          │
│ FK group_id         │
│    content          │
│    image_url        │
│    likes_count      │
│    created_at       │
└─────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────┐
│      COMMENTS       │
├─────────────────────┤
│ PK id               │
│ FK post_id          │
│ FK user_id          │
│    content          │
│    created_at       │
└─────────────────────┘

┌─────────────────────┐
│      MESSAGES       │
├─────────────────────┤
│ PK id               │
│ FK sender_id        │
│ FK receiver_id      │
│ FK group_id         │
│    content          │
│    is_read          │
│    created_at       │
└─────────────────────┘

┌─────────────────────┐
│    INITIATIVES      │
├─────────────────────┤
│ PK id               │
│ FK organizer_id     │
│    title            │
│    description      │
│    location         │
│    date_time        │
│    green_points_    │
│      reward         │
│    created_at       │
└─────────────────────┘
         │
         │ N:M
         ▼
┌─────────────────────┐
│ INITIATIVE_         │
│   PARTICIPANTS      │
├─────────────────────┤
│ PK initiative_id    │
│ PK user_id          │
│    joined_at        │
└─────────────────────┘

┌─────────────────────┐
│      ARTICLES       │
├─────────────────────┤
│ PK id               │
│ FK author_id        │
│    title            │
│    content          │
│    category         │
│    created_at       │
└─────────────────────┘

┌─────────────────────┐
│      REPORTS        │
├─────────────────────┤
│ PK id               │
│ FK reporter_id      │
│    target_type      │
│    target_id        │
│    reason           │
│    status (ENUM)    │
│    created_at       │
└─────────────────────┘

┌─────────────────────┐
│   NOTIFICATIONS     │
├─────────────────────┤
│ PK id               │
│ FK user_id          │
│    message          │
│    is_read          │
│    created_at       │
└─────────────────────┘
```

## Table Descriptions

### USERS
Core user table containing authentication and profile information.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Unique user identifier
- `username` (VARCHAR(50), UNIQUE, NOT NULL): User's login name
- `email` (VARCHAR(100), UNIQUE, NOT NULL): User's email address
- `password` (VARCHAR(255), NOT NULL): Encrypted password (BCrypt)
- `role` (ENUM, NOT NULL): User role (USER, SELLER, SPECIALIST, ADMIN)
- `bio` (TEXT): User biography
- `photo_url` (VARCHAR(255)): Profile photo URL
- `green_points` (INT, DEFAULT 0): Environmental points earned
- `created_at` (TIMESTAMP): Account creation timestamp

**Relationships:**
- 1:1 with SPECIALIST_PROFILES (optional)
- 1:N with PRODUCTS (as seller)
- 1:N with ORDERS (as buyer)
- 1:N with POSTS
- 1:N with COMMENTS
- 1:N with MESSAGES (as sender/receiver)
- 1:N with INITIATIVES (as organizer)
- N:M with INITIATIVES (as participant)
- 1:N with ARTICLES (as author)
- 1:N with REPORTS (as reporter)
- 1:N with NOTIFICATIONS

---

### SPECIALIST_PROFILES
Extended profile information for specialist users.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Profile identifier
- `user_id` (BIGINT, FK, NOT NULL): Reference to USERS
- `specialization` (VARCHAR(100)): Area of expertise
- `credentials` (TEXT): Professional credentials
- `availability` (TEXT): Availability schedule

**Relationships:**
- N:1 with USERS

---

### PRODUCTS
Eco-friendly products in the marketplace.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Product identifier
- `seller_id` (BIGINT, FK, NOT NULL): Reference to USERS (seller)
- `name` (VARCHAR(255), NOT NULL): Product name
- `description` (TEXT): Product description
- `price` (DECIMAL(10,2), NOT NULL): Product price
- `image_url` (VARCHAR(255)): Product image URL
- `category` (VARCHAR(100)): Product category
- `is_approved` (BOOLEAN, DEFAULT FALSE): Admin approval status
- `created_at` (TIMESTAMP): Creation timestamp

**Relationships:**
- N:1 with USERS (seller)
- 1:N with REVIEWS
- 1:N with ORDER_ITEMS

---

### ORDERS
Customer orders from the marketplace.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Order identifier
- `buyer_id` (BIGINT, FK, NOT NULL): Reference to USERS (buyer)
- `total_amount` (DECIMAL(10,2), NOT NULL): Total order amount
- `status` (ENUM, DEFAULT 'PENDING'): Order status (PENDING, SHIPPED, DELIVERED, CANCELLED)
- `created_at` (TIMESTAMP): Order creation timestamp

**Relationships:**
- N:1 with USERS (buyer)
- 1:N with ORDER_ITEMS

---

### ORDER_ITEMS
Individual items within an order.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Item identifier
- `order_id` (BIGINT, FK, NOT NULL): Reference to ORDERS
- `product_id` (BIGINT, FK, NOT NULL): Reference to PRODUCTS
- `quantity` (INT, NOT NULL): Quantity ordered
- `price` (DECIMAL(10,2), NOT NULL): Price at time of order

**Relationships:**
- N:1 with ORDERS
- N:1 with PRODUCTS

---

### REVIEWS
Product reviews and ratings.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Review identifier
- `user_id` (BIGINT, FK, NOT NULL): Reference to USERS
- `product_id` (BIGINT, FK, NOT NULL): Reference to PRODUCTS
- `rating` (INT, CHECK 1-5): Star rating
- `comment` (TEXT): Review text
- `created_at` (TIMESTAMP): Review timestamp

**Relationships:**
- N:1 with USERS
- N:1 with PRODUCTS

---

### DISCUSSION_GROUPS
Forum discussion groups.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Group identifier
- `name` (VARCHAR(100), NOT NULL): Group name
- `description` (TEXT): Group description
- `is_private` (BOOLEAN, DEFAULT FALSE): Privacy setting
- `created_by` (BIGINT, FK, NOT NULL): Reference to USERS (creator)
- `created_at` (TIMESTAMP): Creation timestamp

**Relationships:**
- N:1 with USERS (creator)
- 1:N with POSTS
- 1:N with MESSAGES

---

### POSTS
Forum posts and discussions.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Post identifier
- `user_id` (BIGINT, FK, NOT NULL): Reference to USERS (author)
- `group_id` (BIGINT, FK): Reference to DISCUSSION_GROUPS (optional)
- `content` (TEXT, NOT NULL): Post content
- `image_url` (VARCHAR(255)): Attached image URL
- `likes_count` (INT, DEFAULT 0): Number of likes
- `created_at` (TIMESTAMP): Post timestamp

**Relationships:**
- N:1 with USERS
- N:1 with DISCUSSION_GROUPS (optional)
- 1:N with COMMENTS

---

### COMMENTS
Comments on posts.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Comment identifier
- `post_id` (BIGINT, FK, NOT NULL): Reference to POSTS
- `user_id` (BIGINT, FK, NOT NULL): Reference to USERS (author)
- `content` (TEXT, NOT NULL): Comment content
- `created_at` (TIMESTAMP): Comment timestamp

**Relationships:**
- N:1 with POSTS
- N:1 with USERS

---

### MESSAGES
Chat messages (private and group).

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Message identifier
- `sender_id` (BIGINT, FK, NOT NULL): Reference to USERS (sender)
- `receiver_id` (BIGINT, FK): Reference to USERS (receiver, for private messages)
- `group_id` (BIGINT, FK): Reference to DISCUSSION_GROUPS (for group messages)
- `content` (TEXT, NOT NULL): Message content
- `is_read` (BOOLEAN, DEFAULT FALSE): Read status
- `created_at` (TIMESTAMP): Message timestamp

**Relationships:**
- N:1 with USERS (sender)
- N:1 with USERS (receiver, optional)
- N:1 with DISCUSSION_GROUPS (optional)

---

### INITIATIVES
Environmental initiatives and events.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Initiative identifier
- `organizer_id` (BIGINT, FK, NOT NULL): Reference to USERS (organizer)
- `title` (VARCHAR(255), NOT NULL): Initiative title
- `description` (TEXT): Initiative description
- `location` (VARCHAR(255)): Event location
- `date_time` (DATETIME): Event date and time
- `green_points_reward` (INT, DEFAULT 0): Points awarded for participation
- `created_at` (TIMESTAMP): Creation timestamp

**Relationships:**
- N:1 with USERS (organizer)
- N:M with USERS (participants through INITIATIVE_PARTICIPANTS)

---

### INITIATIVE_PARTICIPANTS
Junction table for initiative participation.

**Columns:**
- `initiative_id` (BIGINT, PK, FK): Reference to INITIATIVES
- `user_id` (BIGINT, PK, FK): Reference to USERS
- `joined_at` (TIMESTAMP): Join timestamp

**Relationships:**
- N:1 with INITIATIVES
- N:1 with USERS

---

### ARTICLES
Educational articles and guides.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Article identifier
- `author_id` (BIGINT, FK, NOT NULL): Reference to USERS (author)
- `title` (VARCHAR(255), NOT NULL): Article title
- `content` (TEXT, NOT NULL): Article content
- `category` (VARCHAR(100)): Article category
- `created_at` (TIMESTAMP): Publication timestamp

**Relationships:**
- N:1 with USERS (author)

---

### REPORTS
Content moderation reports.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Report identifier
- `reporter_id` (BIGINT, FK, NOT NULL): Reference to USERS (reporter)
- `target_type` (ENUM, NOT NULL): Type of reported content (POST, COMMENT, PRODUCT, USER)
- `target_id` (BIGINT, NOT NULL): ID of reported content
- `reason` (TEXT, NOT NULL): Report reason
- `status` (ENUM, DEFAULT 'PENDING'): Report status (PENDING, RESOLVED, DISMISSED)
- `created_at` (TIMESTAMP): Report timestamp

**Relationships:**
- N:1 with USERS (reporter)

---

### NOTIFICATIONS
User notifications.

**Columns:**
- `id` (BIGINT, PK, AUTO_INCREMENT): Notification identifier
- `user_id` (BIGINT, FK, NOT NULL): Reference to USERS
- `message` (VARCHAR(255), NOT NULL): Notification message
- `is_read` (BOOLEAN, DEFAULT FALSE): Read status
- `created_at` (TIMESTAMP): Notification timestamp

**Relationships:**
- N:1 with USERS

---

## Indexes

### Performance Indexes
```sql
-- Users
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);

-- Products
CREATE INDEX idx_products_seller ON products(seller_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_approved ON products(is_approved);

-- Posts
CREATE INDEX idx_posts_user ON posts(user_id);
CREATE INDEX idx_posts_group ON posts(group_id);

-- Messages
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_group ON messages(group_id);

-- Initiatives
CREATE INDEX idx_initiatives_organizer ON initiatives(organizer_id);
CREATE INDEX idx_initiatives_datetime ON initiatives(date_time);
```

---

## Data Integrity Rules

1. **Cascading Deletes:**
   - Deleting a user cascades to their specialist profile
   - Deleting a post cascades to its comments
   - Deleting an order cascades to its order items

2. **Constraints:**
   - Review ratings must be between 1 and 5
   - Usernames and emails must be unique
   - Passwords must be encrypted (BCrypt)
   - Green points cannot be negative

3. **Business Rules:**
   - Products must be approved before appearing in marketplace
   - Users earn green points when joining initiatives
   - Only ADMIN users can approve products
   - Only ADMIN users can create initiatives

---

## Database Size Estimates

Based on 10,000 active users:

- **USERS**: ~10,000 rows (~2 MB)
- **PRODUCTS**: ~5,000 rows (~5 MB)
- **POSTS**: ~50,000 rows (~50 MB)
- **COMMENTS**: ~100,000 rows (~100 MB)
- **MESSAGES**: ~500,000 rows (~500 MB)
- **INITIATIVES**: ~1,000 rows (~1 MB)
- **ARTICLES**: ~500 rows (~5 MB)

**Total Estimated Size**: ~700 MB (excluding images)

---

## Backup Strategy

1. **Daily full backups** at 2:00 AM
2. **Hourly incremental backups** during business hours
3. **30-day retention** for daily backups
4. **7-day retention** for hourly backups
5. **Off-site backup** replication

---

## Migration Scripts

For schema updates, use versioned migration scripts:
- `V1__initial_schema.sql`
- `V2__add_notifications.sql`
- etc.

Use tools like Flyway or Liquibase for automated migrations.
