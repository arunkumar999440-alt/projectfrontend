# Library Management System

React and Vite frontend for the library inventory and member workflows.

## Development

Set `VITE_API_URL` to the backend origin or its `/api` URL if using a backend other than the configured deployment. The frontend sends API requests with credentials so the HTTP-only session cookie is included.

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Backend and sample data

Configure `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in the backend environment. `CLIENT_URL` may contain local and deployed frontend origins separated by `|` or commas. The deployed Vercel origin is also allowed by the backend.

To insert the built-in sample books into the configured database:

```bash
cd ../backend
npm install
npm run seed
```

The seed is safe to run more than once. It preserves existing inventory and transaction records, uses the current admin as creator when available, and does not create a default admin account.
