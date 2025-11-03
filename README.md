## Ecommerce App (Monorepo)

A full‑stack ecommerce application with a customer storefront (`frontend`), an admin dashboard (`admin`), and an Express/MongoDB API (`backend`).

### Features
- User auth: Register/Login with JWT
- Product catalog: List, view single product, bestseller support, sizes, categories
- Cart: Add/update items (per size)
- Admin dashboard: Add/remove products with image uploads to Cloudinary
- Images: Cloudinary storage via multipart uploads

### Tech Stack
- Frontend/Admin: React, Vite, React Router, Tailwind CSS, Axios, React Toastify
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Multer, Cloudinary

### Project Structure
```
ecommerce-app/
  admin/       # Admin dashboard (Vite + React + Tailwind)
  backend/     # REST API (Express + MongoDB)
  frontend/    # Customer storefront (Vite + React + Tailwind)
```

## Prerequisites
- Node.js 18+ (recommended)
- npm 9+
- MongoDB instance/cluster
- Cloudinary account (for product images)

## Environment Variables
Create a `.env` file in each workspace as needed.

### Backend (`backend/.env`)
```
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster-host>
JWT_SECRET=your_jwt_secret

# Admin login (server-side check)
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=strongpassword

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
```
Notes:
- The app connects to `${MONGODB_URI}/e-commerce` internally; provide the base Mongo URI without a trailing database name.

### Frontend (`frontend/.env`)
```
VITE_BACKEND_URL=http://localhost:4000
```

### Admin (`admin/.env`)
```
VITE_BACKEND_URL=http://localhost:4000
```

## Installation
Run these in three separate terminals (or sequentially):

```bash
# 1) Backend
cd backend
npm install

# 2) Frontend
cd ../frontend
npm install

# 3) Admin
cd ../admin
npm install
```

## Development
Start each workspace in its own terminal:

```bash
# Backend (http://localhost:4000)
cd backend
npm run server   # uses nodemon
# or: npm start  # plain node

# Frontend (Vite dev server, usually http://localhost:5173)
cd ../frontend
npm run dev

# Admin (Vite dev server, usually http://localhost:5173 or 5174)
cd ../admin
npm run dev
```
If ports collide, Vite will choose the next available port. Ensure `VITE_BACKEND_URL` points to the backend port.

## API Overview (Backend)
Base URL: `http://localhost:4000`

### Health
- `GET /` → "API Working"

### Auth/User (`/api/user`)
- `POST /register` → Register user
  - body: `{ name, email, password }`
  - returns: `{ success, token? }`
- `POST /login` → Login user
  - body: `{ email, password }`
  - returns: `{ success, token? }`
- `POST /admin` → Admin login
  - body: `{ email, password }`
  - returns: `{ success, token? }`

### Products (`/api/product`)
- `GET /list` → List all products
  - returns: `{ success, products }`
- `POST /single` → Get one product by id
  - body: `{ productId }`
  - returns: `{ success, product }`
- `POST /add` (admin only) → Create product with images
  - headers: `{ token: <admin_jwt> }`
  - multipart form-data fields:
    - `name`, `description`, `price`, `category`, `subCategory`, `sizes` (JSON string), `bestseller` ("true"/"false")
    - `image1`, `image2`, `image3`, `image4` (each maxCount 1)
- `POST /remove` (admin only)
  - headers: `{ token: <admin_jwt> }`
  - body: `{ id }`

### Cart (`/api/cart`)
Authenticated routes require a JWT header. The middleware currently expects a header named `token` with the raw JWT string.

- `GET /add` → Add an item to cart
  - headers: `{ token: <user_jwt> }`
  - body: `{ itemId, size }`
- `POST /get` → Get cart items
  - headers: `{ token: <user_jwt> }`
  - body: `{ userId }` (derived from token server-side)
- `POST /update` → Update quantity
  - headers: `{ token: <user_jwt> }`
  - body: `{ itemId, size, quantity }`

## Frontend and Admin configuration
- Both `frontend` and `admin` read `VITE_BACKEND_URL` to call the API.
- The admin dashboard requires the admin token (from `POST /api/user/admin`) and uses it in the `token` header for admin routes.

## Common Scripts
- Backend: `npm run server` (dev via nodemon), `npm start`
- Frontend/Admin: `npm run dev`, `npm run build`, `npm run preview`

