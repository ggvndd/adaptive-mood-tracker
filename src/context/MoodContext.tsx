import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MoodEntry, MoodLevel, AdaptiveContext } from '../types';
import { STORAGE_KEYS } from '../constants';

interface MoodState {
  entries: MoodEntry[];
  currentMood: MoodLevel | null;
  adaptiveContext: AdaptiveContext;
  isLoading: boolean;
  error: string | null;
}

type MoodAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'LOAD_ENTRIES'; payload: MoodEntry[] }
  | { type: 'ADD_ENTRY'; payload: MoodEntry }
  | { type: 'UPDATE_ENTRY'; payload: MoodEntry }
  | { type: 'DELETE_ENTRY'; payload: string }
  | { type: 'SET_CURRENT_MOOD'; payload: MoodLevel | null }
  | { type: 'UPDATE_ADAPTIVE_CONTEXT'; payload: Partial<AdaptiveContext> };

const initialState: MoodState = {
  entries: [],
  currentMood: null,
  adaptiveContext: {
    timeOfDay: 'morning',
    isMoving: false,
    lightLevel: 'medium',
    noiseLevel: 'quiet',
  },
  isLoading: false,
  error: null,
};

function moodReducer(state: MoodState, action: MoodAction): MoodState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'LOAD_ENTRIES':
      return { ...state, entries: action.payload, isLoading: false };
    case 'ADD_ENTRY':
      return {
        ...state,
        entries: [action.payload, ...state.entries],
        currentMood: action.payload.mood,
      };
    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map(entry =>
          entry.id === action.payload.id ? action.payload : entry
        ),
      };
    case 'DELETE_ENTRY':
      return {
        ...state,
        entries: state.entries.filter(entry => entry.id !== action.payload),
      };
    case 'SET_CURRENT_MOOD':
      return { ...state, currentMood: action.payload };
    case 'UPDATE_ADAPTIVE_CONTEXT':
      return {
        ...state,
        adaptiveContext: { ...state.adaptiveContext, ...action.payload },
      };
    default:
      return state;
  }
}

interface MoodContextType {
  state: MoodState;
  addMoodEntry: (mood: MoodLevel, emotions: string[], notes?: string) => Promise<void>;
  updateMoodEntry: (id: string, updates: Partial<MoodEntry>) => Promise<void>;
  deleteMoodEntry: (id: string) => Promise<void>;
  loadMoodEntries: () => Promise<void>;
  getRecentMoods: (days?: number) => MoodEntry[];
  getAverageMood: (days?: number) => number;
  updateAdaptiveContext: (context: Partial<AdaptiveContext>) => void;
}

const MoodContext = createContext<MoodContextType | undefined>(undefined);

export function useMood() {
  const context = useContext(MoodContext);
  if (context === undefined) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
}

interface MoodProviderProps {
  children: React.ReactNode;
}

export function MoodProvider({ children }: MoodProviderProps) {
  const [state, dispatch] = useReducer(moodReducer, initialState);

  useEffect(() => {
    loadMoodEntries();
  }, []);

  const saveMoodEntries = async (entries: MoodEntry[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.MOOD_ENTRIES, JSON.stringify(entries));
    } catch (error) {
      console.error('Error saving mood entries:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to save mood entries' });
    }
  };

  const loadMoodEntries = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.MOOD_ENTRIES);
      if (stored) {
        const entries = JSON.parse(stored).map((entry: any) => ({
          ...entry,
          timestamp: new Date(entry.timestamp),
        }));
        dispatch({ type: 'LOAD_ENTRIES', payload: entries });
      } else {
        dispatch({ type: 'LOAD_ENTRIES', payload: [] });
      }
    } catch (error) {
      console.error('Error loading mood entries:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load mood entries' });
    }
  };

  const addMoodEntry = async (mood: MoodLevel, emotions: string[], notes?: string) => {
    try {
      const newEntry: MoodEntry = {
        id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: 'user', // Will be replaced with actual user ID when auth is implemented
        mood,
        emotions,
        notes,
        timestamp: new Date(),
      };

      dispatch({ type: 'ADD_ENTRY', payload: newEntry });
      await saveMoodEntries([newEntry, ...state.entries]);
    } catch (error) {
      console.error('Error adding mood entry:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add mood entry' });
    }
  };

  const updateMoodEntry = async (id: string, updates: Partial<MoodEntry>) => {
    try {
      const updatedEntry = state.entries.find(entry => entry.id === id);
      if (!updatedEntry) return;

      const newEntry = { ...updatedEntry, ...updates };
      dispatch({ type: 'UPDATE_ENTRY', payload: newEntry });

      const updatedEntries = state.entries.map(entry =>
        entry.id === id ? newEntry : entry
      );
      await saveMoodEntries(updatedEntries);
    } catch (error) {
      console.error('Error updating mood entry:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update mood entry' });
    }
  };

  const deleteMoodEntry = async (id: string) => {
    try {
      dispatch({ type: 'DELETE_ENTRY', payload: id });
      const updatedEntries = state.entries.filter(entry => entry.id !== id);
      await saveMoodEntries(updatedEntries);
    } catch (error) {
      console.error('Error deleting mood entry:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete mood entry' });
    }
  };

  const getRecentMoods = (days: number = 7): MoodEntry[] => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return state.entries.filter(entry => entry.timestamp >= cutoffDate);
  };

  const getAverageMood = (days: number = 7): number => {
    const recentMoods = getRecentMoods(days);
    if (recentMoods.length === 0) return 0;
    const sum = recentMoods.reduce((acc, entry) => acc + entry.mood, 0);
    return sum / recentMoods.length;
  };

  const updateAdaptiveContext = (context: Partial<AdaptiveContext>) => {
    dispatch({ type: 'UPDATE_ADAPTIVE_CONTEXT', payload: context });
  };

  const value: MoodContextType = {
    state,
    addMoodEntry,
    updateMoodEntry,
    deleteMoodEntry,
    loadMoodEntries,
    getRecentMoods,
    getAverageMood,
    updateAdaptiveContext,
  };

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}