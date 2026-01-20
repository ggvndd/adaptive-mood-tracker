import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GiftedChat, IMessage, Send, Bubble } from 'react-native-gifted-chat';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import dialogflowService from '../../services/dialogflowService';

export default function ChatScreen() {
  const { state } = useTheme();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  const styles = createStyles(state.colors);

  useEffect(() => {
    // Initial welcome message
    setMessages([
      {
        _id: 1,
        text: 'Hi! I\'m MoodBot, your emotional wellness companion. How are you feeling today?',
        createdAt: new Date(),
        user: {
          _id: 'chatbot',
          name: 'MoodBot',
          avatar: '🤖',
        },
      },
    ]);
  }, []);

  const onSend = async (newMessages: IMessage[] = []) => {
    const userMessage = newMessages[0];
    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessages));
    
    setIsTyping(true);
    
    try {
      const botResponse = await dialogflowService.sendMessage(userMessage.text);
      
      const botMessage: IMessage = {
        _id: botResponse._id,
        text: botResponse.text,
        createdAt: botResponse.createdAt,
        user: botResponse.user,
      };
      
      setMessages(previousMessages => GiftedChat.append(previousMessages, [botMessage]));
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const renderSend = (props: any) => (
    <Send {...props}>
      <View style={styles.sendButton}>
        <Ionicons name="send" size={20} color={state.colors.primary} />
      </View>
    </Send>
  );

  const renderBubble = (props: any) => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: {
          backgroundColor: state.colors.primary,
        },
        left: {
          backgroundColor: state.colors.surface,
        },
      }}
      textStyle={{
        right: {
          color: 'white',
        },
        left: {
          color: state.colors.text,
        },
      }}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{
          _id: 'user',
        }}
        renderSend={renderSend}
        renderBubble={renderBubble}
        isTyping={isTyping}
        placeholder="Type your message..."
        textInputStyle={styles.textInput}
        messagesContainerStyle={styles.messagesContainer}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  sendButton: {
    marginRight: 10,
    marginBottom: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  textInput: {
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  messagesContainer: {
    backgroundColor: colors.background,
  },
});