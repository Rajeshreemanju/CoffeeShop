
# CoffeeShop E-Commerce — API Documentation

**Project:** CoffeeShop E-Commerce Website  
**Version:** 1.0.0  
**API Type:** REST API  
**Backend:** Node.js, Express.js  
**Database:** MySQL  
**Authentication:** JSON Web Token (JWT)  
**Frontend:** React.js, Vite, Axios  
**File Upload:** Multer

---

## 1. Overview

The CoffeeShop REST API connects the customer website and admin panel to the backend server and MySQL database.

The API supports customer registration, login, product browsing, categories, product variants, cart management, wishlist management, checkout, payments, order tracking, reviews, coupons, and administrative operations.

### Base URL

Development:

```text
http://localhost:5000/api
```

Production:

```text
https://your-domain.com/api
```

Replace these URLs with the actual server URL and port configured in the project.

### API Conventions

- Request and response format: JSON, except multipart file uploads.
- HTTP methods: GET, POST, PUT, PATCH, DELETE.
- Authentication: JWT Bearer token for protected endpoints.
- Content type: `application/json` for JSON requests.
- API version: Version 1.0.0 of the project documentation.

---

## 2. Authentication and Authorization

### 2.1 Customer Authentication

Customer authentication endpoints:

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a customer | Public |
| POST | `/auth/login` | Customer login | Public |
| GET | `/auth/me` | Get current customer | Customer |
| POST | `/auth/logout` | Log out or revoke session, if implemented | Customer |

### Register Customer

**Endpoint:** `POST /api/auth/register`

Request:

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "password": "StrongPassword123!"
}
```

Successful response — example:

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "id": 1,
    "name": "Rahul Kumar",
    "email": "rahul@example.com"
  }
}
```

Passwords must be hashed before storage. Never return the password or password hash.

### Customer Login

**Endpoint:** `POST /api/auth/login`

Request:

```json
{
  "email": "rahul@example.com",
  "password": "StrongPassword123!"
}
```

Successful response — example:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt-token>",
    "user": {
      "id": 1,
      "name": "Rahul Kumar",
      "email": "rahul@example.com"
    }
  }
}
```

The token response is an example contract. The actual authentication implementation may use secure cookies instead of returning a token in the response body.

### Get Current Customer

**Endpoint:** `GET /api/auth/me`

Header:

```http
Authorization: Bearer <jwt-token>
```

### 2.2 Admin Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/auth/login` | Admin login |
| GET | `/admin/auth/me` | Get authenticated admin |
| POST | `/admin/auth/logout` | Revoke admin session, if implemented |

Admin endpoints must require admin authentication and role-based authorization.

---

## 3. Product APIs

### Endpoint Summary

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/products` | Get products | Public |
| GET | `/products/:id` | Get product details | Public |
| POST | `/products` | Create product | Admin |
| PUT | `/products/:id` | Update product | Admin |
| DELETE | `/products/:id` | Delete or deactivate product | Admin |
| GET | `/products/:id/variants` | Get product variants | Public |
| POST | `/products/:id/variants` | Create a variant | Admin |
| PUT | `/products/variants/:variantId` | Update a variant | Admin |
| DELETE | `/products/variants/:variantId` | Delete or deactivate a variant | Admin |

### Get Products

**Endpoint:** `GET /api/products`

Optional query parameters:

| Parameter | Description | Example |
|---|---|---|
| `page` | Page number | `page=1` |
| `limit` | Results per page | `limit=12` |
| `category` | Category slug or ID | `category=coffee-beans` |
| `search` | Search term | `search=arabica` |
| `minPrice` | Minimum price | `minPrice=100` |
| `maxPrice` | Maximum price | `maxPrice=1000` |
| `sort` | Sorting option | `sort=price_asc` |
| `featured` | Featured products only | `featured=true` |

Example:

```http
GET /api/products?page=1&limit=12&search=arabica&sort=price_asc
```

Successful response — example:

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Arabica Coffee",
      "slug": "arabica-coffee",
      "description": "Premium roasted coffee",
      "image": "/uploads/products/arabica.jpg",
      "variants": [
        {
          "id": 10,
          "sku": "ARA-250",
          "variantName": "250g",
          "price": 500,
          "salePrice": 450,
          "stockQuantity": 20
        }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 1,
    "totalPages": 1
  }
}
```

