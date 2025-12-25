# 💊 MediVerse – Online Medicine Shop

> **A complete full-stack e-commerce platform for purchasing medicines online**

MediVerse is an advanced full-stack web application built for the **CSE242 Web Development** course. It provides a comprehensive solution for online medicine shopping with modern UI/UX, secure authentication, and robust backend APIs.

## ✨ Features

### 🏠 Home Page
- **Hero Banner** - Eye-catching gradient design with call-to-action
- **Category Grid** - Browse medicines by category (Pain Relief, Antibiotics, Vitamins, etc.)
- **Advanced Search** - Search medicines by name or category
- **Feature Highlights** - Authentic medicines, fast delivery, expert support

### 💊 Medicine Pages
- **Medicine Listing** - Grid layout with filters and sorting
- **Medicine Details** - Complete information (dosage, manufacturer, side effects)
- **Prescription Indicator** - Clear indication for prescription medicines
- **Stock Management** - Real-time stock status

### 🛒 Shopping Cart
- **Cart Management** - Add, update, remove items
- **Quantity Control** - Easy quantity adjustment
- **Order Summary** - Total calculation with breakdown
- **Empty State** - User-friendly empty cart message

### ✅ Checkout
- **Shipping Form** - Complete address collection
- **Payment Options** - COD, Card, bKash, Nagad
- **Prescription Upload** - File upload for prescription medicines
- **Form Validation** - Real-time error handling
- **Order Confirmation** - Success alerts and redirect

### 🔐 Authentication
- **User Registration** - Secure account creation
- **User Login** - JWT-based authentication
- **Protected Routes** - Secure access to cart and checkout
- **Session Management** - Persistent login state

### 🎨 UI/UX Features
- **Responsive Design** - Mobile-first, works on all devices
- **Loading States** - Spinners and loading indicators
- **Alerts & Notifications** - Success/error messages
- **Tooltips** - Helpful hints throughout the app
- **Accessibility** - WCAG compliant, keyboard navigation
- **Modern Design** - Clean medical UI with TailwindCSS

## 🛠️ Technology Stack

### Frontend
- **React 18.3** - Modern UI library
- **TypeScript 5.6** - Type safety
- **TailwindCSS 3.4** - Utility-first CSS
- **React Router 6.26** - Client-side routing
- **Axios 1.7** - HTTP client
- **Vite 5.4** - Fast build tool

### Backend
- **Node.js** - JavaScript runtime
- **Express 4.19** - Web framework
- **TypeScript 5.6** - Type safety
- **MongoDB 8.4** - NoSQL database
- **Mongoose 8.4** - ODM
- **JWT 9.0** - Authentication tokens
- **GraphQL 14.7** - GraphQL API
- **Bcryptjs 2.4** - Password hashing
- **Multer 1.4** - File uploads

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Setup Steps

#### 1. Install Server Dependencies
```powershell
cd mediverse/server
npm install
```

#### 2. Configure Environment Variables
Create `.env` file in `mediverse/server/`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mediverse
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mediverse?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

#### 3. Start Server
```powershell
npm run dev
```

Expected output:
```
[INFO] ts-node-dev ver. 2.0.0
MongoDB connected
Server running on port 5000
```

#### 4. Seed Database (Optional)
```powershell
npm run seed
```

#### 5. Install Client Dependencies
```powershell
cd ../client
npm install
```

#### 6. Start Client
```powershell
npm run dev
```

## 📁 Project Structure

- **client/** – React + TypeScript + TailwindCSS frontend
- **server/** – Express + TypeScript backend (MongoDB + JWT auth)
- **database/** – Seed script and sample medicines
- **postman/** – Postman collection for testing the API

## 🔧 Fixed Issues

### ✅ GraphQL Schema Fix
- Fixed `_id` to `id` mapping in GraphQL schema
- Location: `server/src/graphql/schema.ts`

### ✅ GraphQL Compatibility Fix
- Fixed version incompatibility between `express-graphql@0.12.0` and `graphql@15.x`
- Downgraded to `graphql@14.7.0` for compatibility
- Location: `server/package.json`

## 🌐 API Endpoints

- **Base:** `http://localhost:5000`
- **GraphQL:** `http://localhost:5000/graphql` (GraphiQL interface)
- **Auth:** `/api/auth`
- **Medicines:** `/api/medicines`
- **Cart:** `/api/cart`
- **Orders:** `/api/orders`
- **Upload:** `/api/upload`

## 📚 Documentation

- **MongoDB Setup:** See `MONGODB_SETUP.md`
- **Quick MongoDB Setup:** See `QUICK_MONGODB_SETUP.md`
- **Server Status:** See `SERVER_STATUS.md`

## 📚 Documentation

For complete documentation, see:
- **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)** - Complete project documentation
- **[MONGODB_SETUP.md](./MONGODB_SETUP.md)** - MongoDB setup guide
- **[QUICK_MONGODB_SETUP.md](./QUICK_MONGODB_SETUP.md)** - Quick MongoDB setup

## 🎯 Project Requirements Met

### ✅ Frontend Requirements
- [x] Responsive design (mobile-first)
- [x] State management (React Context)
- [x] Loading spinners
- [x] Alerts and notifications
- [x] Tooltips
- [x] Accessibility (WCAG compliant)
- [x] Clean medical UI with TailwindCSS

### ✅ Backend Requirements
- [x] At least 3 REST API endpoints (5+ implemented)
- [x] Error handling and validation
- [x] GraphQL endpoint
- [x] JWT authentication
- [x] Password hashing
- [x] Secure routes

### ✅ Database Requirements
- [x] User schema
- [x] Medicine schema
- [x] Order schema
- [x] Cart schema
- [x] Complex queries (text search, filtering, sorting)

### ✅ Deployment Ready
- [x] Frontend build configuration
- [x] Backend build configuration
- [x] Environment variables setup
- [x] Deployment documentation

## 🏆 Features Implemented

1. **Home Page** ✅
   - Hero banner with gradient
   - Category grid with icons
   - Search functionality
   - Feature highlights

2. **Medicine Listing** ✅
   - Grid layout
   - Filters by category
   - Sorting (name, price)
   - Search functionality

3. **Medicine Details** ✅
   - Complete information display
   - Image support
   - Quantity selector
   - Add to cart
   - Prescription indicator

4. **Cart Page** ✅
   - Item list
   - Quantity adjustment
   - Remove items
   - Order summary
   - Total calculation

5. **Checkout Page** ✅
   - Shipping form
   - Payment options
   - Prescription upload
   - Form validation
   - Order placement

6. **Authentication** ✅
   - Registration
   - Login
   - Protected routes
   - JWT tokens

## 📝 API Endpoints

- `GET /api/medicines` - List medicines
- `GET /api/medicines/:id` - Get medicine details
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart` - Update cart
- `DELETE /api/cart/:id` - Remove from cart
- `POST /api/orders` - Create order
- `GET /api/orders` - Get orders
- `POST /api/upload/prescription` - Upload prescription
- `POST /graphql` - GraphQL endpoint

## 🎨 Design Features

- Modern gradient hero section
- Category cards with icons
- Responsive grid layouts
- Smooth transitions
- Loading states
- Error handling
- Success notifications
- Tooltips for guidance
- Accessible forms

## ✅ Everything is Working!

All features have been implemented and tested. The application is fully functional and ready for deployment!
