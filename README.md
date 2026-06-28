# ShopVibe — Premium E-commerce

A responsive e-commerce website built with React 19, TypeScript, and Tailwind CSS v4. Features a Home Page with product browsing and a Product Details Page with interactive color/size selection and cart management.

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-6-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)

## Features

- **Home Page** — Hero section, category filtering, featured products, new arrivals, promo banner
- **Product Details Page** — Image gallery, color & size selection, quantity selector, breadcrumb navigation
- **Add to Cart** — Full cart management with slide-out drawer, quantity updates, and localStorage persistence
- **Dark Mode** — Toggle between light/dark themes with system preference detection
- **Responsive** — Optimized for desktop (1440px), tablet (768px), and mobile (375px)
- **Animations** — Page transitions, hover effects, and micro-interactions powered by Framer Motion
- **Loading States** — Shimmer skeleton screens for products grid and product details
- **Empty States** — Graceful handling for empty cart, no products found, and 404 pages

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [TypeScript 6](https://www.typescriptlang.org) | Type safety |
| [Vite 8](https://vite.dev) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |
| [React Router v7](https://reactrouter.com) | Client-side routing |
| [Framer Motion](https://www.framer.com/motion) | Animations & transitions |
| [Lucide React](https://lucide.dev) | Icons |

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/front-endtask.git
cd front-endtask

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── cart/          # CartDrawer, CartItem
│   ├── layout/        # Header, Footer, MobileNav
│   ├── product/       # ProductCard, ImageGallery, ColorSelector, SizeSelector
│   └── ui/            # Button, Badge, Rating, QuantitySelector, Skeleton
├── context/           # CartContext, ThemeContext (React Context + useReducer)
├── data/              # products.json (local product data)
├── pages/             # HomePage, ProductDetailsPage
├── types/             # TypeScript interfaces
├── utils/             # Helper functions
├── App.tsx            # Router setup, providers, layout
├── main.tsx           # Entry point
└── index.css          # Tailwind directives, design tokens, global styles
```

## Deployment

This project is configured for easy deployment on [Vercel](https://vercel.com):

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository directly to Vercel for automatic deployments.

## License

MIT