### Get Product Details

**Endpoint:** `GET /api/products/:id`

Returns product information, category, available variants, images, pricing, stock availability, and approved review summaries, if implemented.

### Create Product

**Endpoint:** `POST /api/products`

Access: Admin.

Example JSON request:

```json
{
  "categoryId": 1,
  "name": "Arabica Coffee",
  "slug": "arabica-coffee",
  "description": "Premium roasted coffee",
  "status": "active",
  "isFeatured": true
}
```

### Update Product

**Endpoint:** `PUT /api/products/:id`

Access: Admin.

### Delete Product

**Endpoint:** `DELETE /api/products/:id`

Access: Admin.

Prefer deactivation or soft deletion for products referenced by historical orders.

---

## 4. Category APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/categories` | List active categories | Public |
| GET | `/categories/:id` | Get category details | Public |
| POST | `/categories` | Create category | Admin |
| PUT | `/categories/:id` | Update category | Admin |
| DELETE | `/categories/:id` | Delete or deactivate category | Admin |

### Create Category

**Endpoint:** `POST /api/categories`

Request:

```json
{
  "name": "Coffee Beans",
  "slug": "coffee-beans",
  "description": "Premium whole coffee beans",
  "status": 1,
  "displayOrder": 1
}
```

The backend must validate the category name and ensure that the slug is unique.

---

## 5. Cart APIs

Cart endpoints allow authenticated customers to view and manage their shopping cart.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cart` | Get current customer's cart |
| POST | `/cart` | Add a variant to the cart |
| PUT | `/cart/:id` | Update cart item quantity |
| DELETE | `/cart/:id` | Remove a cart item |
| DELETE | `/cart` | Clear the cart, if implemented |

All cart endpoints require customer authentication unless guest cart functionality is explicitly supported.

### Get Cart

**Endpoint:** `GET /api/cart`

Example response:

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": 1,
        "productId": 10,
        "variantId": 25,
        "name": "Arabica Coffee",
        "variantName": "250g",
        "image": "/uploads/products/arabica.jpg",
        "price": 500,
        "salePrice": 450,
        "quantity": 2,
        "lineTotal": 900
      }
    ],
    "subtotal": 900,
    "itemCount": 2
  }
}
```

### Add to Cart

**Endpoint:** `POST /api/cart`

Request:

```json
{
  "productVariantId": 25,
  "quantity": 2
}
```

The server must verify that the variant exists, is active, and has sufficient stock.

### Update Cart Quantity

**Endpoint:** `PUT /api/cart/:id`

Request:

```json
{
  "quantity": 3
}
```

The `:id` parameter identifies the cart item, not the product. Verify that the cart item belongs to the authenticated customer.

### Remove Cart Item

**Endpoint:** `DELETE /api/cart/:id`

Removes the specified cart item belonging to the authenticated customer.

---

## 6. Wishlist APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/wishlist` | Get customer wishlist |
| POST | `/wishlist` | Add product to wishlist |
| DELETE | `/wishlist/:id` | Remove wishlist item |

### Add to Wishlist

**Endpoint:** `POST /api/wishlist`

Request:

```json
{
  "productId": 10
}
```

Prevent duplicate wishlist entries for the same customer and product.

### Get Wishlist

**Endpoint:** `GET /api/wishlist`

Returns saved products, images, current pricing, and availability.

---

## 7. Address APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/addresses` | List saved addresses |
| GET | `/addresses/:id` | Get address details |
| POST | `/addresses` | Create address |
| PUT | `/addresses/:id` | Update address |
| DELETE | `/addresses/:id` | Delete address |

All endpoints require customer authentication.

### Create Address

**Endpoint:** `POST /api/addresses`

Request:

```json
{
  "recipientName": "Rahul Kumar",
  "phone": "9876543210",
  "addressLine1": "12 Main Road",
  "addressLine2": "Near City Park",
  "city": "Bengaluru",
  "state": "Karnataka",
  "postalCode": "560001",
  "country": "India",
  "addressType": "home",
  "isDefault": true
}
```

The server must validate all required fields and ensure that customers can only manage their own addresses.

