# Client - MERN Authentication Frontend

This is the frontend React application for the MERN Authentication system built with React, Vite, and Tailwind CSS.

## 🛠️ Technologies Used

- **React** - UI library for building user interfaces
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React Toastify** - Toast notifications
- **React Context** - State management

## 📁 Project Structure

```
client/
├── public/
│   ├── bg_img.png          # Background image
│   └── favicon.svg         # Website favicon
├── src/
│   ├── assets/
│   │   ├── images/         # All images and icons
│   │   ├── assets.js       # Asset exports
│   │   └── emailTemplates.js # Email template data
│   ├── components/
│   │   ├── Header.jsx      # Page header component
│   │   └── NavBar.jsx      # Navigation component
│   ├── context/
│   │   └── appContext.jsx  # Global state management
│   ├── pages/
│   │   ├── HomePage.jsx    # Protected dashboard
│   │   ├── Login.jsx       # Login/Register page
│   │   ├── EmailVerify.jsx # Email verification page
│   │   └── ResetPass.jsx   # Password reset page
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── .eslintrc.js            # ESLint configuration
├── jsconfig.json           # JavaScript project config
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
└── vite.config.js          # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Running backend server

### Installation

1. **Navigate to client directory**

   ```bash
   cd client
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment file** (optional)
   ```bash
   touch .env
   ```

### Environment Variables

Create a `.env` file in the client root (optional):

```env
# Backend API URL
VITE_API_URL=http://localhost:5000

# App Configuration
VITE_APP_NAME=MERN Auth
VITE_APP_VERSION=1.0.0
```

### Running the Application

#### Development Mode

```bash
npm run dev
```

The application will run on `http://localhost:5173`

#### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder

#### Preview Production Build

```bash
npm run preview
```

#### Lint Code

```bash
npm run lint
```

## 🎨 UI Components

### Pages

#### Login.jsx

- User registration and login forms
- Form validation and error handling
- Redirect after successful authentication

#### HomePage.jsx

- Protected dashboard for authenticated users
- User profile display
- Logout functionality

#### EmailVerify.jsx

- Email verification interface
- Token verification from URL parameters
- Success/error feedback

#### ResetPass.jsx

- Password reset form
- Token validation
- New password confirmation

### Components

#### NavBar.jsx

- Navigation menu with authentication state
- Dynamic menu items based on user status
- Responsive design

#### Header.jsx

- Page headers with context-aware content
- User greeting and status
- Breadcrumb navigation

## 🔄 State Management

### App Context (`appContext.jsx`)

```javascript
const AppContext = {
  // User state
  isLoggedIn: false,
  userData: null,

  // UI state
  loading: false,
  error: null,

  // Methods
  login: (userData) => {},
  logout: () => {},
  updateUser: (data) => {},
  setLoading: (status) => {},
  setError: (message) => {},
};
```

### Usage Example

```javascript
import { useContext } from "react";
import { AppContext } from "../context/appContext";

function MyComponent() {
  const { isLoggedIn, userData, login } = useContext(AppContext);

  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome, {userData.name}!</h1>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}
```

## 🌐 API Integration

### Axios Configuration

Base configuration in main application:

```javascript
import axios from "axios";

axios.defaults.baseURL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";
axios.defaults.withCredentials = true;
```

### API Calls Examples

#### Authentication

```javascript
// Register user
const register = async (userData) => {
  const response = await axios.post("/api/auth/register", userData);
  return response.data;
};

// Login user
const login = async (credentials) => {
  const response = await axios.post("/api/auth/login", credentials);
  return response.data;
};

// Logout user
const logout = async () => {
  const response = await axios.post("/api/auth/logout");
  return response.data;
};
```

#### User Management

```javascript
// Get user profile
const getProfile = async () => {
  const response = await axios.get("/api/user/profile");
  return response.data;
};

// Update profile
const updateProfile = async (userData) => {
  const response = await axios.put("/api/user/profile", userData);
  return response.data;
};
```

