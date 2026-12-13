# CoffeeShop E-Commerce — Database Design

**Project Name:** CoffeeShop  
**Version:** 1.0.0  
**Database:** MySQL  
**Backend:** Node.js, Express.js  
**Authentication:** JWT

---

## 1. Database Overview

The CoffeeShop database supports a single-page eCommerce website with customer authentication, product browsing, product variants, shopping cart, wishlist, address management, checkout, orders, reviews, coupons, and administration.

The database is designed to support the following modules:

- Customer accounts and authentication
- Product categories and product management
- Product variants, pricing, and inventory
- Shopping cart and wishlist
- Customer addresses
- Order processing and order items
- Product reviews
- Discount coupons
- Admin dashboard and settings
- Product image uploads and banners

## 2. Database Naming Conventions

- Use lowercase `snake_case` for table and column names.
- Use `BIGINT UNSIGNED AUTO_INCREMENT` for primary keys.
- Use foreign keys to maintain relationships.
- Use `DECIMAL(10,2)` for prices and monetary values.
- Use `DATETIME` for timestamps.
- Store password hashes, never plaintext passwords.
- Store image paths rather than image binary data.
- Use transactions for order creation and inventory updates.
- Add indexes to columns frequently used for searches and joins.

## 3. Database Tables

### 3.1 `users`

Stores customer registration and account details.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| name | VARCHAR(150) | NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| phone | VARCHAR(20) | NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| status | ENUM('active','inactive','blocked') | DEFAULT 'active' |
| email_verified_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Registration, login, customer profile, and order ownership.

JWTs should identify the authenticated user. Do not store plaintext passwords or expose password hashes through API responses.

### 3.2 `admins`

Stores accounts permitted to access the admin panel.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| name | VARCHAR(150) | NOT NULL |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| role | ENUM('super_admin','admin','staff') | DEFAULT 'staff' |
| status | ENUM('active','inactive') | DEFAULT 'active' |
| last_login_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Admin login, role-based authorization, and administrative access.

### 3.3 `categories`

Stores product categories.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| name | VARCHAR(150) | NOT NULL |
| slug | VARCHAR(180) | UNIQUE, NOT NULL |
| description | TEXT | NULL |
| image | VARCHAR(255) | NULL |
| status | TINYINT(1) | DEFAULT 1 |
| display_order | INT | DEFAULT 0 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Display categories on the homepage, category listing pages, and product filters.

### 3.4 `products`

Stores general product information.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| category_id | BIGINT UNSIGNED | FK → categories.id |
| name | VARCHAR(200) | NOT NULL |
| slug | VARCHAR(220) | UNIQUE, NOT NULL |
| description | TEXT | NULL |
| short_description | VARCHAR(500) | NULL |
| image | VARCHAR(255) | NULL |
| status | ENUM('draft','active','inactive') | DEFAULT 'draft' |
| is_featured | TINYINT(1) | DEFAULT 0 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Store product details used by the homepage, product listing, search, and product detail pages.

A product may have multiple variants. Stock and variant-specific pricing are maintained in `product_variants`.

### 3.5 `product_variants`

Stores purchasable versions of products, such as different weights, sizes, or packaging options.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| product_id | BIGINT UNSIGNED | FK → products.id |
| sku | VARCHAR(100) | UNIQUE, NOT NULL |
| variant_name | VARCHAR(150) | NOT NULL |
| attributes | JSON | NULL |
| price | DECIMAL(10,2) | NOT NULL |
| sale_price | DECIMAL(10,2) | NULL |
| stock_quantity | INT UNSIGNED | DEFAULT 0 |
| image | VARCHAR(255) | NULL |
| status | ENUM('active','inactive') | DEFAULT 'active' |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Example variant attributes:**

```json
{
  "weight": "250g",
  "roast": "Medium"
}
```

**Purpose:** Support multiple purchasable variants with individual SKUs, prices, images, and inventory.

The backend must validate that `sale_price` is appropriate relative to `price` and must never trust prices supplied by the frontend.

### 3.6 `product_images`

