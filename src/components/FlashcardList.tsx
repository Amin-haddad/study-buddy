import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Flashcard } from '@/lib/ai';

function Card({ card, index }: { card: Flashcard; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <Pressable style={[styles.card, flipped && styles.cardFlipped]} onPress={() => setFlipped(!flipped)}>
      <Text style={styles.label}>{flipped ? `Answer ${index + 1}` : `Question ${index + 1}`}</Text>
      <Text style={[styles.text, flipped && styles.textFlipped]}>{flipped ? card.answer : card.question}</Text>
      <Text style={styles.hint}>{flipped ? 'Tap to see the question' : 'Tap to see the answer'}</Text>
    </Pressable>
  );
}

export default function FlashcardList({ cards }: { cards: Flashcard[] }) {
  return (
    <View style={styles.list}>
      {cards.map((card, index) => (
        <Card key={index} card={card} index={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 8,
    marginBottom: 8,
    width: '85%',
  },
  card: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fcd34d',
    borderRadius: 14,
    padding: 14,
    minHeight: 90,
  },
  cardFlipped: {
    backgroundColor: '#ecfdf5',
    borderColor: '#6ee7b7',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400e',
    marginBottom: 4,
  },
  text: {
    fontSize: 16,
    color: '#111827',
  },
  textFlipped: {
    color: '#064e3b',
  },
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: '#6b7280',
  },
});