## 🎨 Styling with Tailwind CSS

### Configuration

Tailwind is configured in `tailwind.config.js`:

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3B82F6",
        secondary: "#64748B",
      },
    },
  },
  plugins: [],
};
```

### Common Classes Used

```css
/* Layout */
.container {
  @apply max-w-7xl mx-auto px-4;
}
.flex-center {
  @apply flex items-center justify-center;
}

/* Buttons */
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg;
}
.btn-secondary {
  @apply bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg;
}

/* Forms */
.form-input {
  @apply w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500;
}
.form-label {
  @apply block text-sm font-medium text-gray-700 mb-2;
}
```

## 🚦 Routing

### Route Configuration

```javascript
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/email-verify" element={<EmailVerify />} />
        <Route path="/reset-password" element={<ResetPass />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
```

### Protected Routes

```javascript
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useContext(AppContext);

  return isLoggedIn ? children : <Navigate to="/login" />;
}
```

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile First Approach */
/* sm: 640px */
/* md: 768px */
/* lg: 1024px */
/* xl: 1280px */
/* 2xl: 1536px */
```

### Example Usage

```html
<div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
  <!-- Responsive grid item -->
</div>
```

## 🔔 Notifications

### Toast Setup

```javascript
import { toast } from "react-toastify";

// Success notification
toast.success("Login successful!");

// Error notification
toast.error("Invalid credentials");

// Info notification
toast.info("Check your email for verification");
```

### Configuration

```javascript
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      {/* Your app components */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}
```

## 🧪 Development

### Code Organization

1. **Components**: Reusable UI components
2. **Pages**: Full page components
3. **Context**: Global state management
4. **Assets**: Static files and utilities

### Best Practices

1. **Component Structure**:

   ```javascript
   // Import dependencies
   import React, { useState, useContext } from "react";

   // Component definition
   function MyComponent({ prop1, prop2 }) {
     // Hooks
     const [state, setState] = useState("");
     const context = useContext(AppContext);

     // Event handlers
     const handleClick = () => {};

     // Render
     return <div>Content</div>;
   }

   export default MyComponent;
   ```

2. **Error Handling**:
   ```javascript
   try {
     const response = await apiCall();
     // Handle success
   } catch (error) {
     console.error("Error:", error);
     toast.error(error.response?.data?.message || "Something went wrong");
   }
   ```

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Failed**

   ```bash
   # Check if backend server is running
   # Verify VITE_API_URL in .env
   # Check CORS configuration on backend
   ```

2. **Build Errors**

   ```bash
   # Clear node modules and reinstall
   rm -rf node_modules package-lock.json
   npm install

   # Clear Vite cache
   rm -rf .vite
   ```

3. **Styling Issues**

   ```bash
   # Ensure Tailwind is properly configured
   # Check if classes are being purged
   # Verify import order in main.jsx
   ```

4. **Routing Problems**
   ```bash
   # Check React Router setup
   # Verify route paths
   # Ensure BrowserRouter is configured
   ```

## 🚀 Deployment

### Netlify Deployment

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy to Netlify**

   - Drag `dist` folder to Netlify
   - Or connect GitHub repository

3. **Configure redirects**
   Create `public/_redirects`:
   ```
   /*    /index.html   200
   ```

### Vercel Deployment

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

### Environment Variables for Production

Set these in your hosting platform:

```env
VITE_API_URL=https://your-backend-url.com
```

## 📦 Build Optimization

### Vite Configuration

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
        },
      },
    },
  },
});
```

### Performance Tips

1. **Code Splitting**: Use React.lazy() for route-based splitting
2. **Image Optimization**: Use appropriate formats and sizes
3. **Bundle Analysis**: Use `npm run build -- --analyze`

---

**Frontend is ready to provide amazing user experience! ✨**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
