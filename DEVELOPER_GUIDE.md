# Order Tracking System - Developer's Quick Reference

## 📋 Component API

### OrderTracking Component
```jsx
import OrderTracking from './pages/OrderTracking';

<OrderTracking />
```
**No props required** - Component handles all data fetching internally

### OrderStatusManager Component
```jsx
import OrderStatusManager from './pages/OrderStatusManager';

<OrderStatusManager />
```
**No props required** - Component handles order fetching and status updates

---

## 🔌 Backend API Reference

### 1. Get User Orders
```
GET /api/bookings/:userEmail
```
**Example:**
```javascript
fetch('http://localhost:5000/api/bookings/user@example.com')
  .then(res => res.json())
  .then(orders => console.log(orders))
```

**Response:**
```json
[
  {
    "_id": "65a1b2c3d4e5f6g7h8i9j",
    "userEmail": "user@example.com",
    "userName": "John Doe",
    "items": [
      {
        "name": "Product Name",
        "price": 999,
        "quantity": 1,
        "image": "/uploads/product.jpg",
        "category": "shirts"
      }
    ],
    "address": {
      "name": "John Doe",
      "street": "123 Main St",
      "city": "Mumbai",
      "state": "MH",
      "zip": "400001",
      "phone": "1234567890"
    },
    "totalPrice": 999,
    "orderDate": "2025-03-25T10:30:00.000Z",
    "status": "Pending"
  }
]
```

### 2. Update Order Status (NEW)
```
PATCH /api/bookings/update-status/:id
Content-Type: application/json

Request Body:
{
  "status": "shipped"
}
```

**Example:**
```javascript
fetch('http://localhost:5000/api/bookings/update-status/65a1b2c3d4e5f6g7h8i9j', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ status: 'shipped' })
})
  .then(res => res.json())
  .then(data => console.log('Status updated:', data))
```

**Valid Status Values:**
- `"pending"` - Order placed, awaiting shipment
- `"shipped"` - Order shipped
- `"delivered"` - Order delivered

**Response:**
```json
{
  "message": "Booking status updated successfully!",
  "booking": {
    "_id": "65a1b2c3d4e5f6g7h8i9j",
    "status": "Shipped",
    ...
  }
}
```

---

## 🎯 Status Values & Styling

| Status | Value | Color | Badge |
|--------|-------|-------|-------|
| Pending | `"pending"` | Red/Orange | #fed7d7 |
| Shipped | `"shipped"` | Yellow/Amber | #fef3c7 |
| Delivered | `"delivered"` | Green | #dcfce7 |

---

## 📝 State Management

### OrderTracking Component
```javascript
const [orders, setOrders] = useState([]);  // Array of order objects
const [loading, setLoading] = useState(true);  // Loading state
```

### OrderStatusManager Component
```javascript
const [orders, setOrders] = useState([]);  // User's orders
const [user, setUser] = useState(null);  // Logged-in user
const [loading, setLoading] = useState(false);  // API loading
```

---

## 🔍 Helper Functions

### Get Status Index
```javascript
const getStatusIndex = (status) => {
  const statuses = ["pending", "shipped", "delivered"];
  return statuses.indexOf(status.toLowerCase());
};

// Usage
getStatusIndex("pending")   // Returns 0
getStatusIndex("shipped")   // Returns 1
getStatusIndex("delivered") // Returns 2
```

### Get Status Color Class
```javascript
const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "pending":
      return "status-pending";
    case "shipped":
      return "status-shipped";
    case "delivered":
      return "status-delivered";
    default:
      return "status-pending";
  }
};
```

### Format Date
```javascript
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Usage
formatDate("2025-03-25T10:30:00Z")  // "Mar 25, 2025"
```

---

## 🎨 CSS Classes Reference

