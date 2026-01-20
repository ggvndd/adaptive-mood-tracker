export type RootStackParamList = {
  OnboardingStack: undefined;
  MainStack: undefined;
};

export type OnboardingStackParamList = {
  Welcome: undefined;
  SetupPreferences: undefined;
  Permissions: undefined;
};

export type MainStackParamList = {
  TabNavigator: undefined;
  QuickMoodLog: undefined;
  MoodEntryDetail: { entryId: string };
  Settings: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Chat: undefined;
  Trends: undefined;
  Profile: undefined;
};