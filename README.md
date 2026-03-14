# Paradise Nursery - E-Plant Shopping Application

An elegant and intuitive e-commerce platform for browsing, selecting, and purchasing houseplants. Paradise Nursery specializes in curated plant collections organized by growing conditions, making it easy for customers to find plants that match their home environment.

## Overview

Paradise Nursery is a full-featured plant shopping application built with modern web technologies. The platform provides a seamless experience for customers to explore quality houseplants across multiple categories, manage their shopping cart in real-time, and checkout with ease.

## Core Features

### 🌿 Product Catalog
- **Organized by Category**: Browse plants across three curated categories:
  - **Low Light Plants** – Hardy varieties perfect for shaded spaces
  - **Bright Light Plants** – Sun-loving succulents and tropical plants
  - **Pet Friendly Plants** – Safe options for homes with cats and dogs
- **Rich Product Information**: Each plant includes detailed descriptions, pricing, and high-quality images
- **Smart Browsing**: View 6+ plants per category with consistent, responsive grid layout

### 🛒 Shopping Cart Management
- **Real-time Cart Updates**: Add plants to cart with instant visual feedback
- **Smart Add-to-Cart**: Button disabled once item is in cart to prevent duplicates
- **Quantity Controls**: Easily increment or decrement item quantities
- **Item Details**: View thumbnail, name, unit price, and calculated totals per item
- **Flexible Management**: Remove unwanted items with a single click
- **Cart Counter**: Dynamic navbar badge showing total items in cart

### 💳 Checkout Experience
- **Cart Summary**: View complete order breakdown with per-item and total amounts
- **Continue Shopping**: Easily navigate back to product catalog to add more items
- **Coming Soon Checkout**: Placeholder for future payment integration

### 📱 Additional Pages
- **Landing Page**: Beautiful hero section with company name and call-to-action
- **About Us**: Company story and mission statement
- **Navigation**: Consistent header with links to Home, Plants, and Cart

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 19 + TypeScript |
| **State Management** | Redux Toolkit |
| **Routing** | React Router DOM |
| **Build Tool** | Vite |

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.tsx      # Navigation with cart counter
│   ├── GetStarted.tsx  # Landing page
│   ├── AboutUs.tsx     # Company information
│   ├── ProductList.tsx # Product catalog with categories
│   └── CartItem.tsx    # Shopping cart page
├── data/
│   └── products.ts     # Product catalog dataset
├── styles/
│   ├── App.css         # Application styling
│   └── index.css       # Global styles
├── CartSlice.ts        # Redux cart state management
├── store.ts            # Redux store configuration
├── types.ts            # TypeScript type definitions
├── main.tsx            # Application entry point
└── App.tsx             # Main application component
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Key Functionality Details

### Cart State Management
- Built with **Redux Toolkit** for predictable state updates
- Actions: `addItem`, `removeItem`, `incProduct`, `decProduct`
- Prevents duplicate items in cart
- Persists quantity modifications in real-time

### Responsive Design
- Mobile-first approach
- Optimized grid layouts for various screen sizes
- Touch-friendly controls

### Type Safety
- Full TypeScript implementation
- Strict mode enabled
- Type-safe Redux actions and selectors

## Files for Review
- [src/App.tsx](src/App.tsx) – Main application component and routing
- [src/App.css](src/App.css) – Complete application styling
- [src/CartSlice.ts](src/CartSlice.ts) – Redux cart logic
- [src/components/AboutUs.tsx](src/components/AboutUs.tsx) – About page
- [src/components/ProductList.tsx](src/components/ProductList.tsx) – Product catalog
- [src/components/CartItem.tsx](src/components/CartItem.tsx) – Cart page

## Future Enhancements
- Payment gateway integration
- User authentication and profiles
- Order history
- Wishlist functionality
- Product filtering and search
- Stock availability tracking
