import { initializeApp, FirebaseApp } from 'firebase/app';
import { 
  getFirestore, 
  Firestore, 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { 
  getAuth, 
  Auth, 
  signInAnonymously, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  User as FirebaseUser 
} from 'firebase/auth';
import Constants from 'expo-constants';
import { MoodEntry, User } from '../types';

// Firebase configuration
const firebaseConfig = {
  apiKey: Constants.expoConfig?.extra?.FIREBASE_API_KEY || 'your-api-key',
  authDomain: Constants.expoConfig?.extra?.FIREBASE_AUTH_DOMAIN || 'your-project.firebaseapp.com',
  projectId: Constants.expoConfig?.extra?.FIREBASE_PROJECT_ID || 'your-project-id',
  storageBucket: Constants.expoConfig?.extra?.FIREBASE_STORAGE_BUCKET || 'your-project.appspot.com',
  messagingSenderId: Constants.expoConfig?.extra?.FIREBASE_MESSAGING_SENDER_ID || 'your-sender-id',
  appId: Constants.expoConfig?.extra?.FIREBASE_APP_ID || 'your-app-id',
};

class FirebaseService {
  private app: FirebaseApp;
  private db: Firestore;
  private auth: Auth;

  constructor() {
    this.app = initializeApp(firebaseConfig);
    this.db = getFirestore(this.app);
    this.auth = getAuth(this.app);
  }

  // Authentication methods
  async signInAnonymously(): Promise<FirebaseUser> {
    try {
      const result = await signInAnonymously(this.auth);
      return result.user;
    } catch (error) {
      console.error('Error signing in anonymously:', error);
      throw error;
    }
  }

  async createUserWithEmail(email: string, password: string): Promise<FirebaseUser> {
    try {
      const result = await createUserWithEmailAndPassword(this.auth, email, password);
      return result.user;
    } catch (error) {
      console.error('Error creating user with email:', error);
      throw error;
    }
  }

  async signInWithEmail(email: string, password: string): Promise<FirebaseUser> {
    try {
      const result = await signInWithEmailAndPassword(this.auth, email, password);
      return result.user;
    } catch (error) {
      console.error('Error signing in with email:', error);
      throw error;
    }
  }

  async signOut(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  }

  getCurrentUser(): FirebaseUser | null {
    return this.auth.currentUser;
  }

  // User profile methods
  async createUserProfile(user: User): Promise<string> {
    try {
      const docRef = await addDoc(collection(this.db, 'users'), {
        ...user,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  }

  async updateUserProfile(userId: string, updates: Partial<User>): Promise<void> {
    try {
      const userRef = doc(this.db, 'users', userId);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Mood entry methods
  async saveMoodEntry(moodEntry: MoodEntry): Promise<string> {
    try {
      const docRef = await addDoc(collection(this.db, 'moodEntries'), {
        ...moodEntry,
        timestamp: new Date(moodEntry.timestamp),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error saving mood entry:', error);
      throw error;
    }
  }

  async updateMoodEntry(entryId: string, updates: Partial<MoodEntry>): Promise<void> {
    try {
      const entryRef = doc(this.db, 'moodEntries', entryId);
      await updateDoc(entryRef, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating mood entry:', error);
      throw error;
    }
  }

  async deleteMoodEntry(entryId: string): Promise<void> {
    try {
      const entryRef = doc(this.db, 'moodEntries', entryId);
      await deleteDoc(entryRef);
    } catch (error) {
      console.error('Error deleting mood entry:', error);
      throw error;
    }
  }

  async getMoodEntries(userId: string, limitCount: number = 100): Promise<MoodEntry[]> {
    try {
      const q = query(
        collection(this.db, 'moodEntries'),
        where('userId', '==', userId),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const entries: MoodEntry[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        entries.push({
          id: doc.id,
          ...data,
          timestamp: data.timestamp.toDate(),
        } as MoodEntry);
      });
      
      return entries;
    } catch (error) {
      console.error('Error getting mood entries:', error);
      throw error;
    }
  }

  async getRecentMoodEntries(userId: string, days: number = 7): Promise<MoodEntry[]> {
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      const q = query(
        collection(this.db, 'moodEntries'),
        where('userId', '==', userId),
        where('timestamp', '>=', cutoffDate),
        orderBy('timestamp', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const entries: MoodEntry[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        entries.push({
          id: doc.id,
          ...data,
          timestamp: data.timestamp.toDate(),
        } as MoodEntry);
      });
      
      return entries;
    } catch (error) {
      console.error('Error getting recent mood entries:', error);
      throw error;
    }
  }

  // Chat message methods (if you want to store chat history)
  async saveChatMessage(userId: string, message: any): Promise<string> {
    try {
      const docRef = await addDoc(collection(this.db, 'chatMessages'), {
        userId,
        ...message,
        timestamp: new Date(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error saving chat message:', error);
      throw error;
    }
  }

  async getChatHistory(userId: string, limitCount: number = 50): Promise<any[]> {
    try {
      const q = query(
        collection(this.db, 'chatMessages'),
        where('userId', '==', userId),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const messages: any[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        messages.push({
          id: doc.id,
          ...data,
          timestamp: data.timestamp.toDate(),
        });
      });
      
      return messages.reverse(); // Return in chronological order
    } catch (error) {
      console.error('Error getting chat history:', error);
      throw error;
    }
  }

  // Utility method to check Firebase connection
  async testConnection(): Promise<boolean> {
    try {
      // Try to read from a collection (this will work even if empty)
      const testQuery = query(collection(this.db, 'test'), limit(1));
      await getDocs(testQuery);
      return true;
    } catch (error) {
      console.error('Firebase connection test failed:', error);
      return false;
    }
  }
}

export default new FirebaseService();