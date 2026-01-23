# MaaChao React

Order placement app built with React and Vite.

## Setup

Install dependencies:
```
npm install
```

Run development server:
```
npm run dev
```

Build for production:
```
npm run build
```

## Folder Structure

```
vite-project/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx          # Main order form component
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Features

- Product selection dropdown (iPhone 15, Samsung S23, MacBook Air)
- Quantity input with validation
- Stock availability check
- Error messages for insufficient stock
- API integration with backend

## How It Works

1. User selects product and enters quantity
2. Form validates input (product required, quantity > 0)
3. Sends POST request to backend API
4. Backend checks stock availability in MySQL database
5. Shows error if quantity exceeds available stock
6. Places order if stock is sufficient

## API Endpoint

The app connects to a backend server:

```
POST http://localhost:3000/order

Request:
{
  "productId": "1",
  "quantity": "3"
}

Success Response:
{
  "success": true,
  "message": "Order placed successfully"
}

Error Response (insufficient stock):
{
  "message": "Insufficient stock. Only 2 unit(s) available. Please enter a lower quantity."
}
```

## Backend Requirements

- Node.js server running on port 3000
- MySQL database with products table
- Products table should have: id, product_name, stock_quantity

Make sure backend is running before using this app.

## Tech Stack

- React 19.2.0
- Vite 7.2.4
- ESLint 9.39.1
