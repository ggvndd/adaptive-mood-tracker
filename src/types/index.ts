export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodLevel;
  emotions: string[];
  notes?: string;
  timestamp: Date;
  location?: {
    latitude: number;
    longitude: number;
  };
  context?: {
    weather?: string;
    activity?: string;
    socialSituation?: string;
  };
}

export interface User {
  id: string;
  email?: string;
  displayName?: string;
  isAnonymous: boolean;
  preferences: UserPreferences;
  createdAt: Date;
}

export interface UserPreferences {
  darkMode: boolean;
  notifications: boolean;
  voiceEnabled: boolean;
  adaptiveUI: boolean;
  language: string;
}

export interface ChatMessage {
  _id: string;
  text: string;
  createdAt: Date;
  user: {
    _id: string | number;
    name: string;
    avatar?: string;
  };
  type?: 'text' | 'audio' | 'image';
  audio?: string;
  image?: string;
}

export interface DialogflowResponse {
  fulfillmentText: string;
  intent: {
    displayName: string;
    confidence: number;
  };
  parameters?: Record<string, any>;
  languageCode: string;
}

export interface MoodTrend {
  date: string;
  averageMood: number;
  moodCount: number;
  dominantEmotion: string;
}

export interface AdaptiveContext {
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  isMoving: boolean;
  lightLevel: 'bright' | 'medium' | 'dark';
  noiseLevel: 'quiet' | 'moderate' | 'loud';
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface NavigationProps {
  navigation: any;
  route: any;
}