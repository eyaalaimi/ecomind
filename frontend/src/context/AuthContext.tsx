import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { setCredentials, logout as logoutAction } from '../store/slices/authSlice';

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
      // Mock API call - replace with actual API call to Spring Boot backend
      // const response = await axios.post('/api/auth/login', { email, password });
      
      // Mock response
      const mockUser = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: 'USER' as const,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        greenPoints: 150,
      };
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      dispatch(setCredentials({ user: mockUser, token: mockToken }));
    } catch (error) {
      throw new Error('Login failed');
    }
  };

  const register = async (data: any) => {
    try {
      // Mock API call - replace with actual API call to Spring Boot backend
      // const response = await axios.post('/api/auth/register', data);
      
      // Mock response
      const mockUser = {
        id: Date.now().toString(),
        email: data.email,
        name: data.name,
        role: data.role || 'USER' as const,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        greenPoints: 0,
      };
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      dispatch(setCredentials({ user: mockUser, token: mockToken }));
    } catch (error) {
      throw new Error('Registration failed');
    }
  };

  const logout = () => {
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
