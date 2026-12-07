# ⚡ Voltline

A responsive tech e-commerce app built with React and TypeScript. Browse products, save favourites to a wishlist, manage a cart, and switch between light and dark mode.

**Live demo:** https://voltline-tech-store.vercel.app/

![Voltline homepage on desktop](docs/screenshots/home-desktop.png)

## Screenshots

| Products                                        | Product details                                               |
| ----------------------------------------------- | ------------------------------------------------------------- |
| ![Products page](docs/screenshots/products.png) | ![Product details page](docs/screenshots/product-details.png) |

| Cart                                    | Wishlist                                        |
| --------------------------------------- | ----------------------------------------------- |
| ![Cart page](docs/screenshots/cart.png) | ![Wishlist page](docs/screenshots/wishlist.png) |

| Mobile (light)                                          | Mobile (dark)                                         |
| ------------------------------------------------------- | ----------------------------------------------------- |
| ![Mobile light mode](docs/screenshots/mobile-light.png) | ![Mobile dark mode](docs/screenshots/mobile-dark.png) |

## Features

- Browse products and open a detail page for each one (`/products/:id`)
- Search products and filter them by category
- Shopping cart: add, remove and change quantities, with a running total
- Wishlist: save and remove favourite products
- Cart and wishlist persist in `localStorage`
- Light and dark mode, remembered between visits
- Toast notifications for user actions
- Responsive layout, including a mobile-friendly navbar
- Client-side routing with a custom "page not found" screen

## Tech stack

- React 18 and TypeScript
- Vite
- React Router
- Context API with `useReducer`
- React Toastify
- CSS with custom properties (theme variables)
- Deployed on Vercel

## Key decisions

- **Context + `useReducer` for the cart.** Cart changes (add, remove, set quantity) are a small set of clear actions, so a reducer keeps the update logic in one place and makes state changes predictable. Totals and counts are derived from the items rather than stored separately.
- **Theme switching with CSS variables.** The `dark` class is set on the `<html>` element, so one set of variables restyles the whole page, including the background behind the app. The choice is saved in `localStorage`.
- **Typed data.** Products, cart items and context values have TypeScript interfaces, so a wrong field name is caught at compile time.
- **SPA routing on Vercel.** A `vercel.json` rewrite sends every path to `index.html`, so refreshing on a route like `/products/1` works.
- **Mobile navbar.** On small screens the logo and theme button share the first row and the links wrap onto their own row, using `flex-wrap` and a media query.

## Getting started

```bash
git clone https://github.com/AleksaDej00/voltline.git
cd voltline
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/   shared UI such as Header and product cards
├── pages/        Home, Products, ProductDetail, Cart, Favorites, NotFound
├── cart.tsx      cart context and reducer
├── favorites.tsx wishlist context
├── data.ts       product data
├── types.ts      TypeScript interfaces
└── App.tsx       routes and theme handling
```

## Future improvements

- Real product images instead of emoji placeholders
- A checkout flow
- A backend and user authentication
- Tests for the cart reducer and key components
- Sorting products by price and rating

## Author

**Aleksa Dejanović**

- GitHub: [AleksaDej00](https://github.com/AleksaDej00)
- LinkedIn: https://www.linkedin.com/in/aleksa-dejanovic
