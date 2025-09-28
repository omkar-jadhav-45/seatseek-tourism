# SeatSeek Tourism Full-Stack Application

## 🚀 Complete Setup & Running Instructions

### Prerequisites
1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (Local installation or MongoDB Atlas account)
3. **Git** (for version control)

### 🎯 Quick Start (Automated)

**Option 1: Windows Batch File**
```bash
# Double-click this file or run in Command Prompt:
start-app.bat
```

**Option 2: Manual Setup**

### 📋 Step-by-Step Manual Setup

#### 1. **Backend Setup**
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file with your settings:
# - MongoDB connection string
# - Email credentials (Gmail App Password)
# - JWT secret

# Initialize database (creates admin user)
npm run init-db

# Seed database with sample tours
npm run seed-db

# Start backend server
npm run dev
```

Backend will start on: `http://localhost:5000`

#### 2. **Frontend Setup**
```bash
# Navigate back to root directory
cd ..

# Start a local HTTP server (choose one option):

# Option A: Using Python
python -m http.server 8080

# Option B: Using Node.js http-server
npx http-server -p 8080

# Option C: Using Live Server (VS Code extension)
# Right-click index.html -> "Open with Live Server"
```

Frontend will be available on: `http://localhost:8080`

### 🔧 Configuration

#### Environment Variables (backend/.env)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/seatseek_chatbot

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# Email (Gmail Setup)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=omkarnjadhav6898.in@gmail.com
EMAIL_PASS=your-16-digit-app-password

# Business
COMPANY_EMAIL=omkarnjadhav6898.in@gmail.com
```

#### Gmail App Password Setup
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Enable 2-Factor Authentication
3. Go to "App Passwords"
4. Generate password for "Mail"
5. Use this 16-digit password in EMAIL_PASS

### 🎮 Testing the Application

#### 1. **Test Backend API**
```bash
# Health check
curl http://localhost:5000/health

# Start chat session
curl -X POST http://localhost:5000/api/chat/start \
  -H "Content-Type: application/json" \
  -d '{"userInfo": {"name": "Test User"}}'

# Get tours
curl http://localhost:5000/api/tours
```

#### 2. **Test Frontend Integration**
1. Open `http://localhost:8080`
2. Click the chat button (bottom-right)
3. Type: "Tell me about Europe tours"
4. Verify you get responses from the backend

#### 3. **Admin Panel Access**
- **Email:** `omkarnjadhav6898.in@gmail.com`
- **Password:** `admin123`
- Use these credentials to access admin features

### 📊 Application Features

#### 🤖 **Chatbot Features**
- ✅ Real-time chat with backend integration
- ✅ Session management and history
- ✅ Intent detection and smart responses
- ✅ Quick reply buttons
- ✅ Typing indicators
- ✅ Error handling with fallbacks

#### 🌍 **Tourism Features**
- ✅ Tour catalog with search and filters
- ✅ Europe tours (Iceland, Dolomites, Tatra)
- ✅ South Asia tours (Thailand, Cambodia, Malaysia)
- ✅ Pricing and availability management
- ✅ Featured destinations

#### 📋 **Booking System**
- ✅ Complete booking workflow
- ✅ Customer information capture
- ✅ Payment integration ready
- ✅ Email confirmations
- ✅ Booking status management

#### 👥 **User Management**
- ✅ User registration and authentication
- ✅ Role-based access (User, Agent, Admin)
- ✅ Profile management
- ✅ Travel preferences

#### 📈 **Analytics Dashboard**
- ✅ Conversation analytics
- ✅ Booking conversion metrics
- ✅ Revenue tracking
- ✅ Popular destinations analysis

### 🔧 Troubleshooting

#### Common Issues:

**1. "Cannot connect to MongoDB"**
```bash
# Solution 1: Start local MongoDB
mongod

# Solution 2: Use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env with Atlas connection string
```

**2. "CORS Error" in browser console**
```bash
# Make sure backend is running on port 5000
# Check if frontend is accessing http://localhost:5000
```

**3. "Module not found" errors**
```bash
# Reinstall dependencies
cd backend
rm -rf node_modules
npm install
```

**4. "Email not sending"**
```bash
# Check Gmail App Password setup
# Verify EMAIL_USER and EMAIL_PASS in .env
# Check spam folder for test emails
```

**5. "Port already in use"**
```bash
# Kill processes on ports 5000 or 8080
netstat -ano | findstr :5000
taskkill /PID <process-id> /F
```

### 🌐 Production Deployment

#### Backend (Node.js hosting)
- **Heroku, Railway, DigitalOcean, AWS**
- Set production environment variables
- Use MongoDB Atlas for database
- Configure CORS for your domain

#### Frontend (Static hosting)
- **Netlify, Vercel, GitHub Pages**
- Update API base URL to production backend
- Build and deploy static files

### 📱 Mobile Responsiveness
- ✅ Responsive chatbot design
- ✅ Mobile-friendly tour catalog
- ✅ Touch-optimized interface
- ✅ Progressive Web App ready

### 🔐 Security Features
- ✅ JWT authentication
- ✅ Input validation and sanitization
- ✅ Rate limiting
- ✅ CORS protection
- ✅ Environment variable security

### 📞 Support & Contact

**Developer Contact:**
- **Email:** omkarnjadhav6898.in@gmail.com
- **Phone:** 1800 22 0000

**Application URLs:**
- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:5000
- **API Documentation:** http://localhost:5000/health

### 🎉 Success Indicators

✅ **Backend running** - Visit http://localhost:5000/health  
✅ **Frontend loaded** - Visit http://localhost:8080  
✅ **Chatbot working** - Click chat button and send message  
✅ **Database connected** - Chat responses come from API  
✅ **Admin access** - Login with admin credentials  

---

**🌍 Your SeatSeek Tourism application is now fully operational! ✈️**

The chatbot will intelligently respond to tourism queries, handle bookings, and provide comprehensive travel information through the integrated backend system.