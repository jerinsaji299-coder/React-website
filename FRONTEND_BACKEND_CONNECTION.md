# Frontend-Backend Connection Guide

## 🔗 How to Connect Your React Frontend to FastAPI Backend

### 1. **Start the Backend Server**

Navigate to the backend directory and start the server:

```powershell
cd c:\Users\ASUS\Downloads\proj1\backend
python main_minimal.py
```

The backend will run on: **http://localhost:8000**

### 2. **Start the Frontend Development Server**

In a new terminal, navigate to the frontend directory:

```powershell
cd c:\Users\ASUS\Downloads\proj1\proj1
npm run dev
```

The frontend will run on: **http://localhost:5173**

### 3. **API Integration Files Created**

✅ **`src/services/api.ts`** - API service for making HTTP requests to backend
✅ **`src/components/UsersList.tsx`** - Component to display users from backend
✅ **Updated Login/Register pages** - Now use the backend API

### 4. **Available API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/register` | Register a new user |
| `POST` | `/api/login` | User login |
| `GET` | `/api/users` | Get all registered users |
| `GET` | `/` | API information |

### 5. **Sample User (for testing)**

- **Email**: admin@example.com
- **Password**: admin123

### 6. **Frontend Features**

#### Navigation:
- **Home** (`/`) - Landing page
- **About** (`/about`) - About page
- **Users** (`/users`) - Display all users from backend
- **Login** (`/login`) - User login (connects to backend)
- **Register** (`/register`) - User registration (connects to backend)

#### Authentication:
- ✅ Login form connects to backend API
- ✅ Registration form connects to backend API
- ✅ User state managed in localStorage
- ✅ Protected routes (redirect to login if not authenticated)

### 7. **How the Connection Works**

```javascript
// Example: Login request
const response = await fetch('http://localhost:8000/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

The `ApiService` class in `src/services/api.ts` handles all API communication.

### 8. **Testing the Connection**

1. **Start both servers** (backend on 8000, frontend on 5173)
2. **Open browser** to http://localhost:5173
3. **Navigate to Users page** - Should show users from backend
4. **Register a new user** - Data saved to backend
5. **Login with credentials** - Authentication via backend

### 9. **CORS Configuration**

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000` (Create React App default)

### 10. **Error Handling**

The frontend includes proper error handling:
- Network errors
- Invalid credentials
- Validation errors
- Loading states

### 11. **Data Flow**

```
Frontend (React) → API Service → Backend (FastAPI) → In-Memory Storage
```

### 12. **Next Steps for Production**

1. Replace in-memory storage with a real database
2. Add proper authentication tokens (JWT)
3. Implement proper password hashing
4. Add input validation and sanitization
5. Deploy both frontend and backend

---

## 🚀 Quick Start Commands

```powershell
# Terminal 1 (Backend)
cd c:\Users\ASUS\Downloads\proj1\backend
python main_minimal.py

# Terminal 2 (Frontend)
cd c:\Users\ASUS\Downloads\proj1\proj1
npm run dev
```

Then open your browser to **http://localhost:5173** and test the connection!

## 🔧 Files Modified for Integration

- ✅ `src/services/api.ts` - API service
- ✅ `src/pages/Login.tsx` - Updated to use backend
- ✅ `src/pages/Register.tsx` - Updated to use backend
- ✅ `src/components/UsersList.tsx` - New component
- ✅ `src/components/Navbar.tsx` - Updated props
- ✅ `src/App.tsx` - Updated routing and state management

Your React frontend is now fully connected to the FastAPI backend! 🎉
