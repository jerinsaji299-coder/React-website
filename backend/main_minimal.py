from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import uvicorn
import hashlib
from datetime import datetime, timezone
import logging

# Initialize logging
logging.basicConfig(level=logging.INFO)

# Create FastAPI instance
app = FastAPI(
    title="Simple React Backend",
    version="1.0.0",
    description="A minimal backend with 3 essential endpoints"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class User(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    created_at: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# In-memory storage
users_db = []
user_id_counter = 1

# Add sample user
sample_user = {
    "id": user_id_counter,
    "username": "admin",
    "email": "admin@example.com",
    "password": hashlib.sha256("admin123".encode()).hexdigest(),
    "created_at": datetime.now(timezone.utc).isoformat()
}
users_db.append(sample_user)
user_id_counter += 1

def hash_password(password: str) -> str:
    """Hash password using SHA256"""
    return hashlib.sha256(password.encode()).hexdigest()

# ENDPOINT 1: Register User
@app.post("/api/register", response_model=UserResponse)
async def register_user(user: User):
    """Register a new user"""
    global user_id_counter
    
    # Check if user already exists
    if any(u["email"] == user.email for u in users_db):
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    # Create new user
    new_user = {
        "id": user_id_counter,
        "username": user.username,
        "email": user.email,
        "password": hash_password(user.password),
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    users_db.append(new_user)
    user_id_counter += 1
    
    return UserResponse(
        id=new_user["id"],
        username=new_user["username"],
        email=new_user["email"],
        created_at=new_user["created_at"]
    )

# ENDPOINT 2: Login User
@app.post("/api/login")
async def login_user(login_data: LoginRequest):
    """User login"""
    # Log the login details
    logging.info(f"User logged in with email: {login_data.email}")
    
    user = next((u for u in users_db if u["email"] == login_data.email), None)
    
    if not user or user["password"] != hash_password(login_data.password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    return {
        "message": "Login successful",
        "user": {
            "id": user["id"],
            "username": user["username"],
            "email": user["email"],
            "created_at": user["created_at"]
        }
    }

# ENDPOINT 3: Get All Users
@app.get("/api/users", response_model=List[UserResponse])
async def get_users():
    """Get all users"""
    return [
        UserResponse(
            id=u["id"],
            username=u["username"],
            email=u["email"],
            created_at=u["created_at"]
        ) for u in users_db
    ]

# Test endpoint
@app.get("/api/endpoint")
def read_endpoint():
    return {"message": "Endpoint is working"}

# Corrected route
@app.get("/api/correct-route")
def correct_route():
    return {"message": "This is the correct route"}

# Root endpoint for API info
@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Simple React Backend API",
        "version": "1.0.0",
        "endpoints": {
            "POST /api/register": "Register a new user",
            "POST /api/login": "User login",
            "GET /api/users": "Get all users"
        },
        "docs": "/docs",
        "sample_user": {
            "email": "admin@example.com",
            "password": "admin123"
        }
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
