# API Key Management Frontend

A modern React frontend for API subscription and key management platform built with Vite, TailwindCSS, and React Router.

## 🚀 Features

- **Secure Authentication** - JWT-based authentication with protected routes
- **API Key Management** - Generate, view, and delete API keys
- **Usage Tracking** - Real-time usage statistics with interactive charts
- **Subscription Plans** - Multiple tiers (Free, Basic, Pro, Business)
- **Responsive Design** - Mobile-first design with dark mode support
- **Real-time Updates** - Automatic data refresh every 30 seconds

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend API server running (default: http://localhost:8080)

## 🛠️ Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file (or copy from `.env.example`):

```bash
VITE_API_BASE_URL=http://localhost:8080
```

3. Start development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── api/              # API client and endpoints
│   ├── client.js     # Axios instance with interceptors
│   ├── auth.js       # Authentication API calls
│   └── keys.js       # API keys management
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── PlanCard.jsx
│   ├── Modal.jsx
│   ├── Loading.jsx
│   └── ProtectedRoute.jsx
├── context/          # React contexts
│   └── AuthContext.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Plans.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── Dashboard.jsx
├── utils/           # Utility functions
│   └── cn.js        # className utility
├── App.jsx          # Main app component with routing
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 📡 API Endpoints

The frontend expects the following backend endpoints:

### Authentication
- `POST /v1/auth/login` - User login
- `POST /v1/auth/signup` - User registration
- `GET /v1/auth/me` - Get current user

### API Keys
- `GET /v1/admin/keys` - Get all user's API keys
- `POST /v1/admin/keys` - Create new API key
- `DELETE /v1/admin/keys/:id` - Delete API key

### Usage
- `GET /v1/reverse` - Get usage statistics

### Plans
- `GET /v1/plans` - Get available subscription plans

## 🎨 Customization

### Colors & Theme

Edit `tailwind.config.js` and `src/index.css` to customize colors and theming.

### API Base URL

Update `VITE_API_BASE_URL` in `.env` file to point to your backend server.

## 🧪 Development

- **Hot Reload**: Vite provides instant HMR (Hot Module Replacement)
- **Linting**: ESLint is configured for code quality
- **Build**: Run `npm run build` to create production build
- **Preview**: Run `npm run preview` to preview production build

## 📦 Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🔒 Security Notes

- API tokens are stored in `localStorage` (consider using httpOnly cookies for production)
- All API requests include authentication headers automatically
- Protected routes redirect unauthenticated users to login

## 📝 Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:8080)

## 🐛 Troubleshooting

### CORS Issues
Ensure your backend has CORS configured to allow requests from your frontend URL.

### Authentication Not Working
- Check that tokens are being stored in localStorage
- Verify the backend JWT token format matches expectations
- Check browser console for errors

### API Errors
- Verify `VITE_API_BASE_URL` is correct in `.env`
- Check backend server is running
- Review network tab in browser dev tools

## 📞 Support

For support, contact: https://t.me/tomaMA212

## 📄 License

This project is proprietary software.
