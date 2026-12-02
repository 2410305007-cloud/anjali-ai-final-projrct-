# 🏋️ IronForge Athletics — Full-Stack E-Commerce Platform

> **Forge Your Strength. Define Your Legacy.**

A full-stack gym e-commerce web application for selling premium gym equipment, supplements, apparel, cardio gear, and recovery products — built with **React (Vite)** on the frontend and **Node.js, Express, MySQL, and Stripe** on the backend.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?logo=stripe&logoColor=white)

---

## ✨ Features

### Storefront (React + Vite)
- **Home Page** — Animated hero section, live stat counters, category cards, featured products, and customer testimonials
- **Product Catalog** — Browse, search, filter by category and price range, sort (`price_asc`, `price_desc`, `rating_desc`, `createdAt_desc`), and paginate
- **Product Details & Reviews** — Product stock status, quantity selector, wishlist toggle, and authenticated customer ratings & reviews
- **Persistent Shopping Cart** — Synced with the MySQL backend, quantity controls, shipping calculation, and one-click order placement
- **User Accounts & Orders** — JWT authentication (register, login, profile editing, password change), protected routes, order history, order details, and pending order cancellation
- **Wishlist** — Save and manage favorite products

### Backend API (Node.js + Express + MySQL)
- **JWT Authentication & Role Guards** — `bcryptjs` password hashing, token verification (`protect`), and admin authorization (`admin`), plus forgot/reset password flow
- **Transactional Orders** — Creates orders and order items inside a MySQL transaction with stock validation and automatic stock deduction
- **Stripe Integration** — PaymentIntent creation, confirmation, and raw-body webhook handling
- **Email Notifications** — Nodemailer SMTP templates for welcome emails, password resets, and order confirmations
- **Auto-Initialized Database** — Automatically creates all 9 MySQL tables and seeds 6 default product categories on startup
- **Security Middleware** — `helmet`, `cors`, `express-rate-limit` (100 requests / 15 min on `/api/`), and `express-validator`

---

## 🗂️ Project Structure

```text
anjali-ai-final-projrct-/
├── backend/                        # Node.js + Express REST API
│   ├── config/
│   │   ├── db.js                   # MySQL connection pool (mysql2/promise)
│   │   └── email.js                # Nodemailer SMTP transporter
│   ├── controllers/                # Business logic (auth, product, cart, order, wishlist, review, payment, admin)
│   ├── middleware/
│   │   ├── auth.js                 # JWT protect middleware
│   │   ├── admin.js                # Admin role guard
│   │   ├── errorHandler.js         # Global error handler
│   │   └── index.js
│   ├── models/
│   │   └── index.js                # initDB(): creates 9 tables & seeds 6 categories
│   ├── routes/                     # Express routers for all 8 API modules
│   ├── uploads/                    # Static directory served at /uploads
│   ├── utils/
│   │   ├── generateToken.js        # JWT helper
│   │   └── sendEmail.js            # Email sender & HTML templates
│   ├── .env.example                # Environment variable template
│   ├── package.json
│   ├── README.md                   # Backend-specific docs
│   └── server.js                   # Express server entry point
├── frontend/                       # React 18 + Vite SPA
│   ├── src/
│   │   ├── components/             # Navbar, Footer, ProductCard, ProtectedRoute
│   │   ├── context/                # AuthContext, CartContext
│   │   ├── pages/                  # Home, Products, ProductDetail, Cart, Login, Register, Profile, Orders, OrderDetail, Wishlist
│   │   ├── utils/
│   │   │   └── api.js              # Axios client with Bearer token & 401 handling
│   │   ├── App.jsx                 # React Router configuration
│   │   ├── index.css               # Global dark-theme styles
│   │   └── main.jsx                # App entry point & Toast notifications
│   ├── index.html
│   ├── package.json
│   └── vite.config.js              # Dev server on port 3000 with /api proxy -> localhost:5000
├── index.html                      # Standalone static landing page
├── .gitignore
└── README.md
```

---

## 🗄️ Database Schema

On startup, `initDB()` in `backend/models/index.js` creates **9 MySQL tables** if they do not exist and seeds 6 default categories (`weights`, `bands`, `supplements`, `apparel`, `cardio`, `recovery`):

| Table | Purpose |
|-------|---------|
| `users` | Accounts, roles (`user`, `admin`), profile info, password reset tokens |
| `categories` | Product categories with slug and emoji icon |
| `products` | Product catalog, pricing, discounts, stock, JSON images, rating metrics |
| `cart` | User shopping cart items (unique per `user_id` + `product_id`) |
| `orders` | Customer orders, order/payment status, Stripe payment ID, shipping address |
| `order_items` | Line items linking `orders` and `products` |
| `wishlist` | Saved products per user |
| `reviews` | Ratings (1–5) and comments (one review per user per product) |
| `newsletter` | Newsletter subscriber emails |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **MySQL** 8+
- **Stripe** account (optional, required for payment endpoints)
- **Gmail App Password** (optional, required for SMTP emails)

### 1. Clone the Repository

```bash
git clone https://github.com/2410305007-cloud/anjali-ai-final-projrct-.git
cd anjali-ai-final-projrct-
```

### 2. Create the MySQL Database

```sql
CREATE DATABASE ironforge_db;
```

> Tables and default categories are created automatically when the backend starts.

### 3. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`:

- **macOS / Linux:** `cp .env.example .env`
- **Windows (PowerShell):** `Copy-Item .env.example .env`

Edit `backend/.env` with your MySQL credentials, JWT secret, email credentials, and Stripe keys, then start the API server:

```bash
# Development (nodemon)
npm run dev

# Production
npm start
```

