import { useState, useEffect } from 'react';
import { AuthState, User } from '../types';
import { isAuthenticated, getCurrentUser } from '../lib/auth';

export const useAuthState = (): AuthState => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    // Check authentication status on mount
    const checkAuthStatus = async () => {
      try {
        const authenticated = isAuthenticated();
        const user = authenticated ? getCurrentUser() : null;
        
        setAuthState({
          isAuthenticated: authenticated,
          user,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        setAuthState({
          isAuthenticated: false,
          user: null,
          isLoading: false,
          error: (error as Error).message,
        });
      }
    };

    checkAuthStatus();
  }, []);

  return authState;
};