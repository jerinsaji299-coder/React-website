# FastAPI Backend

This is a comprehensive FastAPI backend for the React application with authentication, user management, and posts functionality.

## 🚀 Quick Start

### Method 1: Using the start script (Windows)
```bash
cd backend
start.bat
```

### Method 2: Manual setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment with UV:
   ```bash
   uv venv
   ```

3. Activate the virtual environment:
   ```bash
   .venv\Scripts\activate  # Windows
   source .venv/bin/activate  # macOS/Linux
   ```

4. Install dependencies:
   ```bash
   uv pip install -r requirements.txt
   ```

5. Run the server:
   ```bash
   python main_simple.py
   # OR for development with auto-reload:
   uvicorn main_simple:app --reload
   ```

## 📊 API Information

- **Base URL**: `http://localhost:8000`
- **API Documentation**: `http://localhost:8000/docs`
- **Alternative Docs**: `http://localhost:8000/redoc`

## 🔗 Available Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - User login
- `GET /api/me` - Get current user info
- `PUT /api/me` - Update current user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{user_id}` - Get user by ID
- `GET /api/users/{user_id}/posts` - Get user's posts

### Posts
- `POST /api/posts` - Create a new post (requires auth)
- `GET /api/posts` - Get all posts
- `GET /api/posts/{post_id}` - Get post by ID
- `DELETE /api/posts/{post_id}` - Delete post (author only)

### System
- `GET /` - Root endpoint with API info
- `GET /api/health` - Health check
- `GET /api/stats` - Application statistics

## 🔐 Authentication

The API uses Bearer token authentication. After login, include the token in requests:

```javascript
headers: {
  'Authorization': 'Bearer YOUR_TOKEN_HERE'
}
```

## 📝 Sample Data

The backend includes a sample admin user:
- **Email**: admin@example.com
- **Password**: admin123

## 🏗️ Project Structure

```
backend/
├── main.py              # Original simple backend
├── main_simple.py       # Enhanced backend (recommended)
├── main_enhanced.py     # Advanced backend with JWT
├── models.py            # Pydantic models
├── auth.py              # Authentication utilities
├── config.py            # Configuration settings
├── requirements.txt     # Dependencies
├── start.bat           # Windows startup script
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🔧 Configuration

Create a `.env` file for environment-specific configurations:
```
SECRET_KEY=your-secret-key-here
DEBUG=true
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=sqlite:///./app.db
```

## 🧪 Testing the API

You can test the API using:
1. **Swagger UI**: http://localhost:8000/docs
2. **Curl commands**:
   ```bash
   # Register a user
   curl -X POST "http://localhost:8000/api/register" \
   -H "Content-Type: application/json" \
   -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
   
   # Login
   curl -X POST "http://localhost:8000/api/login" \
   -H "Content-Type: application/json" \
   -d '{"email":"test@example.com","password":"password123"}'
   ```

## 🔄 Frontend Integration

To connect your React frontend, make API calls to `http://localhost:8000`. Example:

```javascript
// Login
const response = await fetch('http://localhost:8000/api/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'admin123'
  })
});

const data = await response.json();
const token = data.access_token;

// Use token for authenticated requests
const userResponse = await fetch('http://localhost:8000/api/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 🚧 Production Considerations

For production deployment:
1. Use a real database (PostgreSQL, MySQL)
2. Implement proper password hashing with bcrypt
3. Use environment variables for sensitive data
4. Add rate limiting
5. Implement proper logging
6. Add input validation and sanitization
7. Use HTTPS
