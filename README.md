# Vibe Commerce - Full Stack E-Commerce Cart

A modern, responsive full-stack e-commerce shopping cart application built with React, Node.js, Express, and MongoDB. This project demonstrates robust full-stack development skills with a focus on user experience and code quality.

## ✨ Features

### Core Functionality
- **Product Catalog** - Browse products from Fake Store API
- **Shopping Cart** - Add, remove, and update item quantities
- **User Sessions** - Persistent cart using MongoDB
- **Checkout Process** - Complete purchase flow with order confirmation
- **Responsive Design** - Perfect experience on all devices

### Advanced Features
- **Product Modals** - Detailed product views with full information
- **Real-time Cart Updates** - Instant quantity and total calculations
- **Order Management** - Comprehensive order history and receipts
- **Error Handling** - Graceful error handling and user feedback
- **API Integration** - Seamless Fake Store API integration

## Technology Stack

### Frontend
- **React** - Modern React with hooks
- **Parcel** - Fast, zero configuration build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls (not used as of now)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

## 📦 Installation & Setup

### Prerequisites
- Node.js (latest version recommended)
- MongoDB (local or Atlas connection)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/1508vansh/Vibe-Commerce-Nexora-.git
cd vibe-commerce

Backend Setup - 
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB connection string

# Start the backend server
npm start

Frontend Setup -

# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev


🎮 Available Scripts
Backend Scripts
bash
npm start          # Start the backend server
npm run dev        # Start with nodemon (development)

Frontend Scripts
bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Serve production build

vibe-commerce/
├── backend/
│   ├── src/
│   │   └── server.js          # Express server setup
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── CartItem.js       # Cart item schema
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ProductGrid.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Checkout.jsx
    │   │   ├── Header.jsx
    │   │   └── ProductModal.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json

```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Fetch all products from Fake Store API
- `GET /api/products/category/:category` - Get products by category

### Cart
- `GET /api/cart` - Get user's cart with totals
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update item quantity
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Process order and generate receipt

### User
- `GET /api/user` - Get user profile


## 📝 Assignment Requirements Met

✅ **Backend APIs** - Complete REST API implementation with Express.js  
✅ **Frontend React** - Responsive, component-based UI with modern hooks  
✅ **MongoDB Integration** - User and cart persistence with session management  
✅ **Fake Store API** - Real product data integration with error handling  
✅ **Error Handling** - Comprehensive error management and user feedback  
✅ **Professional Design** - Recruiter-friendly interface with modern UI/UX  
✅ **Super Responsive** - Perfect performance on all devices and screen sizes  

## 📞 Contact

**Developer:** [Vansh Soni]  
**Email:** [vanshsoni13062005@gmail.com]  
**LinkedIn:** [https://www.linkedin.com/in/vansh-soni-619736286]  
**GitHub:** [https://github.com/1508vansh]  

**Project Repository:** [https://github.com/1508vansh/Vibe-Commerce-Nexora-.git]  

---

*Built with ❤️ for the Vibe Commerce Internship Assessment for Nexora*
