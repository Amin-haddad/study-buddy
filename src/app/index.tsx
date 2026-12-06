import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import MessageBubble from '@/components/MessageBubble';
import { askModel, Message } from '@/lib/ai';

const PROMPT = 'You are a patient tutor. Explain simply, with a short example. Answer in 5 sentences maximum.';

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function send() {
    if (text.trim() === '' || loading) return;
    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: text.trim() };
    const history = [...messages, userMessage];
    setMessages(history);
    setText('');
    setError('');
    setLoading(true);
    try {
      const answer = await askModel(PROMPT, history);
      const assistantMessage: Message = { id: Date.now().toString() + '-a', role: 'assistant', content: answer };
      setMessages([...history, assistantMessage]);
    } catch {
      setError('Cannot reach LM Studio. Is the server started, with a model loaded?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <FlatList
        style={styles.list}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Ask me anything about your courses.</Text>}
      />

      {loading && (
        <View style={styles.status}>
          <ActivityIndicator />
          <Text style={styles.statusText}>Thinking…</Text>
        </View>
      )}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type your question"
          value={text}
          onChangeText={setText}
          multiline
        />
        <Pressable
          style={[styles.send, (loading || text.trim() === '') && styles.sendDisabled]}
          onPress={send}
          disabled={loading || text.trim() === ''}
        >
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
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
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  statusText: {
    color: '#6b7280',
  },
  error: {
    color: '#b91c1c',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    maxHeight: 120,
  },
  send: {
    backgroundColor: '#7c3aed',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: {
    opacity: 0.4,
  },
  sendText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
