import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice';
import { authAPI } from '../services/api';

interface AuthContextType {
  isAuthenticated: boolean;
  user: any;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  hasRole: (roles: string[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      try {
        dispatch(setCredentials({ user: JSON.parse(storedUser), token: storedToken }));
      } catch (error) {
        console.error('Error parsing stored user:', error);
      }
    }
  }, [dispatch]);

  const login = async (email: string, password: string) => {
    try {
      // Use email as username (backend expects username)
      const response = await authAPI.signin(email, password) as any;
      
      if (response.token) {
        // Map backend response to frontend user format
        const user = {
          id: response.id.toString(),
          email: response.email,
          username: response.username,
          name: response.username,
          role: response.roles && response.roles.length > 0 
            ? response.roles[0].replace('ROLE_', '') 
            : 'USER',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
          greenPoints: 0, // Backend doesn't return this, will need to fetch from user profile
        };
        
        // Store token and user
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(user));
        
        dispatch(setCredentials({ user, token: response.token }));
      } else {
        throw new Error('No token received from server');
      }
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (data: any) => {
    try {
      // Generate username from email or use provided name
      const username = data.username || data.email?.split('@')[0] || data.name;
      
      // Map frontend registration data to backend format
      const signupData = {
        username: username,
        email: data.email,
        password: data.password,
        role: data.role ? data.role.toUpperCase() : undefined,
      };
      
      const response = await authAPI.signup(signupData) as any;
      
      // After successful registration, automatically log in using username
      if (response.message) {
        // Registration successful, now login with username (backend expects username, not email)
        const loginResponse = await authAPI.signin(username, data.password) as any;
        
        if (loginResponse.token) {
          const user = {
            id: loginResponse.id.toString(),
            email: loginResponse.email,
            username: loginResponse.username,
            name: loginResponse.username,
            role: loginResponse.roles && loginResponse.roles.length > 0 
              ? loginResponse.roles[0].replace('ROLE_', '') 
              : 'USER',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            greenPoints: 0,
          };
          
          localStorage.setItem('token', loginResponse.token);
          localStorage.setItem('user', JSON.stringify(user));
          
          dispatch(setCredentials({ user, token: loginResponse.token }));
        }
      } else {
        throw new Error('Registration failed');
      }
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  };

  const logout = () => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch(logoutAction());
  };

  const hasRole = (roles: string[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