---

## 8. Checkout and Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders` | Create order / initiate checkout |
| GET | `/orders` | Get current customer's orders |
| GET | `/orders/:id` | Get order details |
| POST | `/orders/:id/cancel` | Request or perform cancellation, if allowed |
| GET | `/orders/:id/tracking` | Get tracking information, if implemented |

### Create Order

**Endpoint:** `POST /api/orders`

Access: Authenticated customer.

Request:

```json
{
  "addressId": 5,
  "couponCode": "COFFEE10",
  "paymentMethod": "online",
  "customerNotes": "Please deliver in the afternoon"
}
```

The client sends product selections through the cart or a validated checkout payload. The backend must calculate prices from the database rather than trusting client-provided totals.

### Successful Order Response

```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "orderId": 101,
    "orderNumber": "CS-2026-000101",
    "subtotal": 1000,
    "discountAmount": 100,
    "shippingAmount": 50,
    "taxAmount": 0,
    "totalAmount": 950,
    "orderStatus": "pending",
    "paymentStatus": "pending"
  }
}
```

The example assumes a ₹100 discount and ₹50 shipping charge. Actual values must come from backend calculations.

### Get My Orders

**Endpoint:** `GET /api/orders`

Optional query parameters:

- `page`
- `limit`
- `status`

Returns only orders belonging to the authenticated customer.

### Get Order Details

**Endpoint:** `GET /api/orders/:id`

Returns order items, purchased prices, shipping address snapshot, payment status, and order status. Customers must not access other customers' orders.

---

## 9. Payment APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/payments/create` | Initiate a payment |
| GET | `/payments/:id` | Get payment status |
| POST | `/payments/webhook` | Process verified provider callbacks |

These routes depend on the selected payment gateway and must be adapted to its actual API.

Payment workflow:

1. Create a pending order or checkout record.
2. Initiate payment with the provider.
3. Return the required checkout information to the frontend.
4. Verify the provider's webhook signature on the server.
5. Update payment and order statuses transactionally.
6. Handle failure, cancellation, retries, and refunds.

Do not mark an order as paid based solely on a frontend success redirect.

---

## 10. Review APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products/:id/reviews` | Get approved product reviews |
| POST | `/products/:id/reviews` | Submit a review |
| PUT | `/reviews/:id` | Update an eligible review |
| DELETE | `/reviews/:id` | Delete an eligible review |

Customer review submission requires authentication.

Example request:

```json
{
  "rating": 5,
  "reviewTitle": "Excellent coffee",
  "reviewText": "Fresh aroma and great taste."
}
```

Admin review moderation:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/reviews` | List reviews |
| PATCH | `/admin/reviews/:id/status` | Approve or reject review |

---

## 11. Coupon APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/coupons/validate` | Validate coupon |
| GET | `/admin/coupons` | List coupons |
| POST | `/admin/coupons` | Create coupon |
| PUT | `/admin/coupons/:id` | Update coupon |
| DELETE | `/admin/coupons/:id` | Deactivate coupon |

### Validate Coupon

**Endpoint:** `POST /api/coupons/validate`

Request:

```json
{
  "code": "COFFEE10",
  "subtotal": 1000
}
```

The submitted subtotal is only a reference; the backend must recalculate it from valid cart items.

The response should indicate whether the coupon is valid and provide the calculated discount.

---

## 12. Admin Dashboard APIs

All admin endpoints require admin authentication and appropriate permissions.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/dashboard` | Dashboard summary |
| GET | `/admin/dashboard/sales` | Sales statistics |
| GET | `/admin/dashboard/orders` | Order statistics |
| GET | `/admin/dashboard/products` | Product statistics |

Dashboard metrics may include total orders, sales revenue, customer count, low-stock products, and pending orders.

The backend must define the calculation rules for each metric.

---

## 13. Admin Customer Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/customers` | List customers |
| GET | `/admin/customers/:id` | View customer details |
| PATCH | `/admin/customers/:id/status` | Activate or deactivate a customer |

Only authorized administrators may access customer management data. Avoid exposing password hashes, tokens, or unnecessary personal information.

---

