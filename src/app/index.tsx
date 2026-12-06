import { FlatList, StyleSheet, Text, View } from 'react-native';
import MessageBubble from '@/components/MessageBubble';
import { Message } from '@/lib/ai';

const DEMO_MESSAGES: Message[] = [
  { id: '1', role: 'user', content: 'What is a migration?' },
  { id: '2', role: 'assistant', content: 'A migration describes a database table in code.' },
];

export default function ChatScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        style={styles.list}
        data={DEMO_MESSAGES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Ask me anything about your courses.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f3f4f6',
  },
  list: {
    flex: 1,
  },
  empty: {
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 40,
  },
});