## Notes
- Image upload uses Cloudinary; ensure all Cloudinary env vars are set.
- JWT is expected in the `token` request header by the backend middleware.
- Some client calls and server routes may differ in HTTP verb or header names. If you encounter 401s or route errors, verify:
  - The verb matches the route (`GET` vs `POST`).
  - The header name is `token` and contains only the JWT (no `Bearer` prefix).
  - `VITE_BACKEND_URL` points to the running backend.

## Detailed Structure

### Root
- `admin/`: React + Vite admin dashboard for managing products and viewing orders.
- `backend/`: Express API server with MongoDB, authentication, product and cart logic.
- `frontend/`: React + Vite customer storefront.

### Backend (`backend/`)
- `server.js`: Express app entry point; loads env, connects MongoDB/Cloudinary, registers middleware, and mounts routes:
  - `app.use('/api/user', userRouter)`
  - `app.use('/api/product', productRouter)`
  - `app.use('/api/cart', cartRoute)`
- `config/`
  - `mongodb.js`: Connects to MongoDB using `MONGODB_URI` (appends `/e-commerce`).
  - `cloudinary.js`: Configures Cloudinary with `CLOUDINARY_*` env vars.
- `controllers/`
  - `userController.js`:
    - `registerUser`: Validates, hashes password, creates user, returns JWT (`JWT_SECRET`).
    - `loginUser`: Verifies credentials, returns JWT.
    - `adminLogin`: Validates admin creds from env and returns admin token.
  - `productController.js`:
    - `addProduct`: Parses fields, uploads images via Cloudinary, creates product.
    - `listProducts`: Returns all products.
    - `removeProduct`: Deletes product by id.
    - `singleProduct`: Returns one product by `productId`.
  - `cartController.js`:
    - `addToCart`: Adds/increments item size for the authenticated user.
    - `getCartItems`: Returns cart for the authenticated user.
    - `updateCartItem`: Updates quantity for an item size.
- `middleware/`
  - `auth.js`: Verifies user JWT from `token` header and attaches `userId` to `req.body`.
  - `adminAuth.js`: Verifies admin token from `token` header for protected product routes.
  - `multer.js`: Configures multipart/form-data file uploads for product images.
- `models/`
  - `userModel.js`: Mongoose schema for users, including `cartData` map.
  - `productModel.js`: Mongoose schema for products with `image[]`, `sizes[]`, etc.
- `routes/`
  - `userRoute.js`: `POST /register`, `POST /login`, `POST /admin`.
  - `productRouter.js`: `GET /list`, `POST /single`, `POST /add` (admin + upload), `POST /remove` (admin).
  - `cartRoute.js`: `GET /add`, `POST /get`, `POST /update` (all require user auth).

### Frontend (`frontend/`)
- `src/App.jsx`: App routes and layout for customer experience.
- `src/context/ShopContext.jsx`: Global state and API client
  - Reads `VITE_BACKEND_URL`.
  - Handles: `addToCart`, `updateQuantity`, `getCartAmount`, `getProductsData`, `getUserCart`, token persistence.
- `src/components/`: UI components (e.g., `Navbar.jsx`, `Hero.jsx`, `ProductItem.jsx`, `RelatedProducts.jsx`, `CartTotal.jsx`).
- `src/pages/`: Page-level routes (`Home.jsx`, `Collection.jsx`, `Product.jsx`, `Cart.jsx`, `Login.jsx`, `Orders.jsx`, `PlaceOrder.jsx`, `Profile.jsx`, `About.jsx`, `Contact.jsx`).
- `src/assets/`: Images and asset manifest (`assets.js`).

### Admin (`admin/`)
- `src/App.jsx`: Admin layout and routing; reads `VITE_BACKEND_URL`; manages admin token in localStorage.
- `src/components/`:
  - `Login.jsx`: Admin login form, obtains admin token via `/api/user/admin`.
  - `Navbar.jsx`, `Sidebar.jsx`: Shell and navigation.
- `src/pages/`:
  - `Add.jsx`: Create product (multipart upload of `image1..image4`).
  - `List.jsx`: List products, remove product.
  - `Orders.jsx`: Orders screen scaffold.
- `src/assets/`: Admin-specific images/icons.

### Build and Tooling
- Vite dev servers for `frontend` and `admin` (`npm run dev`).
- Backend dev via nodemon (`npm run server`) or Node (`npm start`).
- Tailwind CSS configured in both `frontend` and `admin`.

## License
This project is provided as-is without warranty. Add your preferred license if needed.