Stores additional images for products.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| product_id | BIGINT UNSIGNED | FK → products.id |
| image_path | VARCHAR(255) | NOT NULL |
| alt_text | VARCHAR(255) | NULL |
| display_order | INT | DEFAULT 0 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Product image galleries and admin image management using Multer uploads.

### 3.7 `cart`

Stores customer shopping carts.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| user_id | BIGINT UNSIGNED | FK → users.id, UNIQUE |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Maintain one active persistent cart per registered customer.

For guest shopping, add a secure guest-session identifier or keep the cart in the frontend until login, depending on the intended behavior.

### 3.8 `cart_items`

Stores the individual variants added to a cart.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| cart_id | BIGINT UNSIGNED | FK → cart.id |
| product_variant_id | BIGINT UNSIGNED | FK → product_variants.id |
| quantity | INT UNSIGNED | NOT NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

Add a unique constraint on `(cart_id, product_variant_id)` to prevent duplicate rows for the same variant in a cart.

**Purpose:** Add, update, remove, and retrieve cart items.

Cart totals should be calculated by the backend using current valid prices.

### 3.9 `wishlist`

Stores products saved by customers.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| user_id | BIGINT UNSIGNED | FK → users.id |
| product_id | BIGINT UNSIGNED | FK → products.id |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

Add a unique constraint on `(user_id, product_id)`.

**Purpose:** Allow customers to add or remove products from their wishlist.

### 3.10 `addresses`

Stores customer delivery and billing addresses.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| user_id | BIGINT UNSIGNED | FK → users.id |
| recipient_name | VARCHAR(150) | NOT NULL |
| phone | VARCHAR(20) | NOT NULL |
| address_line1 | VARCHAR(255) | NOT NULL |
| address_line2 | VARCHAR(255) | NULL |
| city | VARCHAR(100) | NOT NULL |
| state | VARCHAR(100) | NOT NULL |
| postal_code | VARCHAR(20) | NOT NULL |
| country | VARCHAR(100) | NOT NULL |
| address_type | ENUM('home','work','other') | DEFAULT 'home' |
| is_default | TINYINT(1) | DEFAULT 0 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Manage saved customer addresses for checkout.

### 3.11 `orders`

Stores the main order record.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| order_number | VARCHAR(50) | UNIQUE, NOT NULL |
| user_id | BIGINT UNSIGNED | FK → users.id |
| address_id | BIGINT UNSIGNED | FK → addresses.id, NULL |
| subtotal | DECIMAL(10,2) | NOT NULL |
| discount_amount | DECIMAL(10,2) | DEFAULT 0 |
| tax_amount | DECIMAL(10,2) | DEFAULT 0 |
| shipping_amount | DECIMAL(10,2) | DEFAULT 0 |
| total_amount | DECIMAL(10,2) | NOT NULL |
| coupon_id | BIGINT UNSIGNED | FK → coupons.id, NULL |
| order_status | ENUM | See below |
| payment_status | ENUM | See below |
| payment_method | VARCHAR(50) | NULL |
| shipping_address_snapshot | JSON | NOT NULL |
| customer_notes | TEXT | NULL |
| placed_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

Recommended `order_status` values:

- `pending`
- `confirmed`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

Recommended `payment_status` values:

- `pending`
- `paid`
- `failed`
- `refunded`
- `partially_refunded`

**Purpose:** Manage checkout, order success, order history, and order tracking.

The shipping address snapshot preserves the address used when the order was placed, even if the customer later edits their saved address.

### 3.12 `order_items`

Stores each product variant purchased in an order.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| order_id | BIGINT UNSIGNED | FK → orders.id |
| product_variant_id | BIGINT UNSIGNED | FK → product_variants.id, NULL |
| product_name | VARCHAR(200) | NOT NULL |
| variant_name | VARCHAR(150) | NULL |
| sku | VARCHAR(100) | NULL |
| unit_price | DECIMAL(10,2) | NOT NULL |
| quantity | INT UNSIGNED | NOT NULL |
| line_total | DECIMAL(10,2) | NOT NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Preserve the purchased product details, quantities, and prices for order history and reporting.

Order item records should retain their historical values even if a product or variant is later updated or removed.

### 3.13 `payments`

