# Live Class - MERN Stack Video Learning Platform

A full-stack web application for hosting and joining live classes with real-time video streaming, authentication, and session management.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Usage](#usage)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- **Live Video Sessions** - Real-time video communication powered by Zego SDK
- **User Authentication** - Secure JWT-based authentication
- **Session Management** - Create, join, and manage live classes
- **Dashboard** - Personal dashboard for instructors and students
- **Responsive Design** - Mobile-friendly UI with Tailwind CSS
- **Participant Management** - Track active participants in sessions
- **Session History** - View past and upcoming sessions

## 🛠️ Tech Stack

### Frontend
- **React** 18.3.1 - UI library
- **React Router** 7.13.0 - Client-side routing
- **Axios** 1.13.4 - HTTP client
- **Tailwind CSS** 3.4.19 - Styling
- **Zego UIKit** 2.17.2 - Video streaming
- **React Hot Toast** 2.6.0 - Notifications
- **React Icons** 5.5.0 - Icon library

### Backend
- **Node.js/Express** 5.2.1 - Server framework
- **MongoDB** 7.0.0 - Database
- **Mongoose** 9.1.5 - ODM
- **JWT** 9.0.3 - Authentication
- **Bcrypt** 3.0.3 - Password hashing
- **Cors** 2.8.6 - Cross-origin requests
- **Nodemon** 3.1.11 - Development auto-reload

## 📦 Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or Atlas cloud database)
- Zego credentials (optional, for video functionality)

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd live-class-main
```

### 2. Install Dependencies

**Server:**
```bash
cd server
npm install
```

**Client:**
```bash
cd ../client
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the `server` directory:

```env
# MongoDB
MONGO_URI=mongodb://localhost:27017/liveclass

# Server Configuration
PORT=5000
CLIENT_URL=http://localhost:3000

# JWT
JWT_SECRET=your_secure_jwt_secret_key

# Zego (Optional)
ZEGO_APP_ID=your_zego_app_id
ZEGO_SERVER_SECRET=your_zego_server_secret
```

## ▶️ Running the Project

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```
Client runs on `http://localhost:3000`

### Production Build

**Build Frontend:**
```bash
cd client
npm run build
```

**Start Backend (Production):**
```bash
cd server
npm start
```

## 📁 Project Structure

```
live-class-main/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React Context (Auth, Sessions)
│   │   ├── hooks/            # Custom hooks
│   │   ├── service/          # API calls, Zego SDK
│   │   ├── utils/            # Helpers and constants
│   │   └── App.js            # Main app component
│   └── public/               # Static assets
│
└── server/                    # Express backend
    ├── controllers/          # Business logic
    ├── routes/               # API routes
    ├── model/                # MongoDB schemas
    ├── middleware/           # Auth, error handling
    ├── config/               # Database configuration
    ├── utils/                # JWT, helpers
    └── index.js              # Server entry point
```

## 🔑 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/liveclass` |
| `PORT` | Server port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key` |
| `ZEGO_APP_ID` | Zego application ID | `123456789` |
| `ZEGO_SERVER_SECRET` | Zego server secret | `your_secret` |

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Sessions
- `POST /api/session/create` - Create new session
- `GET /api/session/all` - Get all sessions
- `GET /api/session/:id` - Get session details
- `POST /api/session/join` - Join a session
- `PUT /api/session/:id` - Update session
- `DELETE /api/session/:id` - Delete session

### Health
- `GET /api/health` - Server health check

## 💡 Usage

### For Instructors
1. Sign up / Log in
2. Go to Dashboard
3. Click "Create Session"
4. Share the session code with students
5. Start the session when ready

### For Students
1. Sign up / Log in
2. Use "Join Session" to enter a session
3. Enter the session code provided by instructor
4. Join the video call

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally: `mongod`
- Or update `MONGO_URI` in `.env` to use MongoDB Atlas
- Check the connection string format

### Port Already in Use
- Server: Change `PORT` in `.env` file
- Client: Use `PORT=3001 npm start` to run on different port

### CORS Errors
- Verify `CLIENT_URL` in server `.env` matches your frontend URL
- Check backend is allowing requests from frontend

### Zego Connection Issues
- Verify `ZEGO_APP_ID` and `ZEGO_SERVER_SECRET` are correct
- Check Zego account is active

## 📝 Notes

- This is a development setup. For production, use environment-specific configurations
- Keep `.env` files secure and never commit them to version control
- MongoDB local instance can be replaced with MongoDB Atlas for cloud deployment

## 📧 Support

For issues or questions, please create an issue in the repository or contact the development team.
