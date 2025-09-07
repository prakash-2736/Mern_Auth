# Server - MERN Authentication Backend

This is the backend server for the MERN Authentication system built with Node.js, Express.js, and MongoDB.

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling for Node.js
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing library
- **Nodemailer** - Email sending functionality
- **CORS** - Cross-Origin Resource Sharing
- **Cookie Parser** - Parse HTTP request cookies
- **dotenv** - Environment variable management

## 📁 Project Structure

```
server/
├── config/
│   ├── emailTemplate.js    # Email templates for verification/reset
│   ├── mongodb.js          # MongoDB connection configuration
│   └── nodemailer.js       # Email service configuration
├── controllers/
│   ├── authController.js   # Authentication logic (login, register, etc.)
│   └── userController.js   # User management logic
├── middleware/
│   └── userAuth.js         # JWT authentication middleware
├── model/
│   └── userModel.js        # User schema and model
├── routes/
│   ├── authRoutes.js       # Authentication routes
│   └── userRoutes.js       # User management routes
├── .env                    # Environment variables (create this)
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies and scripts
└── server.js              # Main server entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Navigate to server directory**

   ```bash
   cd server
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   touch .env
   ```

### Environment Variables

Create a `.env` file in the server root with the following variables:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/mern_auth
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/mern_auth

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_key_minimum_32_characters
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Frontend URL (for CORS and email links)
CLIENT_URL=http://localhost:5173

# Email Templates
EMAIL_FROM=noreply@yourapp.com
EMAIL_FROM_NAME=Your App Name
```

### Gmail Setup for Email

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

### Running the Server

#### Development Mode

```bash
npm run server
```

This uses nodemon for auto-restart on file changes.

#### Production Mode

```bash
npm start
```

The server will run on `http://localhost:5000` (or your specified PORT).

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

#### Register User

- **POST** `/api/auth/register`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: User object + verification email sent

#### Login User

- **POST** `/api/auth/login`
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**: User object + JWT cookie set

#### Logout User

- **POST** `/api/auth/logout`
- **Headers**: JWT cookie required
- **Response**: Success message + cookie cleared

#### Verify Email

- **POST** `/api/auth/verify-email`
- **Body**:
  ```json
  {
    "token": "verification_token_from_email"
  }
  ```
- **Response**: Success message

#### Forgot Password

- **POST** `/api/auth/forgot-password`
- **Body**:
  ```json
  {
    "email": "john@example.com"
  }
  ```
- **Response**: Success message + reset email sent

#### Reset Password

- **POST** `/api/auth/reset-password`
- **Body**:
  ```json
  {
    "token": "reset_token_from_email",
    "password": "newpassword123"
  }
  ```
- **Response**: Success message

### User Routes (`/api/user`)

#### Get User Profile

- **GET** `/api/user/profile`
- **Headers**: JWT cookie required
- **Response**: User profile data

#### Update User Profile

- **PUT** `/api/user/profile`
- **Headers**: JWT cookie required
- **Body**:
  ```json
  {
    "name": "Updated Name",
    "email": "updated@example.com"
  }
  ```
- **Response**: Updated user object

## 🔒 Security Features

### Password Security

- **bcryptjs** hashing with salt rounds
- Minimum password length validation
- Password reset tokens with expiration

### JWT Authentication

- HTTP-only cookies for token storage
- Token expiration (7 days default)
- Secure token generation and validation

### Email Security

- Verification tokens with expiration
- Rate limiting for email requests
- Secure email templates

### CORS Configuration

- Configured for specific client origin
- Credentials support for cookies
- Preflight request handling

## 🗃️ Database Schema

### User Model

```javascript
{
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  verifyOtp: String,
  verifyOtpExpiresAt: Date,
  resetOtp: String,
  resetOtpExpiresAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🧪 Testing

### Manual Testing with Postman/Thunder Client

1. **Register a new user**
2. **Check email for verification**
3. **Verify email with token**
4. **Login with credentials**
5. **Access protected routes**
6. **Test password reset flow**

### Example Test Data

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123456"
}
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**

   ```bash
   # Check if MongoDB is running
   sudo systemctl status mongod

   # Start MongoDB (Linux)
   sudo systemctl start mongod

   # Check connection string in .env
   ```

2. **Email Not Sending**

   ```bash
   # Verify email credentials
   # Check Gmail app password
   # Ensure less secure apps enabled
   ```

3. **JWT Token Issues**

   ```bash
   # Verify JWT_SECRET is set
   # Check cookie settings
   # Ensure proper CORS configuration
   ```

4. **CORS Errors**
   ```bash
   # Verify CLIENT_URL in .env
   # Check CORS middleware configuration
   # Ensure credentials: true on frontend
   ```

### Debug Mode

Set `NODE_ENV=development` and add console logs:

```javascript
console.log("Environment:", process.env.NODE_ENV);
console.log("Database URL:", process.env.MONGODB_URI);
```

## 🔧 Development Scripts

```bash
# Start development server with nodemon
npm run server

# Start production server
npm start

# Install new package
npm install package-name

# Check for updates
npm audit
```

## 📝 Environment Variables Reference

| Variable      | Description                 | Example                               |
| ------------- | --------------------------- | ------------------------------------- |
| `MONGODB_URI` | MongoDB connection string   | `mongodb://localhost:27017/mern_auth` |
| `JWT_SECRET`  | Secret key for JWT tokens   | `your_32_char_secret_key`             |
| `PORT`        | Server port                 | `5000`                                |
| `EMAIL_HOST`  | SMTP host                   | `smtp.gmail.com`                      |
| `EMAIL_PORT`  | SMTP port                   | `587`                                 |
| `EMAIL_USER`  | Email username              | `your_email@gmail.com`                |
| `EMAIL_PASS`  | Email password/app password | `your_app_password`                   |
| `CLIENT_URL`  | Frontend URL                | `http://localhost:5173`               |

## 🚀 Deployment

### Heroku Deployment

1. Install Heroku CLI
2. Create Heroku app
3. Set environment variables
4. Deploy with Git

### Digital Ocean/AWS

1. Set up server instance
2. Install Node.js and MongoDB
3. Clone repository
4. Set environment variables
5. Use PM2 for process management

---

**Server is ready to handle authentication requests! 🚀**
