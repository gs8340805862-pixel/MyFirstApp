# QuickCart

QuickCart is a responsive, front-end-only grocery shopping demo built with React and Vite. Browse a sample catalog, filter and search products, manage a cart saved in browser LocalStorage, and try a validated sample checkout.

> **Demo only:** Products and orders are sample data. Checkout is not connected to a server, and no payment is collected. Use made-up contact and address details; form data stays in the current page session.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Install and run

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`) in your browser. Vite's development server supports hot reloading as you edit files.

## Build for production

```bash
npm run build
npm run preview
```

The optimized static site is created in `dist`. `npm run preview` serves that build locally so you can check it before deployment.

## Free deployment

This static demo can be deployed on a free static hosting plan, such as **GitHub Pages**, **Netlify**, or **Cloudflare Pages**:

1. Run `npm run build`.
2. Deploy the contents of the `dist` folder using your host's static-site instructions.
3. If connecting a Git repository, configure the build command as `npm run build` and the publish/output folder as `dist`.

The project does not need environment variables, a backend, a database, or a paid service. Product photos and the optional Google Fonts stylesheet are loaded from external image/font hosts, so those visuals need an internet connection.

## Project structure

```text
quickcart/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                  # App state, navigation, search and cart behavior
    ├── main.jsx                 # React entry point
    ├── styles.css               # Responsive design system and page styles
    ├── data/
    │   └── products.js          # Sample products, categories and image helper
    └── components/
        ├── CartPage.jsx
        ├── CategoryStrip.jsx
        ├── CheckoutPage.jsx
        ├── Footer.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── OrderConfirmation.jsx
        ├── ProductCard.jsx
        └── ProductGrid.jsx
```

## Features

- Responsive home and product views, with category filtering and text search.
- Cart quantity controls, remove actions, subtotal, and a sample delivery fee.
- Cart persistence in LocalStorage, with invalid or unavailable storage handled in the UI.
- Checkout validation for name, Indian mobile number, address, and six-digit pincode.
- Sample order ID and confirmation; placing a sample order clears the cart.
- No payment gateway or real order submission.

## Notes

- The cart is stored in this browser only under the `quickcart-cart` LocalStorage key.
- Customer checkout values are kept in React memory for the demo confirmation only; they are not sent to a service or saved to LocalStorage.
- Clear the site's browser storage to reset the saved cart.
