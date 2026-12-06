import { Stack } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import MessageBubble from '@/components/MessageBubble';
import { askModel, Message, parseFlashcards } from '@/lib/ai';

const MODES = [
  {
    label: 'Explain',
    prompt: 'You are a patient tutor. Explain simply, with a short example. Answer in 5 sentences maximum.',
  },
  {
    label: 'Quiz me',
    prompt: 'You are a tutor. Ask the student one short question about the topic, then wait for the answer and correct it kindly.',
  },
  {
    label: 'Fix my code',
    prompt:
      'You are a code reviewer helping a student. The student sends you a piece of code. Find the bug or bugs, explain each one in one short sentence, then show the full corrected code in a code block. Do not change anything that is not related to a bug.',
  },
  {
    label: 'Summarise notes',
    prompt:
      'You help a software engineering student revise. The student pastes course notes. Reply in three parts: "Key ideas:" with 3 to 6 short bullet points, "Words to know:" with each important term and a one-line definition, and "Exam questions:" with 3 questions a teacher could ask on these notes. Only use what is in the notes; if something is unclear or missing, say so instead of inventing it.',
  },
  {
    label: 'Flashcards',
    prompt:
      'You make revision flashcards. The student gives a topic. Answer ONLY with a JSON array of 4 objects, each with a "question" and an "answer" field, both short strings. No text before or after the JSON, no code block. Example: [{"question": "What is a prop?", "answer": "A value a parent passes to a component."}]',
  },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [mode, setMode] = useState(MODES[0]);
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
      const answer = await askModel(mode.prompt, history);
      const assistantMessage: Message = { id: Date.now().toString() + '-a', role: 'assistant', content: answer };
      if (mode.label === 'Flashcards') {
        const cards = parseFlashcards(answer);
        if (cards) {
          assistantMessage.cards = cards;
        } else {
          setError('The model did not answer with valid flashcards. Showing its text instead.');
        }
      }
      setMessages([...history, assistantMessage]);
    } catch {
      setError('Cannot reach LM Studio. Is the server started, with a model loaded?');
    } finally {
      setLoading(false);
    }
  }

  // Bonus: empty the conversation
  function clear() {
    setMessages([]);
    setError('');
  }

  const canClear = messages.length > 0 && !loading;

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={clear} disabled={!canClear} style={styles.clear}>
              <Text style={[styles.clearText, !canClear && styles.clearDisabled]}>Clear</Text>
            </Pressable>
          ),
        }}
      />

      <View style={styles.modes}>
        {MODES.map((item) => (
          <Pressable
            key={item.label}
            style={[styles.mode, item.label === mode.label && styles.modeActive]}
            onPress={() => setMode(item)}
          >
            <Text style={item.label === mode.label ? styles.modeTextActive : styles.modeText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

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
  clear: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearText: {
    color: '#b91c1c',
    fontWeight: '600',
    fontSize: 16,
  },
  clearDisabled: {
    opacity: 0.3,
  },
  modes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  mode: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
  },
  modeActive: {
    backgroundColor: '#111827',
    borderColor: '#111827',
  },
  modeText: {
    color: '#111827',
  },
  modeTextActive: {
    color: '#ffffff',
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