The backend runs at `http://localhost:5000` (health check: `GET http://localhost:5000/api/health`).

### 4. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The React frontend runs at `http://localhost:3000` and proxies `/api/*` requests to `http://localhost:5000`.

To create a production build of the frontend:

```bash
cd frontend
npm run build
```

---

## 🔧 Environment Variables

Defined in `backend/.env.example`:

| Variable | Default / Example | Description |
|----------|-------------------|-------------|
| `PORT` | `5000` | Express server port |
| `DB_HOST` | `localhost` | MySQL host (do not put your frontend URL here) |
| `DB_PORT` | `3306` | MySQL port |
| `DB_USER` | `root` | MySQL username |
| `DB_PASSWORD` | `yourpassword` | MySQL password |
| `DB_NAME` | `ironforge_db` | MySQL database name |
| `DB_SSL` | `false` | Set `true` if your managed MySQL provider requires SSL |
| `DATABASE_URL` | — | Optional MySQL URI (`mysql://user:pass@host:port/db`), overrides `DB_*` |
| `JWT_SECRET` | — | Secret key for signing JWT tokens |
| `JWT_EXPIRE` | `7d` | JWT expiration duration |
| `EMAIL_HOST` | `smtp.gmail.com` | SMTP host for Nodemailer |
| `EMAIL_PORT` | `587` | SMTP port |
| `EMAIL_USER` | — | Sender email address |
| `EMAIL_PASS` | — | Email app password |
| `STRIPE_SECRET_KEY` | — | Stripe secret API key |
| `STRIPE_WEBHOOK_SECRET` | — | Stripe webhook signing secret |
| `CLIENT_URL` | `http://localhost:3000` | Frontend origin for CORS and reset links |
| `NODE_ENV` | `development` | Environment mode (`development` enables Morgan logging) |

---

## 📡 API Endpoints

### Health
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/health` | API health check | Public |

### Auth (`/api/auth`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate user & get JWT | Public |
| GET | `/api/auth/me` | Get current user profile | Bearer |
| PUT | `/api/auth/profile` | Update user profile details | Bearer |
| PUT | `/api/auth/change-password` | Change password | Bearer |
| POST | `/api/auth/forgot-password` | Send password reset email | Public |
| POST | `/api/auth/reset-password/:token` | Reset password with token | Public |

### Products (`/api/products`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List products (filter, sort, search, paginate) | Public |
| GET | `/api/products/featured` | Get featured products | Public |
| GET | `/api/products/category/:slug` | Get products by category slug | Public |
| GET | `/api/products/search` | Search products (`?q=...`) | Public |
| GET | `/api/products/:id` | Get single product by ID | Public |
| POST | `/api/products` | Create a product | Admin |
| PUT | `/api/products/:id` | Update a product | Admin |
| DELETE | `/api/products/:id` | Delete a product | Admin |

### Cart (`/api/cart`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/cart` | Get user cart items & total | Bearer |
| POST | `/api/cart/add` | Add item to cart | Bearer |
| PUT | `/api/cart/update/:id` | Update cart item quantity | Bearer |
| DELETE | `/api/cart/remove/:id` | Remove item from cart | Bearer |
| DELETE | `/api/cart/clear` | Clear entire cart | Bearer |

### Orders (`/api/orders`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Create order from cart | Bearer |
| GET | `/api/orders` | Get current user's orders | Bearer |
| GET | `/api/orders/:id` | Get single order with items | Bearer |
| PUT | `/api/orders/:id/cancel` | Cancel a pending order | Bearer |

### Wishlist (`/api/wishlist`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/wishlist` | Get user's wishlist | Bearer |
| POST | `/api/wishlist/toggle` | Toggle product in wishlist | Bearer |
| DELETE | `/api/wishlist/:productId` | Remove product from wishlist | Bearer |

### Reviews (`/api/reviews`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/reviews/product/:productId` | Get reviews for a product | Public |
| POST | `/api/reviews` | Add a review | Bearer |
| PUT | `/api/reviews/:id` | Update own review | Bearer |
| DELETE | `/api/reviews/:id` | Delete own review | Bearer |

### Payment (`/api/payment`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/payment/create-payment-intent` | Create Stripe PaymentIntent | Bearer |
| POST | `/api/payment/confirm` | Confirm payment status | Bearer |
| POST | `/api/payment/webhook` | Stripe webhook handler | Stripe Sig |

### Admin (`/api/admin`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/admin/stats` | Dashboard metrics (users, orders, products, revenue) | Admin |
| GET | `/api/admin/recent-orders` | Latest 10 orders | Admin |

---

## 🧭 Frontend Routes

| Path | Page | Access |
|------|------|--------|
| `/` | Home | Public |
| `/products` | Product Catalog (search, filters, sort, pagination) | Public |
| `/products/:id` | Product Detail & Reviews | Public |
| `/cart` | Shopping Cart & Checkout | Public |
| `/login` | User Login | Public |
| `/register` | User Registration | Public |
| `/profile` | Profile & Password Settings | Protected |
| `/orders` | Order History | Protected |
| `/orders/:id` | Order Details & Cancellation | Protected |
| `/wishlist` | Saved Wishlist | Protected |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite 5, React Router DOM 6, Axios, React Icons, React Hot Toast |
| **Backend** | Node.js, Express 4 |
| **Database** | MySQL (`mysql2`) |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **Payments** | Stripe (`stripe`) |
| **Email** | Nodemailer |
| **Security & Middleware** | Helmet, CORS, Express Rate Limit, Express Validator, Morgan |

---

## 📄 License

This project is intended for educational purposes.