Stores payment transaction records for online payment and other supported payment methods.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| order_id | BIGINT UNSIGNED | FK → orders.id |
| payment_provider | VARCHAR(100) | NULL |
| transaction_reference | VARCHAR(255) | NULL |
| amount | DECIMAL(10,2) | NOT NULL |
| payment_method | VARCHAR(50) | NOT NULL |
| status | ENUM('pending','successful','failed','refunded') | DEFAULT 'pending' |
| paid_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Track payment attempts and provider transaction references.

Never store raw card numbers or CVVs. Verify payment gateway callbacks and signatures on the backend before confirming payment.

### 3.14 `reviews`

Stores customer product ratings and reviews.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| user_id | BIGINT UNSIGNED | FK → users.id |
| product_id | BIGINT UNSIGNED | FK → products.id |
| rating | TINYINT UNSIGNED | NOT NULL |
| review_title | VARCHAR(200) | NULL |
| review_text | TEXT | NULL |
| status | ENUM('pending','approved','rejected') | DEFAULT 'pending' |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

Ratings must be validated to be between 1 and 5.

### 3.15 `coupons`

Stores discount coupons.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| code | VARCHAR(100) | UNIQUE, NOT NULL |
| description | VARCHAR(255) | NULL |
| discount_type | ENUM('percentage','fixed') | NOT NULL |
| discount_value | DECIMAL(10,2) | NOT NULL |
| minimum_order_amount | DECIMAL(10,2) | DEFAULT 0 |
| maximum_discount | DECIMAL(10,2) | NULL |
| usage_limit | INT UNSIGNED | NULL |
| per_user_limit | INT UNSIGNED | NULL |
| starts_at | DATETIME | NULL |
| expires_at | DATETIME | NULL |
| status | TINYINT(1) | DEFAULT 1 |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Support promotional discounts during checkout.

Validate coupon dates, status, minimum order amount, usage limits, and discount caps on the backend.

### 3.16 `coupon_usages`

Tracks coupon usage by customers.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| coupon_id | BIGINT UNSIGNED | FK → coupons.id |
| user_id | BIGINT UNSIGNED | FK → users.id |
| order_id | BIGINT UNSIGNED | FK → orders.id |
| discount_amount | DECIMAL(10,2) | NOT NULL |
| used_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |

**Purpose:** Enforce coupon usage limits and generate discount reports.

### 3.17 `banners`

Stores homepage and promotional banners managed by administrators.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| title | VARCHAR(200) | NOT NULL |
| subtitle | VARCHAR(255) | NULL |
| image_path | VARCHAR(255) | NOT NULL |
| link_url | VARCHAR(255) | NULL |
| display_order | INT | DEFAULT 0 |
| status | TINYINT(1) | DEFAULT 1 |
| starts_at | DATETIME | NULL |
| ends_at | DATETIME | NULL |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP |
| updated_at | DATETIME | Auto-update timestamp |

### 3.18 `settings`

Stores configurable website settings.

| Column | Data Type | Constraints |
|---|---|---|
| id | BIGINT UNSIGNED | PK, AUTO_INCREMENT |
| setting_key | VARCHAR(150) | UNIQUE, NOT NULL |
| setting_value | TEXT | NULL |
| updated_at | DATETIME | Auto-update timestamp |

**Purpose:** Store configurable settings such as store name, contact information, currency, shipping configuration, and other non-secret preferences.

Sensitive credentials and payment secrets must be stored in environment variables or a suitable secret manager, not in general website settings.

---

## 4. Entity Relationships

| Parent Table | Child Table | Relationship |
|---|---|---|
| categories | products | One-to-many |
| products | product_variants | One-to-many |
| products | product_images | One-to-many |
| users | cart | One-to-one |
| cart | cart_items | One-to-many |
| product_variants | cart_items | One-to-many |
| users | wishlist | One-to-many |
| products | wishlist | One-to-many |
| users | addresses | One-to-many |
| users | orders | One-to-many |
| orders | order_items | One-to-many |
| product_variants | order_items | One-to-many |
| orders | payments | One-to-many |
| users | reviews | One-to-many |
| products | reviews | One-to-many |
| coupons | orders | One-to-many |
| coupons | coupon_usages | One-to-many |
| users | coupon_usages | One-to-many |
| orders | coupon_usages | One-to-one or one-to-many, according to the coupon policy |