## 14. Admin Order Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/orders` | List all orders |
| GET | `/admin/orders/:id` | View order details |
| PATCH | `/admin/orders/:id/status` | Update order status |
| GET | `/admin/orders/:id/payments` | View payment records |

### Update Order Status

**Endpoint:** `PATCH /api/admin/orders/:id/status`

Request:

```json
{
  "orderStatus": "processing"
}
```

The server must validate permitted state transitions and record important status changes.

Payment status should be updated through verified payment processing logic, not through an unrestricted admin order-status endpoint.

---

## 15. Admin Product Image Upload APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/admin/uploads/products` | Upload product image |
| POST | `/admin/uploads/categories` | Upload category image |
| POST | `/admin/uploads/banners` | Upload banner image |

Use `multipart/form-data` and Multer on the backend.

Example request field:

```text
image: <selected-file>
```

The response should contain the stored image path or URL.

Validate file size, allowed formats, actual file content, and upload permissions. Never trust the uploaded filename or MIME type alone.

---

## 16. Admin Banner APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/banners` | Get active public banners |
| GET | `/admin/banners` | List all banners |
| POST | `/admin/banners` | Create banner |
| PUT | `/admin/banners/:id` | Update banner |
| DELETE | `/admin/banners/:id` | Delete or deactivate banner |

Public banner responses should only include banners that are active and within their configured display period.

---

## 17. Admin Settings APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/settings` | Read permitted settings |
| PUT | `/admin/settings` | Update permitted settings |

Only authorized administrators may modify settings. Do not expose secret keys or database credentials through these endpoints.

---

## 18. Standard HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Request successful, no response body |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Conflict, such as duplicate SKU |
| 422 | Validation failure |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

### Standard Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "quantity",
      "message": "Quantity must be greater than zero"
    }
  ]
}
```

Production responses must not expose SQL errors, stack traces, secret keys, or internal implementation details.

---

## 19. Axios Integration

Create a reusable Axios instance in the React application.

Suggested file:

`client/src/api/axios.js`

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
```

For Bearer-token authentication, attach the token using a carefully configured Axios interceptor or the appropriate request configuration.

If authentication uses secure HttpOnly cookies, configure `withCredentials` and the server's CORS and cookie settings appropriately instead.

Example product request:

```javascript
import api from "./axios";

export const getProducts = async (params = {}) => {
  const response = await api.get("/products", { params });
  return response.data;
};
```

Example environment variable:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Only public configuration should use the `VITE_` prefix. Never place JWT signing secrets, database passwords, or payment secrets in frontend environment variables.

---

## 20. Security Requirements

- Validate all incoming data on the backend.
- Hash passwords using a suitable password-hashing library.
- Protect private endpoints using JWT authentication or the chosen secure session mechanism.
- Enforce authorization for customer and admin resources.
- Use parameterized queries for MySQL.
- Rate-limit authentication and sensitive endpoints.
- Configure CORS for trusted origins.
- Use HTTPS in production.
- Verify payment provider signatures.
- Validate uploaded files and restrict upload access.
- Use database transactions for order creation and inventory updates.
- Avoid exposing sensitive customer information.
- Keep secrets in server-side environment variables.

---

## 21. Development Roadmap Alignment

### Phase 1 — Backend and Database
- Configure Express and MySQL.
- Implement authentication.
- Create database tables.
- Implement product and category APIs.

### Phase 2 — Admin Panel
- Admin authentication.
- Product and category CRUD.
- Product variant management.
- Image uploads.

### Phase 3 — Customer Website
- Product browsing and search.
- Cart and wishlist.
- Customer profile and addresses.

### Phase 4 — Checkout and Orders
- Checkout validation.
- Coupon processing.
- Payment gateway integration.
- Order history and tracking.

### Phase 5 — Deployment and Testing
- API validation and authorization testing.
- Payment and order workflow testing.
- Performance optimization.
- Production deployment and monitoring.

---

## 22. Document Status

**File:** `API-Documentation.md`  
**Project:** CoffeeShop E-Commerce Website  
**Version:** 1.0.0  
**Status:** Proposed API contract, pending validation against implemented Express routes.

**Note:** These endpoints describe the intended API design based on the project requirements. They are not confirmation that every route has already been implemented. Update this document whenever routes, request schemas, response formats, or authorization rules change.