# 🛒 ShopEase

A product listing web application built with **React.js** and **Vite**. Browse products, search them in real time and add them to your cart.

## ✨ Features

- Product cards with image, description, price and rating
- Real-time, case-insensitive search by product name
- Add to Cart with a count for each product
- Total cart count in the navigation bar
- "Out Of Stock" label for unavailable products

## 🛠️ Tech Stack

- React 19 (functional components and `useState`)
- JavaScript (ES6+)
- HTML and CSS
- Vite

## 📁 Project Structure

```
src/
├── components/
│   ├── Mat.jsx          # Page heading
│   ├── Navbar.jsx       # Brand and cart count
│   └── ProductCard.jsx  # Single product and Add to Cart
├── data/
│   └── Prds.js          # Product data
├── App.jsx              # Search, filtering and cart state
├── App.css
├── index.css
└── main.jsx             # Entry point
```

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) (20.19+ or 22.13+) and npm.

```bash
git clone https://github.com/ajaykumar-chinthala/REACT_UI_PROJECT.git
cd REACT_UI_PROJECT
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## 🧠 How It Works

- `App.jsx` holds the search text and total cart count.
- The product list is filtered by the search text and rendered with `map()`.
- Each `ProductCard` keeps its own item count and calls `addToCart` to update the total.

## 🔮 Future Improvements

- Cart page with quantity controls and total price
- Remove items from the cart
- Keep item counts when searching
- Persist the cart with `localStorage`
- Connect to a backend API
