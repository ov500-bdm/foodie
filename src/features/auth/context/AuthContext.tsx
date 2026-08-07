import React, { createContext, useContext, useState } from 'react';
import { User, AuthState } from '../types/auth.types';
import { authService } from '../services/authService';

interface AuthContextType extends AuthState {
  pendingPhone: string;
  setPendingPhone: (phone: string) => void;
  sendOtp: (phone: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  continueAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pendingPhone, setPendingPhone] = useState<string>('');

  const sendOtp = async (phone: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await authService.requestOtp({ phone });
      if (res.success) {
        setPendingPhone(phone);
        return true;
      }
      return false;
    } catch {
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (otp: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await authService.verifyOtp({ phone: pendingPhone, otp });
      if (res.success) {
        setUser(res.user);
        setToken(res.token);
        setIsLoggedIn(true);
        setIsGuest(false);
        return true;
      }
      return false;
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    setIsLoggedIn(false);
    setUser(null);
    setToken(null);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setIsGuest(false);
    setUser(null);
    setToken(null);
    setPendingPhone('');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn,
        isGuest,
        isLoading,
        pendingPhone,
        setPendingPhone,
        sendOtp,
        verifyOtp,
        continueAsGuest,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
