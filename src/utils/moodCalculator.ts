import { MoodEntry, MoodLevel, MoodTrend } from '../types';

export const calculateAverageMood = (entries: MoodEntry[]): number => {
  if (entries.length === 0) return 0;
  const sum = entries.reduce((acc, entry) => acc + entry.mood, 0);
  return sum / entries.length;
};

export const getMoodTrends = (entries: MoodEntry[], days: number = 7): MoodTrend[] => {
  const trends: MoodTrend[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);

    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    const dayEntries = entries.filter(entry => 
      entry.timestamp >= date && entry.timestamp < nextDate
    );

    const averageMood = calculateAverageMood(dayEntries);
    const dominantEmotion = getDominantEmotion(dayEntries);

    trends.push({
      date: date.toISOString().split('T')[0],
      averageMood: Math.round(averageMood * 100) / 100,
      moodCount: dayEntries.length,
      dominantEmotion,
    });
  }

  return trends;
};

export const getDominantEmotion = (entries: MoodEntry[]): string => {
  const emotionCount: { [key: string]: number } = {};
  
  entries.forEach(entry => {
    entry.emotions.forEach(emotion => {
      emotionCount[emotion] = (emotionCount[emotion] || 0) + 1;
    });
  });

  let dominantEmotion = 'neutral';
  let maxCount = 0;

  Object.entries(emotionCount).forEach(([emotion, count]) => {
    if (count > maxCount) {
      maxCount = count;
      dominantEmotion = emotion;
    }
  });

  return dominantEmotion;
};

export const getMoodCategory = (mood: MoodLevel): string => {
  if (mood <= 2) return 'negative';
  if (mood === 3) return 'neutral';
  return 'positive';
};

export const getMoodStreak = (entries: MoodEntry[], targetMood: MoodLevel): number => {
  let streak = 0;
  const sortedEntries = entries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  for (const entry of sortedEntries) {
    if (entry.mood === targetMood) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const getPositiveMoodStreak = (entries: MoodEntry[]): number => {
  let streak = 0;
  const sortedEntries = entries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  for (const entry of sortedEntries) {
    if (entry.mood >= 4) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

export const getMoodDistribution = (entries: MoodEntry[]): { [key: number]: number } => {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  
  entries.forEach(entry => {
    distribution[entry.mood]++;
  });

  return distribution;
};

export const getMoodInsights = (entries: MoodEntry[]): string[] => {
  const insights: string[] = [];
  
  if (entries.length === 0) {
    return ['Start logging your moods to see insights!'];
  }

  const averageMood = calculateAverageMood(entries);
  const recentEntries = entries.slice(0, 7); // Last 7 entries
  const recentAverage = calculateAverageMood(recentEntries);
  
  // Average mood insight
  if (averageMood >= 4) {
    insights.push('You\'ve been feeling great overall! 🌟');
  } else if (averageMood >= 3) {
    insights.push('Your mood has been balanced lately. 😌');
  } else {
    insights.push('You\'ve been going through some tough times. Remember, it\'s okay to seek support. 💙');
  }

  // Recent trend insight
  if (recentAverage > averageMood) {
    insights.push('Your mood has been improving recently! 📈');
  } else if (recentAverage < averageMood) {
    insights.push('Your mood has been declining lately. Consider what might be affecting you. 📉');
  }

  // Positive streak
  const positiveStreak = getPositiveMoodStreak(entries);
  if (positiveStreak >= 3) {
    insights.push(`You're on a ${positiveStreak}-day positive mood streak! 🔥`);
  }

  // Most common emotion
  const dominantEmotion = getDominantEmotion(entries);
  if (dominantEmotion !== 'neutral') {
    insights.push(`You've been feeling ${dominantEmotion} quite often lately.`);
  }

  return insights;
};