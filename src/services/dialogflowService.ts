import axios from 'axios';
import Constants from 'expo-constants';
import { DialogflowResponse, ChatMessage } from '../types';

interface DialogflowConfig {
  projectId: string;
  agentId: string;
  location: string;
  languageCode: string;
}

class DialogflowService {
  private config: DialogflowConfig;
  private sessionId: string;
  private sessionPath: string;

  constructor() {
    this.config = {
      projectId: Constants.expoConfig?.extra?.GOOGLE_PROJECT_ID || 'your-project-id',
      agentId: Constants.expoConfig?.extra?.DIALOGFLOW_AGENT_ID || 'your-agent-id',
      location: Constants.expoConfig?.extra?.DIALOGFLOW_LOCATION || 'us-central1',
      languageCode: Constants.expoConfig?.extra?.DIALOGFLOW_LANGUAGE_CODE || 'en',
    };

    this.sessionId = this.generateSessionId();
    this.sessionPath = `projects/${this.config.projectId}/locations/${this.config.location}/agents/${this.config.agentId}/sessions/${this.sessionId}`;
  }

  private generateSessionId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async detectIntent(text: string): Promise<DialogflowResponse> {
    try {
      // For development, we'll use a mock response
      // In production, this would make an actual API call to Dialogflow CX
      const mockResponse = await this.getMockResponse(text);
      return mockResponse;
    } catch (error) {
      console.error('Error detecting intent:', error);
      throw new Error('Failed to process message with Dialogflow');
    }
  }

  private async getMockResponse(text: string): Promise<DialogflowResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerText = text.toLowerCase();
    
    // Simple rule-based responses for development
    let response: DialogflowResponse;

    if (lowerText.includes('sad') || lowerText.includes('depressed') || lowerText.includes('down')) {
      response = {
        fulfillmentText: "I'm sorry to hear you're feeling sad. It's okay to have difficult days. Would you like to talk about what's making you feel this way? Sometimes sharing can help.",
        intent: {
          displayName: 'mood.sad',
          confidence: 0.9,
        },
        parameters: { mood: 'sad' },
        languageCode: 'en',
      };
    } else if (lowerText.includes('happy') || lowerText.includes('good') || lowerText.includes('great')) {
      response = {
        fulfillmentText: "That's wonderful! I'm so glad to hear you're feeling good. What's been going well for you today?",
        intent: {
          displayName: 'mood.happy',
          confidence: 0.9,
        },
        parameters: { mood: 'happy' },
        languageCode: 'en',
      };
    } else if (lowerText.includes('anxious') || lowerText.includes('worried') || lowerText.includes('stressed')) {
      response = {
        fulfillmentText: "It sounds like you're feeling anxious. That can be really challenging. Try taking a few deep breaths with me. Breathe in slowly... and out. You're safe right now.",
        intent: {
          displayName: 'mood.anxious',
          confidence: 0.9,
        },
        parameters: { mood: 'anxious' },
        languageCode: 'en',
      };
    } else if (lowerText.includes('help') || lowerText.includes('support')) {
      response = {
        fulfillmentText: "I'm here to help and support you. You can tell me how you're feeling, and I'll listen and offer some guidance. What would you like to talk about?",
        intent: {
          displayName: 'help.general',
          confidence: 0.8,
        },
        parameters: {},
        languageCode: 'en',
      };
    } else {
      response = {
        fulfillmentText: "Thank you for sharing that with me. How are you feeling right now? I'm here to listen and support you.",
        intent: {
          displayName: 'default.welcome',
          confidence: 0.7,
        },
        parameters: {},
        languageCode: 'en',
      };
    }

    return response;
  }

  async sendMessage(message: string): Promise<ChatMessage> {
    try {
      const dialogflowResponse = await this.detectIntent(message);
      
      const chatMessage: ChatMessage = {
        _id: this.generateSessionId(),
        text: dialogflowResponse.fulfillmentText,
        createdAt: new Date(),
        user: {
          _id: 'chatbot',
          name: 'MoodBot',
          avatar: '🤖',
        },
      };

      return chatMessage;
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Return error message
      return {
        _id: this.generateSessionId(),
        text: "I'm sorry, I'm having trouble responding right now. Please try again later.",
        createdAt: new Date(),
        user: {
          _id: 'chatbot',
          name: 'MoodBot',
          avatar: '🤖',
        },
      };
    }
  }

  // Method to actually call Dialogflow CX API (for production)
  private async callDialogflowAPI(text: string): Promise<DialogflowResponse> {
    const url = `https://${this.config.location}-dialogflow.googleapis.com/v3/${this.sessionPath}:detectIntent`;
    
    const requestBody = {
      queryInput: {
        text: {
          text: text,
        },
        languageCode: this.config.languageCode,
      },
    };

    // Note: This requires proper authentication (service account key)
    // For Expo managed workflow, you'd typically use a backend endpoint
    const response = await axios.post(url, requestBody, {
      headers: {
        'Authorization': 'Bearer YOUR_ACCESS_TOKEN', // Implement proper auth
        'Content-Type': 'application/json',
      },
    });

    return {
      fulfillmentText: response.data.queryResult.responseMessages[0]?.text?.text[0] || 'Sorry, I didn\'t understand.',
      intent: {
        displayName: response.data.queryResult.intent?.displayName || 'unknown',
        confidence: response.data.queryResult.intentDetectionConfidence || 0,
      },
      parameters: response.data.queryResult.parameters || {},
      languageCode: this.config.languageCode,
    };
  }

  resetSession(): void {
    this.sessionId = this.generateSessionId();
    this.sessionPath = `projects/${this.config.projectId}/locations/${this.config.location}/agents/${this.config.agentId}/sessions/${this.sessionId}`;
  }
}

export default new DialogflowService();