// Refactored AuthService to use API client functions
import { registerUser, loginUser, getCurrentUser } from '../../api-client/user-management.js';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface LoginResponse {
  user: User;
  token: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  user: User;
  token: string;
}

class AuthService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL;

  // Login user using API client function
  async login(email: string, password: string): Promise<LoginResponse> {
    console.log('AuthService: Starting login process');
    
    try {
      // Use the API client login function
      const credentials = {
        username: email,
        password: password
      };
      
      const token = await loginUser(credentials);
      
      // Get user info using the token
      const userData = await getCurrentUser(token);
      
      console.log('AuthService: Login successful, returning user');
      return {
        user: {
          id: userData.id,
          name: userData.username,
          email: userData.email,
          role: userData.role || 'User',
        },
        token: token,
      };
    } catch (error) {
      console.error('AuthService: Login failed', error);
      throw new Error(error.message || 'Login failed');
    }
  }

  // Register new user using API client function
  async register(userData: RegisterData): Promise<RegisterResponse> {
    console.log('AuthService: Starting registration process');
    
    try {
      // Use the API client register function
      const registeredUser = await registerUser(userData);
      
      // Login to get token
      const credentials = {
        username: userData.email,
        password: userData.password
      };
      
      const token = await loginUser(credentials);
      
      console.log('AuthService: Registration successful, returning user');
      return {
        user: {
          id: registeredUser.id,
          name: registeredUser.username,
          email: registeredUser.email,
          role: registeredUser.role || 'User',
        },
        token: token,
      };
    } catch (error) {
      console.error('AuthService: Registration failed', error);
      throw new Error(error.message || 'Registration failed');
    }
  }

  async logout(): Promise<void> {
    return Promise.resolve();
  }

  // Get current user information using API client function
  async getCurrentUser(token: string): Promise<User> {
    try {
      const userData = await getCurrentUser(token);
      return {
        id: userData.id,
        name: userData.username,
        email: userData.email,
        role: userData.role || 'User',
      };
    } catch (error) {
      console.error('AuthService: Failed to get user information', error);
      throw new Error(error.message || 'Failed to get user information');
    }
  }
}

export const authService = new AuthService();
