import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../constants/theme';
import { ThemeMode, UserPreferences } from '../types';
import { STORAGE_KEYS } from '../constants';

interface ThemeState {
  mode: ThemeMode;
  isDark: boolean;
  colors: typeof Colors.light | typeof Colors.dark;
  preferences: UserPreferences;
}

type ThemeAction =
  | { type: 'SET_THEME_MODE'; payload: ThemeMode }
  | { type: 'SET_IS_DARK'; payload: boolean }
  | { type: 'LOAD_PREFERENCES'; payload: UserPreferences }
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<UserPreferences> };

const getInitialTheme = (): boolean => {
  const systemScheme = Appearance.getColorScheme();
  return systemScheme === 'dark';
};

const initialState: ThemeState = {
  mode: 'auto',
  isDark: getInitialTheme(),
  colors: getInitialTheme() ? Colors.dark : Colors.light,
  preferences: {
    darkMode: false,
    notifications: true,
    voiceEnabled: true,
    adaptiveUI: true,
    language: 'en',
  },
};

function themeReducer(state: ThemeState, action: ThemeAction): ThemeState {
  switch (action.type) {
    case 'SET_THEME_MODE':
      const isDark = action.payload === 'dark' || 
        (action.payload === 'auto' && Appearance.getColorScheme() === 'dark');
      return {
        ...state,
        mode: action.payload,
        isDark,
        colors: isDark ? Colors.dark : Colors.light,
      };
    case 'SET_IS_DARK':
      return {
        ...state,
        isDark: action.payload,
        colors: action.payload ? Colors.dark : Colors.light,
      };
    case 'LOAD_PREFERENCES':
      return {
        ...state,
        preferences: action.payload,
        mode: action.payload.darkMode ? 'dark' : 'light',
        isDark: action.payload.darkMode,
        colors: action.payload.darkMode ? Colors.dark : Colors.light,
      };
    case 'UPDATE_PREFERENCES':
      const newPreferences = { ...state.preferences, ...action.payload };
      const newIsDark = newPreferences.darkMode;
      return {
        ...state,
        preferences: newPreferences,
        isDark: newIsDark,
        colors: newIsDark ? Colors.dark : Colors.light,
      };
    default:
      return state;
  }
}

interface ThemeContextType {
  state: ThemeState;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>;
  loadPreferences: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  useEffect(() => {
    loadPreferences();
    
    // Listen to system theme changes
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (state.mode === 'auto') {
        dispatch({ type: 'SET_IS_DARK', payload: colorScheme === 'dark' });
      }
    });

    return () => subscription?.remove();
  }, [state.mode]);

  const savePreferences = async (preferences: UserPreferences) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  const loadPreferences = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      if (stored) {
        const preferences = JSON.parse(stored);
        dispatch({ type: 'LOAD_PREFERENCES', payload: preferences });
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  };

  const toggleTheme = () => {
    const newPreferences = {
      ...state.preferences,
      darkMode: !state.preferences.darkMode,
    };
    dispatch({ type: 'UPDATE_PREFERENCES', payload: newPreferences });
    savePreferences(newPreferences);
  };

  const setThemeMode = (mode: ThemeMode) => {
    dispatch({ type: 'SET_THEME_MODE', payload: mode });
    const newPreferences = {
      ...state.preferences,
      darkMode: mode === 'dark',
    };
    dispatch({ type: 'UPDATE_PREFERENCES', payload: newPreferences });
    savePreferences(newPreferences);
  };

  const updatePreferences = async (preferences: Partial<UserPreferences>) => {
    const newPreferences = { ...state.preferences, ...preferences };
    dispatch({ type: 'UPDATE_PREFERENCES', payload: newPreferences });
    await savePreferences(newPreferences);
  };

  const value: ThemeContextType = {
    state,
    toggleTheme,
    setThemeMode,
    updatePreferences,
    loadPreferences,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}