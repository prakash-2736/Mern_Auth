# MERN Authentication System

A full-stack authentication system built with MongoDB, Express.js, React, and Node.js. This project provides secure user authentication with features like registration, login, email verification, and password reset functionality.

## 🚀 Features

- **User Authentication**: Secure login and registration
- **Email Verification**: Email-based account verification
- **Password Reset**: Secure password reset via email
- **JWT Authentication**: Token-based authentication system
- **Protected Routes**: Client and server-side route protection
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Real-time Notifications**: Toast notifications for user feedback

## 🛠️ Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email sending functionality
- **CORS** - Cross-origin resource sharing

### Frontend

- **React** - UI library
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Toastify** - Toast notifications

## 📁 Project Structure

```
Mern_auth/
├── client/                 # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── assets/        # Images, icons, utilities
│   │   ├── components/    # Reusable React components
│   │   ├── context/       # React context for state management
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
├── server/                # Node.js backend application
│   ├── config/           # Database and email configuration
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Custom middleware
│   ├── model/           # Database models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── package.json     # Backend dependencies
└── README.md           # This file
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/prakash-2736/Mern_Auth.git
   cd Mern_auth
   ```

2. **Install server dependencies**

   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Environment Setup

1. **Server Environment Variables**

   Create a `.env` file in the `server` directory:

   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/mern_auth
   # or use MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/mern_auth

   # JWT Secret
   JWT_SECRET=your_super_secure_jwt_secret_key_here

   # Email Configuration (using Gmail as example)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password

   # Frontend URL
   CLIENT_URL=http://localhost:5173

   # Server Port
   PORT=5000
   ```

2. **Client Environment Variables** (Optional)

   Create a `.env` file in the `client` directory:

   ```env
   VITE_API_URL=http://localhost:5000
   ```

### Running the Application

#### Development Mode

1. **Start the backend server**

   ```bash
   cd server
   npm run server
   ```

   Server will run on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```
   Client will run on `http://localhost:5173`

#### Production Mode

1. **Build the client**

   ```bash
   cd client
   npm run build
   ```

2. **Start the server**
   ```bash
   cd server
   npm start
   ```

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `POST /verify-email` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password

### User Routes (`/api/user`)

- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)

## 🔐 Authentication Flow

1. **Registration**: User creates account → Email verification sent
2. **Email Verification**: User clicks email link → Account activated
3. **Login**: User logs in → JWT token issued → Stored in HTTP-only cookie
4. **Protected Access**: JWT verified on each request to protected routes
5. **Password Reset**: User requests reset → Email sent → Password updated

## 🎨 UI Components

- **NavBar**: Navigation with authentication state
- **Header**: Page headers with user context
- **Login**: Authentication form
- **EmailVerify**: Email verification interface
- **ResetPass**: Password reset functionality
- **HomePage**: Protected dashboard

## 🔧 Development

### Code Structure

- Follow component-based architecture
- Use React hooks for state management
- Implement error boundaries
- Use TypeScript for better type safety (future enhancement)

### API Integration

- Centralized API calls using Axios
- Error handling with try-catch blocks
- Loading states for better UX

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**

   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access for MongoDB Atlas

2. **Email Not Sending**

   - Check email credentials in `.env`
   - Enable "Less secure app access" for Gmail
   - Use App Passwords for Gmail

3. **CORS Issues**

   - Verify CLIENT_URL in server `.env`
   - Check CORS configuration in server

4. **JWT Token Issues**
   - Ensure JWT_SECRET is set
   - Check token expiration settings
   - Verify cookie configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Prakash**

- GitHub: [@prakash-2736](https://github.com/prakash-2736)

## 🙏 Acknowledgments

- React team for the amazing library
- Express.js community
- MongoDB team
- All open-source contributors

---

**Happy Coding! 🚀**
