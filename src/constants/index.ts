export const MOOD_EMOJIS = {
  1: '😢', // Very sad
  2: '😔', // Sad
  3: '😐', // Neutral
  4: '😊', // Happy
  5: '😃', // Very happy
} as const;

export const MOOD_LABELS = {
  1: 'Very Sad',
  2: 'Sad',
  3: 'Neutral',
  4: 'Happy',
  5: 'Very Happy',
} as const;

export const EMOTIONS = [
  'anxious', 'excited', 'calm', 'frustrated', 'grateful',
  'lonely', 'confident', 'overwhelmed', 'peaceful', 'angry',
  'hopeful', 'tired', 'energetic', 'stressed', 'content',
  'worried', 'motivated', 'bored', 'inspired', 'confused',
] as const;

export const ACTIVITIES = [
  'studying', 'working', 'exercising', 'socializing', 'sleeping',
  'eating', 'commuting', 'relaxing', 'shopping', 'traveling',
] as const;

export const CHAT_CONSTANTS = {
  BOT_USER_ID: 'chatbot',
  BOT_NAME: 'MoodBot',
  BOT_AVATAR: '🤖',
  USER_ID: 'user',
} as const;

export const STORAGE_KEYS = {
  MOOD_ENTRIES: '@mood_entries',
  USER_PREFERENCES: '@user_preferences',
  CHAT_HISTORY: '@chat_history',
  ONBOARDING_COMPLETE: '@onboarding_complete',
} as const;