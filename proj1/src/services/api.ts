// API configuration and utility functions
const API_BASE_URL = 'http://localhost:8002';

// Types
export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  user: User;
}

export interface ApiResponse<T> {
  data?: T;
  message?: string;
  detail?: string;
}

// API utility class
class ApiService {
  static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'An error occurred');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // User registration
  static async register(userData: RegisterRequest): Promise<User> {
    return this.request<User>('/api/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // User login
  static async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Get all users
  static async getUsers(): Promise<User[]> {
    return this.request<User[]>('/api/users');
  }

  // Health check
  static async healthCheck(): Promise<any> {
    return this.request<any>('/');
  }
}

export default ApiService;
