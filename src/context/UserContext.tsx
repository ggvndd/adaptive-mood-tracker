import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User } from '../types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

type UserAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'LOGOUT' };

const initialState: UserState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        error: null,
      };
    default:
      return state;
  }
}

interface UserContextType {
  state: UserState;
  loginAnonymously: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, displayName?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

interface UserProviderProps {
  children: React.ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  useEffect(() => {
    // Initialize with anonymous user for now
    // This will be replaced with Firebase auth
    initializeUser();
  }, []);

  const initializeUser = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // For now, create an anonymous user
      const anonymousUser: User = {
        id: 'anonymous_user',
        isAnonymous: true,
        preferences: {
          darkMode: false,
          notifications: true,
          voiceEnabled: true,
          adaptiveUI: true,
          language: 'en',
        },
        createdAt: new Date(),
      };

      dispatch({ type: 'SET_USER', payload: anonymousUser });
    } catch (error) {
      console.error('Error initializing user:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to initialize user' });
    }
  };

  const loginAnonymously = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      // TODO: Implement Firebase anonymous auth
      await initializeUser();
    } catch (error) {
      console.error('Error logging in anonymously:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to login anonymously' });
    }
  };

  const loginWithEmail = async (email: string, password: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      // TODO: Implement Firebase email auth
      console.log('Login with email:', email);
    } catch (error) {
      console.error('Error logging in with email:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to login with email' });
    }
  };

  const signUpWithEmail = async (email: string, password: string, displayName?: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      // TODO: Implement Firebase email signup
      console.log('Sign up with email:', email, displayName);
    } catch (error) {
      console.error('Error signing up with email:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to sign up with email' });
    }
  };

  const logout = async () => {
    try {
      // TODO: Implement Firebase logout
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Error logging out:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to logout' });
    }
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    try {
      // TODO: Update in Firebase
      dispatch({ type: 'UPDATE_USER', payload: updates });
    } catch (error) {
      console.error('Error updating user profile:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update profile' });
    }
  };

  const value: UserContextType = {
    state,
    loginAnonymously,
    loginWithEmail,
    signUpWithEmail,
    logout,
    updateUserProfile,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}