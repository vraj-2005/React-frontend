# 🛍️ Simple Merchant Panel (Merchant2)

A streamlined merchant management system with all functionalities in one dashboard.

## 🚀 Quick Start

### Default Login Credentials
- **Username**: `merchant2`
- **Password**: `merchant123`
- **URL**: http://localhost:5177/merchant2/login

## 📋 Features

### ✅ Authentication
- **Signup**: Create new merchant account
- **Login**: Secure login with session management
- **Logout**: Clean session termination

### ✅ Product Management
- **Add Products**: Name, price, size (S/M/L/XL), color, image upload
- **View Products**: Grid display with delete functionality
- **Image Upload**: Support for product photos

### ✅ Order Management
- **View Orders**: Customer orders with details
- **Status Updates**: Mark orders as "Delivered"
- **Order Tracking**: Order ID, customer info, items, amounts

### ✅ Earnings Dashboard
- **Total Earnings**: ₹ amount from delivered orders
- **Order Statistics**: Total, delivered, pending counts
- **Financial Overview**: Real-time earnings tracking

### ✅ Customer Reviews
- **Review Display**: Star ratings and comments
- **Product Reviews**: Linked to specific products
- **Sample Data**: Add demo reviews for testing

## 🗂️ API Endpoints

### Authentication
- `POST /api/merchant2/signup` - Create merchant account
- `POST /api/merchant2/login` - Merchant login

### Dashboard
- `GET /api/merchant2/dashboard/:merchantId` - Get all dashboard data

### Products
- `POST /api/merchant2/add-product` - Add new product
- `DELETE /api/merchant2/delete-product/:merchantId/:productId` - Delete product

### Orders
- `PUT /api/merchant2/update-order/:merchantId/:orderId` - Update order status

### Demo Data
- `POST /api/merchant2/add-sample-data/:merchantId` - Add sample orders/reviews

## 🎨 UI Features

### Tabbed Interface
- **Overview**: Statistics dashboard
- **Products**: Add/view/manage products
- **Orders**: Order management
- **Earnings**: Financial overview
- **Reviews**: Customer feedback

### Responsive Design
- Mobile-friendly layout
- Clean, modern interface
- Intuitive navigation

## 🧪 Testing Features

### Sample Data Button
- Adds demo orders and reviews
- Helps test all functionalities
- Located in Orders and Reviews tabs

### Default Account
- Pre-created merchant account
- Ready for immediate testing
- No setup required

## 🔧 Technical Details

### Database Schema
```javascript
{
  username: String,
  password: String,
  storeName: String,
  products: Array,
  orders: Array,
  earnings: Number,
  reviews: Array
}
```

### File Structure
```
src/pages/merchant2/
├── Merchant2Login.jsx      # Login page
├── Merchant2Signup.jsx     # Signup page
└── Merchant2Dashboard.jsx  # Main dashboard
```

### Navigation Flow
1. **Signup/Login** → Dashboard
2. **Dashboard Tabs** → Different functionalities
3. **Add Sample Data** → Populate with test data
4. **Manage Operations** → CRUD on products/orders

## 🌟 Key Advantages

- **All-in-One**: Single dashboard for all merchant needs
- **Simple Setup**: One-click sample data for testing
- **Real-time Updates**: Immediate UI updates after operations
- **Secure**: Session-based authentication
- **Scalable**: MongoDB backend ready for production

## 📱 Usage Guide

1. **Access**: Visit `/merchant2/login`
2. **Login**: Use default credentials or create account
3. **Explore**: Click tabs to see different sections
4. **Add Data**: Use "Add Sample Data" for testing
5. **Manage**: Add products, update orders, view earnings

The merchant panel is now fully functional and ready for use! 🎉</content>
<parameter name="filePath">c:\React\shopweb\src\pages\merchant2\README.md