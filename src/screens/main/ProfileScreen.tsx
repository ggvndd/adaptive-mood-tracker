import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useUser } from '../../context/UserContext';

export default function ProfileScreen({ navigation }: any) {
  const { state: themeState, toggleTheme } = useTheme();
  const { state: userState } = useUser();
  
  const styles = createStyles(themeState.colors);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={40} color={themeState.colors.text} />
          </View>
          <Text style={styles.name}>Anonymous User</Text>
          <Text style={styles.email}>Mood tracking since today</Text>
        </View>

        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.option}
            onPress={toggleTheme}
          >
            <Ionicons 
              name={themeState.isDark ? "sunny" : "moon"} 
              size={24} 
              color={themeState.colors.text} 
            />
            <Text style={styles.optionText}>
              {themeState.isDark ? 'Light Mode' : 'Dark Mode'}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={themeState.colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.option}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={24} color={themeState.colors.text} />
            <Text style={styles.optionText}>Settings</Text>
            <Ionicons name="chevron-forward" size={20} color={themeState.colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginLeft: 16,
  },
});