### Timeline Classes
```css
.tracking-container          /* Main container */
.order-card                 /* Individual order card */
.order-header               /* Order ID and status */
.status-badge               /* Status badge styling */
.timeline-section           /* Timeline wrapper */
.timeline                   /* Timeline container */
.timeline-item              /* Individual timeline step */
.timeline-dot               /* Status dot */
.timeline-dot.completed     /* Completed status dot */
.timeline-dot.active        /* Current status dot */
.timeline-label             /* Stage name and date */
.timeline-line              /* Connector line */
.timeline-line.completed    /* Visited line */
.order-details              /* Order info section */
.order-items                /* Items list section */
.item-card                  /* Individual item */
```

---

## 🚀 Quick Implementation Guide

### Step 1: Import Components
```jsx
import OrderTracking from './pages/OrderTracking';
import OrderStatusManager from './pages/OrderStatusManager';
```

### Step 2: Add to UserPanel (Already Done!)
```jsx
<button onClick={() => setActiveTab("tracking")}>
  Track Orders
</button>

{activeTab === "tracking" && <OrderTracking />}
```

### Step 3: Add Admin Dashboard (Optional)
```jsx
function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <OrderStatusManager />
    </div>
  );
}
```

---

## 🧪 Test Data Creation

### Manual Test Order
```javascript
// This is how orders are stored in MongoDB
const testOrder = {
  userEmail: "test@example.com",
  userName: "Test User",
  items: [
    {
      name: "Blue T-Shirt",
      price: 599,
      quantity: 2,
      image: "/uploads/tshirt.jpg",
      category: "t-shirt"
    }
  ],
  address: {
    name: "Test User",
    street: "123 Test Street",
    city: "Mumbai",
    state: "MH",
    zip: "400001",
    phone: "1234567890"
  },
  totalPrice: 1198,
  orderDate: new Date(),
  status: "Pending"
};
```

---

## 🔄 Update Flow Example

```javascript
// User clicks "Mark Shipped" button
const handleMarkShipped = async (orderId) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/bookings/update-status/${orderId}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'shipped' })
      }
    );
    
    if (response.ok) {
      alert('Order marked as shipped!');
      refreshOrders(); // Refetch orders to show updated status
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

---

## 🐛 Debugging Tips

### Check if Orders are Fetched
```javascript
// In browser console
localStorage.getItem('user')
// Should show logged-in user

// Check API response
fetch('http://localhost:5000/api/bookings/user@example.com')
  .then(r => r.json())
  .then(console.log)
```

### Check Status Update
```javascript
// In OrderStatusManager component
console.log('Updating status to:', newStatus);
console.log('Order ID:', orderId);
// Check Network tab in DevTools for API call
```

### Verify CSS is Loaded
```javascript
// In browser console
document.styleSheets  // Check if OrderTracking.css is listed
```

---

## 📱 Responsive Breakpoints

```css
Desktop:   Min 1024px
Tablet:    768px - 1023px
Mobile:    Below 768px
```

---

## ⚠️ Common Issues

| Issue | Solution |
|-------|----------|
| Orders not showing | Check user is logged in, verify backend running |
| Status not updating | Verify MongoDB connection, check API endpoint |
| Timeline not displaying | Ensure OrderTracking.css is imported |
| Mobile layout broken | Check viewport meta tag, clear cache |
| API 404 error | Verify order ID format, check MongoDB |

---

## 📚 Related Files

- Main component: `src/pages/OrderTracking.jsx`
- Styling: `src/pages/OrderTracking.css`
- Status manager: `src/pages/OrderStatusManager.jsx`
- User panel: `src/pages/UserPanel.jsx`
- Backend: `src/backend/server.js`
- Documentation: `src/pages/ORDER_TRACKING_README.md`

---

## 🎓 Further Customization

### Add SMS Notifications
```javascript
// When status updates
if (newStatus === 'shipped') {
  sendSMS(userPhoneNumber, 'Your order has shipped!');
}
```

### Add Email Notifications
```javascript
// When status updates
if (newStatus === 'delivered') {
  sendEmail(userEmail, 'Order Delivered!');
}
```

### Add Couriers Integration
```javascript
// Fetch real tracking from courier API
const trackingData = await fetchFromCourierAPI(trackingNumber);
```

---

**Version:** 1.0.0
**Last Updated:** March 25, 2025
**Status:** ✅ Production Ready
