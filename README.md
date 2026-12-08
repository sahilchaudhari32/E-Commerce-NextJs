# E-Commerce-NextJs

Full-stack Next.js App Router e-commerce storefront (`E-Commerce-Store`) backed by an Express REST API (`server`) with optional MongoDB support.

## Project Structure

```text
E-Commerce-NextJs/
├── E-Commerce-Store/   # Next.js 16 App Router storefront & admin dashboard
└── server/             # Express 5 REST API & product dataset (port 4000)
```

## Getting Started

### 1. Start the Backend Server

```bash
cd server
npm install
npm start
```

The Express API runs on `http://localhost:4000` with endpoints:
- `GET /products` (supports `category`, `subCategory`, `page`, `limit`)
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

### 2. Start the Next.js Frontend (`E-Commerce-Store`)

```bash
cd E-Commerce-Store
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
