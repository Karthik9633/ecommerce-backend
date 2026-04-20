# E-Commerce Backend System

## Features
- JWT Authentication & Authorization
- Role-Based Access Control (Admin/User)
- Product CRUD with Filtering & Search
- Order Management System
- Product Recommendation System

## Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT & bcryptjs

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Products
- GET /api/products
- POST /api/products (Admin)
- PUT /api/products/:id (Admin)
- DELETE /api/products/:id (Admin)

### Orders
- POST /api/orders
- GET /api/orders

### Analytics
- GET /api/analytics/recommend

## Setup

```bash
npm install
npm run dev


---

### Commit it:

```bash
git add .
git commit -m "Added README documentation"
git push