## 5. Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o| CART : owns
    USERS ||--o{ WISHLIST : saves
    USERS ||--o{ ADDRESSES : has
    USERS ||--o{ ORDERS : places
    USERS ||--o{ REVIEWS : writes

    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_IMAGES : has
    PRODUCTS ||--o{ WISHLIST : appears_in
    PRODUCTS ||--o{ REVIEWS : receives

    CART ||--o{ CART_ITEMS : contains
    PRODUCT_VARIANTS ||--o{ CART_ITEMS : selected_as

    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCT_VARIANTS o|--o{ ORDER_ITEMS : references
    ORDERS ||--o{ PAYMENTS : has
    COUPONS o|--o{ ORDERS : applied_to
    COUPONS ||--o{ COUPON_USAGES : tracks
    USERS ||--o{ COUPON_USAGES : redeems
    ORDERS ||--o{ COUPON_USAGES : records
```

## 6. Important Indexes and Constraints

Create indexes for commonly searched or joined columns:

- `users.email` — unique
- `admins.email` — unique
- `categories.slug` — unique
- `products.slug` — unique
- `products.category_id` — index
- `product_variants.product_id` — index
- `product_variants.sku` — unique
- `cart.user_id` — unique
- `cart_items(cart_id, product_variant_id)` — unique
- `wishlist(user_id, product_id)` — unique
- `orders.order_number` — unique
- `orders.user_id` — index
- `orders.order_status` — index
- `orders.payment_status` — index
- `order_items.order_id` — index
- `reviews(product_id, status)` — index
- `coupons.code` — unique

Use InnoDB tables to support foreign keys and transactions.

## 7. Order Processing Workflow

1. Customer signs in or continues as a supported guest.
2. Customer adds product variants to the cart.
3. Backend retrieves current prices, availability, and stock.
4. Customer selects or enters a delivery address.
5. Backend validates the coupon, if supplied.
6. Backend calculates subtotal, discount, shipping, taxes, and final total.
7. Backend creates the order and its order items inside a database transaction.
8. Stock is reserved or decremented according to the inventory strategy.
9. Payment is processed through the configured gateway.
10. The verified payment result updates the payment and order statuses.
11. The customer can view the order in My Orders and follow its status.

Payment failure, cancellation, and stock restoration must be handled explicitly.

## 8. Security and Data Integrity

- Hash passwords using a suitable password-hashing library.
- Authenticate protected API routes using JWT and enforce authorization.
- Validate request bodies and query parameters.
- Use parameterized SQL queries to prevent SQL injection.
- Validate image uploads by file type, size, and content.
- Never trust prices, discounts, totals, or stock values supplied by React.
- Use transactions for order creation and inventory updates.
- Verify payment provider webhooks before marking orders as paid.
- Restrict customer access to their own cart, addresses, and orders.
- Apply appropriate foreign-key deletion rules to preserve order history.
- Avoid storing sensitive payment credentials in the database.

## 9. Database Implementation Notes

1. Create the database and tables in dependency order.
2. Create parent tables before their dependent tables.
3. Define primary keys, foreign keys, unique constraints, and indexes.
4. Add development seed data for categories, products, and variants.
5. Configure the database connection through backend environment variables.
6. Test cart operations, checkout, coupon validation, and order creation.
7. Verify stock consistency under concurrent purchases.
8. Back up the database before schema changes or deployment.

## 10. Scope and Future Enhancements

The main schema supports the currently documented modules. Additional tables may be introduced if requirements expand to include:

- Email verification tokens
- Password reset tokens
- Refresh-token/session management
- Order status history
- Product attributes and reusable variant options
- Shipping and tracking events
- Refunds
- Notifications
- Audit logs
- Sales analytics and reporting

## 11. Document Status

**Document:** Database-Design.md  
**Project:** CoffeeShop E-Commerce Website  
**Version:** 1.0.0  
**Database:** MySQL  
**Status:** Proposed database design, pending validation against the implemented schema.
