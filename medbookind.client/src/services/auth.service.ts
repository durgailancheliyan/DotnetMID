import axios from 'axios';

const API_URL = '/api';

// Create an axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
});

interface ResetTokenResponse {
  message: string;
  otp: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  Phone: string;
  role: string;
}

interface PasswordResetRequest {
  email: string;
}

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isOnboarded: boolean;
}

interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    isOnboarded: boolean;
  };
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  phone: string;
}

class AuthService {
  private validateUser(user: any): user is User {
    return (
      user &&
      typeof user.id === 'string' &&
      typeof user.email === 'string' &&
      typeof user.firstName === 'string' &&
      typeof user.lastName === 'string' &&
      typeof user.role === 'string' &&
      typeof user.isOnboarded === 'boolean'
    );
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      // Clear all localStorage data before login
      localStorage.clear();
      const requestData = { email, password };
      const response = await api.post<LoginResponse>('/auth/login', requestData);
      
      if (!response.data) {
        throw new Error('No data received from server');
      }

      // Ensure we have both token and user data
      if (!response.data.token) {
        throw new Error('No token received from server');
      }

      if (!response.data.user) {
        throw new Error('No user data received from server');
      }

      if (!this.validateUser(response.data.user)) {
        throw new Error('Invalid user data received from server');
      }
      
      // Store token in localStorage
      localStorage.setItem('token', response.data.token);
      // Store user details in localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));
      // Set the token in the default headers for future requests
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      
      return response.data;
    } catch (error: any) {
      // Handle 401 Unauthorized error with a user-friendly message
      if (error.response?.status === 401) {
        throw new Error('Invalid email or password');
      }

      // Handle other errors
      throw new Error(error.response?.data?.message || 'An error occurred during login');
    }
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/register', userData);
      
      if (!response.data) {
        throw new Error('No response received from server');
      }
      return response.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred during registration';
      throw new Error(errorMessage);
    }
  }

  async requestPasswordReset(email: string): Promise<ResetTokenResponse> {
    try {
      const response = await api.post('/auth/reset-password-request', email);
      if (!response.data) {
        throw new Error('No response received from server');
      }
      return response.data as ResetTokenResponse;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'An error occurred while requesting password reset');
    }
  }
  async resetPassword(email: string, token: string, newPassword: string) {
    const response = await api.post('/auth/reset-password', {
      email,
      token,
      newPassword,
    });
    return response.data;
  }

  logout(): void {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  }

  getCurrentToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentToken();
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      const response = await api.post('/auth/validate-token', { token }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.status === 200 && response.data.valid;
    } catch (error) {
      return false;
    }
  }
}

export const authService = new AuthService();