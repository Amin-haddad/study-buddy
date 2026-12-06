import { StyleSheet, Text, View } from 'react-native';
import FlashcardList from '@/components/FlashcardList';
import { Message } from '@/lib/ai';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  if (message.cards) {
    return <FlashcardList cards={message.cards} />;
  }
  return (
    <View style={[styles.bubble, isUser ? styles.user : styles.assistant]}>
      <Text style={isUser ? styles.userText : styles.assistantText}>{message.content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '85%',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#7c3aed',
  },
  assistant: {
    alignSelf: 'flex-start',
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  userText: {
    color: '#ffffff',
    fontSize: 16,
  },
  assistantText: {
    color: '#064e3b',
    fontSize: 16,
  },
});
