import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView,
  Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useMood } from '../../context/MoodContext';
import { MOOD_EMOJIS, MOOD_LABELS, EMOTIONS } from '../../constants';
import { MoodLevel } from '../../types';

export default function QuickMoodLogScreen({ navigation }: any) {
  const { state } = useTheme();
  const { addMoodEntry } = useMood();
  
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const styles = createStyles(state.colors);

  const handleSubmit = async () => {
    if (!selectedMood) {
      Alert.alert('Please select a mood', 'You need to select how you\'re feeling.');
      return;
    }

    if (selectedEmotions.length === 0) {
      Alert.alert('Please select emotions', 'Choose at least one emotion that describes how you feel.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addMoodEntry(selectedMood, selectedEmotions, notes || undefined);
      Alert.alert('Mood logged!', 'Your mood has been saved successfully.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save your mood. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={24} color={state.colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>How are you feeling?</Text>
        </View>

        <View style={styles.moodSection}>
          <Text style={styles.sectionTitle}>Select your mood</Text>
          <View style={styles.moodGrid}>
            {([1, 2, 3, 4, 5] as MoodLevel[]).map(mood => (
              <TouchableOpacity
                key={mood}
                style={[
                  styles.moodButton,
                  selectedMood === mood && styles.selectedMoodButton
                ]}
                onPress={() => setSelectedMood(mood)}
              >
                <Text style={styles.moodEmoji}>{MOOD_EMOJIS[mood]}</Text>
                <Text style={[
                  styles.moodLabel,
                  selectedMood === mood && styles.selectedMoodLabel
                ]}>
                  {MOOD_LABELS[mood]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.emotionsSection}>
          <Text style={styles.sectionTitle}>
            What emotions are you experiencing? ({selectedEmotions.length} selected)
          </Text>
          <View style={styles.emotionsGrid}>
            {EMOTIONS.map(emotion => (
              <TouchableOpacity
                key={emotion}
                style={[
                  styles.emotionButton,
                  selectedEmotions.includes(emotion) && styles.selectedEmotionButton
                ]}
                onPress={() => toggleEmotion(emotion)}
              >
                <Text style={[
                  styles.emotionText,
                  selectedEmotions.includes(emotion) && styles.selectedEmotionText
                ]}>
                  {emotion}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.notesSection}>
          <Text style={styles.sectionTitle}>Notes (optional)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="What's on your mind? Any specific thoughts or events..."
            placeholderTextColor={state.colors.textSecondary}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            maxLength={500}
          />
          <Text style={styles.characterCount}>{notes.length}/500</Text>
        </View>

        <TouchableOpacity 
          style={[
            styles.submitButton,
            (!selectedMood || selectedEmotions.length === 0 || isSubmitting) && styles.disabledButton
          ]}
          onPress={handleSubmit}
          disabled={!selectedMood || selectedEmotions.length === 0 || isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Saving...' : 'Log Mood'}
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  closeButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginRight: 32, // Balance the close button
  },
  moodSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  moodGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  moodButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    margin: 4,
    minWidth: 80,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMoodButton: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '20',
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  selectedMoodLabel: {
    color: colors.primary,
    fontWeight: '600',
  },
  emotionsSection: {
    padding: 16,
  },
  emotionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  emotionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    borderRadius: 20,
    margin: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedEmotionButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  emotionText: {
    fontSize: 14,
    color: colors.text,
  },
  selectedEmotionText: {
    color: 'white',
    fontWeight: '500',
  },
  notesSection: {
    padding: 16,
  },
  notesInput: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    color: colors.text,
    fontSize: 16,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: colors.border,
  },
  characterCount: {
    textAlign: 'right',
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 8,
  },
  submitButton: {
    margin: 16,
    padding: 16,
    backgroundColor: colors.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: colors.textSecondary,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});