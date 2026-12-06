import { Platform } from 'react-native';

// The Android emulator reaches your laptop at 10.0.2.2. The browser uses localhost.
const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:1234' : 'http://localhost:1234';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

// Ask LM Studio which model is loaded, and use the first one.
async function getModelId(): Promise<string> {
  const response = await fetch(`${BASE_URL}/v1/models`);
  const json = await response.json();
  return json.data[0].id;
}

export async function askModel(systemPrompt: string, history: Message[]): Promise<string> {
  const model = await getModelId();
  const response = await fetch(`${BASE_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history.map((message) => ({ role: message.role, content: message.content })),
      ],
    }),
  });
  if (!response.ok) {
    throw new Error(`LM Studio answered with status ${response.status}`);
  }
  const json = await response.json();
  return json.choices[0].message.content;
}
