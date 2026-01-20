import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { RootStackParamList, OnboardingStackParamList, MainStackParamList, TabParamList } from './types';
import { useTheme } from '../context/ThemeContext';

// Import screens (we'll create these)
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import SetupPreferencesScreen from '../screens/onboarding/SetupPreferencesScreen';
import PermissionsScreen from '../screens/onboarding/PermissionsScreen';

import DashboardScreen from '../screens/main/DashboardScreen';
import ChatScreen from '../screens/main/ChatScreen';
import TrendsScreen from '../screens/main/TrendsScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

import QuickMoodLogScreen from '../screens/modals/QuickMoodLogScreen';
import MoodEntryDetailScreen from '../screens/main/MoodEntryDetailScreen';
import SettingsScreen from '../screens/main/SettingsScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();
const MainStack = createNativeStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function OnboardingNavigator() {
  const { state } = useTheme();

  return (
    <OnboardingStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: state.colors.surface,
        },
        headerTintColor: state.colors.text,
        headerTitleStyle: {
          color: state.colors.text,
        },
      }}
    >
      <OnboardingStack.Screen 
        name="Welcome" 
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <OnboardingStack.Screen 
        name="SetupPreferences" 
        component={SetupPreferencesScreen}
        options={{ title: 'Setup Preferences' }}
      />
      <OnboardingStack.Screen 
        name="Permissions" 
        component={PermissionsScreen}
        options={{ title: 'Permissions' }}
      />
    </OnboardingStack.Navigator>
  );
}

function TabNavigator() {
  const { state } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Chat':
              iconName = focused ? 'chatbubble' : 'chatbubble-outline';
              break;
            case 'Trends':
              iconName = focused ? 'analytics' : 'analytics-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: state.colors.primary,
        tabBarInactiveTintColor: state.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: state.colors.surface,
          borderTopColor: state.colors.border,
        },
        headerStyle: {
          backgroundColor: state.colors.surface,
        },
        headerTintColor: state.colors.text,
        headerTitleStyle: {
          color: state.colors.text,
        },
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{ title: 'MoodBot' }}
      />
      <Tab.Screen 
        name="Trends" 
        component={TrendsScreen}
        options={{ title: 'Trends' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

function MainNavigator() {
  const { state } = useTheme();

  return (
    <MainStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: state.colors.surface,
        },
        headerTintColor: state.colors.text,
        headerTitleStyle: {
          color: state.colors.text,
        },
      }}
    >
      <MainStack.Screen 
        name="TabNavigator" 
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <MainStack.Screen 
        name="QuickMoodLog" 
        component={QuickMoodLogScreen}
        options={{ 
          title: 'Log Mood',
          presentation: 'modal'
        }}
      />
      <MainStack.Screen 
        name="MoodEntryDetail" 
        component={MoodEntryDetailScreen}
        options={{ title: 'Mood Entry' }}
      />
      <MainStack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </MainStack.Navigator>
  );
}

export default function AppNavigator() {
  const { state } = useTheme();
  
  // For now, we'll start directly with MainNavigator
  // In a real app, you'd check if onboarding is complete
  const isOnboardingComplete = true; // This would come from AsyncStorage or context

  return (
    <RootStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: state.colors.surface,
        },
        headerTintColor: state.colors.text,
        headerTitleStyle: {
          color: state.colors.text,
        },
      }}
    >
      {isOnboardingComplete ? (
        <RootStack.Screen 
          name="MainStack" 
          component={MainNavigator}
          options={{ headerShown: false }}
        />
      ) : (
        <RootStack.Screen 
          name="OnboardingStack" 
          component={OnboardingNavigator}
          options={{ headerShown: false }}
        />
      )}
    </RootStack.Navigator>
  );
}