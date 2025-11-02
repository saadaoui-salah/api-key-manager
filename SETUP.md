# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

Create a `.env` file in the root directory:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

Replace `http://localhost:8080` with your actual backend API URL.

## Step 3: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Step 4: Build for Production

```bash
npm run build
```

## Expected Backend API Endpoints

The frontend expects the following backend endpoints to be available:

### Authentication
- `POST /v1/auth/login` - Returns `{ token: string, user: object }`
- `POST /v1/auth/signup` - Returns `{ token: string, user: object }`
- `GET /v1/auth/me` - Returns current user info

### API Keys
- `GET /v1/admin/keys` - Returns `{ keys: [{ id, name, key/api_key, created_at }] }`
- `POST /v1/admin/keys` - Body: `{ name: string }`, Returns `{ key: string }`
- `DELETE /v1/admin/keys/:id` - Deletes key

### Usage Statistics
- `GET /v1/reverse` - Returns `{ today: number, month: number, daily_usage: { date: count } }`

## Troubleshooting

- **CORS Errors**: Ensure backend allows requests from frontend origin
- **404 on Routes**: Ensure backend supports the routes or use a proxy
- **Auth Issues**: Check browser console and network tab for API responses

## Features Implemented

✅ All 6 required pages (Home, About, Plans, Login, Signup, Dashboard)  
✅ Protected routes with authentication  
✅ API key management (create, view, delete)  
✅ Usage tracking with Recharts  
✅ Responsive design with TailwindCSS  
✅ Form validation with React Hook Form + Zod  
✅ Toast notifications  
✅ Loading states  
✅ Dark mode support (via Tailwind classes)  
✅ Mobile-responsive navigation
