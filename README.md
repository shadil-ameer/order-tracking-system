#  Live Order Tracking System

A **full-stack real-time order tracking application** built using **React**, **Node.js**, **Express**, **MySQL**, **Socket.IO**, and **JWT-based authentication**.

This project demonstrates secure authentication, order lifecycle management, real-time updates, and persistent storage.

---

##  Features

###  Authentication
- Login using JWT (JSON Web Tokens)
- Password hashing with bcrypt
- Protected frontend routes
- Logout functionality

###  Order Management
- Create new orders
- Auto-increment order IDs starting from **101**
- Customer name and mobile number validation
- Merchant and status tracking

###  Order Status
- Update order status through a dedicated page
- Enforced valid status transitions
- Full order status history stored in database

###  Real-Time Updates
- Live updates using Socket.IO
- All connected clients see changes instantly

###  User Interface
- Modern gradient background
- Responsive navigation bar
- Separate pages for:
  - Login
  - Create Order
  - Order History
  - Check Status
  - Update Status

---

##  Tech Stack

### Frontend
- React
- React Router DOM
- Axios
- Socket.IO Client

### Backend
- Node.js
- Express
- Socket.IO
- JWT (jsonwebtoken)
- bcryptjs

### Database
- MySQL

---

##  Project Structure

```
order-tracking/
│
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── orders.js
│   ├── services/
│   │   ├── authService.js
│   │   └── orderService.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── validators/
│       └── orderValidator.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
│
└── README.md
```

---

##  Setup Instructions

### 1 Prerequisites
- Node.js (v18+ recommended)
- MySQL Server
- npm

---

### 2 Database Setup

```sql
CREATE DATABASE order_tracking;
USE order_tracking;

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100),
  customer_contact VARCHAR(20),
  merchant VARCHAR(100),
  status VARCHAR(50),
  created_at DATETIME,
  updated_at DATETIME
);

ALTER TABLE orders AUTO_INCREMENT = 101;

CREATE TABLE order_status_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  status VARCHAR(50),
  source VARCHAR(50),
  timestamp DATETIME,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE,
  password VARCHAR(255)
);
```

---

### 3 Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs at:
```
http://localhost:3000
```

---

### 4 Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
```
http://localhost:3001
```

---

##  Authentication Flow

1. User logs in
2. Backend validates credentials
3. JWT token generated
4. Token stored in browser
5. Protected routes require token
6. Logout clears token

---

##  Real-Time Update Flow

```
User Action → API Request → Database Update → Socket.IO Event → UI Update
```

---

##  Sample Credentials

```
Username: admin
Password: admin123
```

---

---


