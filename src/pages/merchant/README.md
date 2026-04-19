# 🛍️ Merchant Module Documentation

## Overview
A simple seller panel for managing clothing products with order management and earnings tracking.

## Features

### 👤 Merchant Login
- **URL**: `/merchant/login`
- **Credentials**: merchant / merchant123
- Simple username/password authentication

### 👕 Product Management
- **Add Products**: `/merchant/add-product`
  - Product name, price, size (S/M/L/XL/XXL), color
  - Image upload support
- **View Products**: `/merchant/products`
  - List all products with edit/delete options
  - Inline editing functionality

### 📦 Order Management
- **View Orders**: `/merchant/orders`
  - Display customer orders with details
  - Shipping information included
  - Update order status: Pending → Delivered

### 💰 Earnings Dashboard
- **Earnings**: `/merchant/earnings`
  - Total sales amount
  - Order statistics (delivered/pending)
  - Recent orders summary

### ⭐ Reviews Section
- **Reviews**: `/merchant/reviews`
  - Dummy customer reviews
  - Star ratings display

## API Endpoints

### Authentication
- `POST /api/merchant/login` - Merchant login

### Products
- `POST /api/merchant/add-product` - Add new product
- `GET /api/merchant/products` - Get all products
- `PUT /api/merchant/update-product/:id` - Update product
- `DELETE /api/merchant/delete-product/:id` - Delete product

### Orders
- `GET /api/merchant/orders` - Get all orders
- `PUT /api/merchant/update-order/:id` - Update order status

### Analytics
- `GET /api/merchant/earnings` - Get earnings data

## Database Schema

### Merchant
```javascript
{
  username: String,
  password: String,
  storeName: String
}
```

### Product (Extended)
```javascript
{
  name: String,
  category: String,
  price: Number,
  image: String,
  size: String,    // S, M, L, XL, XXL
  color: String
}
```

### Booking (Extended)
```javascript
{
  // ... existing fields
  status: String,  // "Pending" | "Delivered"
}
```

## Usage Flow

1. **Login**: Merchant logs in with credentials
2. **Dashboard**: Overview of products, orders, and earnings
3. **Add Products**: Upload clothing items with details
4. **Manage Products**: Edit or delete existing products
5. **Handle Orders**: View customer orders and mark as delivered
6. **Track Earnings**: Monitor sales performance

## Default Credentials
- **Username**: merchant
- **Password**: merchant123
- **Store Name**: Fashion Store

## Navigation
All merchant pages include navigation back to dashboard and logout functionality.