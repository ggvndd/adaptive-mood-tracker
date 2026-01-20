import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useMood } from '../../context/MoodContext';
import { MOOD_EMOJIS, MOOD_LABELS } from '../../constants';
import { getTimeOfDay, formatDate } from '../../utils/dateUtils';

export default function DashboardScreen({ navigation }: any) {
  const { state: themeState } = useTheme();
  const { state: moodState, loadMoodEntries } = useMood();
  
  const styles = createStyles(themeState.colors);
  const timeOfDay = getTimeOfDay();

  useEffect(() => {
    loadMoodEntries();
  }, []);

  const getGreeting = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'Good morning! 🌅';
      case 'afternoon':
        return 'Good afternoon! ☀️';
      case 'evening':
        return 'Good evening! 🌆';
      case 'night':
        return 'Good night! 🌙';
      default:
        return 'Hello! 👋';
    }
  };

  const recentEntries = moodState.entries.slice(0, 3);
  const currentMood = moodState.currentMood || 3;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.date}>{formatDate(new Date())}</Text>
        </View>

        <View style={styles.currentMoodCard}>
          <Text style={styles.cardTitle}>Current Mood</Text>
          <View style={styles.moodDisplay}>
            <Text style={styles.moodEmoji}>{MOOD_EMOJIS[currentMood]}</Text>
            <Text style={styles.moodLabel}>{MOOD_LABELS[currentMood]}</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.quickLogButton}
          onPress={() => navigation.navigate('QuickMoodLog')}
        >
          <Ionicons name="add-circle" size={24} color="white" />
          <Text style={styles.quickLogText}>Log Your Mood</Text>
        </TouchableOpacity>

        <View style={styles.recentEntriesCard}>
          <Text style={styles.cardTitle}>Recent Entries</Text>
          {recentEntries.length === 0 ? (
            <Text style={styles.emptyText}>No mood entries yet. Start logging!</Text>
          ) : (
            recentEntries.map((entry, index) => (
              <TouchableOpacity 
                key={entry.id}
                style={styles.entryItem}
                onPress={() => navigation.navigate('MoodEntryDetail', { entryId: entry.id })}
              >
                <Text style={styles.entryEmoji}>{MOOD_EMOJIS[entry.mood]}</Text>
                <View style={styles.entryDetails}>
                  <Text style={styles.entryMood}>{MOOD_LABELS[entry.mood]}</Text>
                  <Text style={styles.entryDate}>
                    {entry.timestamp.toLocaleDateString()}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={themeState.colors.textSecondary} />
              </TouchableOpacity>
            ))
          )}
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Chat')}
          >
            <Ionicons name="chatbubble-outline" size={24} color={themeState.colors.primary} />
            <Text style={styles.actionText}>Chat</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Trends')}
          >
            <Ionicons name="analytics-outline" size={24} color={themeState.colors.primary} />
            <Text style={styles.actionText}>Trends</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  date: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  currentMoodCard: {
    margin: 16,
    padding: 24,
    backgroundColor: colors.surface,
    borderRadius: 16,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  moodDisplay: {
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  quickLogButton: {
    margin: 16,
    padding: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickLogText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  recentEntriesCard: {
    margin: 16,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontStyle: 'italic',
    padding: 20,
  },
  entryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  entryEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  entryDetails: {
    flex: 1,
  },
  entryMood: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  entryDate: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  quickActions: {
    flexDirection: 'row',
    margin: 16,
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  actionText: {
    color: colors.text,
    marginTop: 8,
    fontWeight: '500',
  },
});