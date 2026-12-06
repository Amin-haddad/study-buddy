# AI session – Study Buddy – Answers

## Question 1
Id shown on `http://localhost:1234/v1/models`:

```
ibm/granite-4-micro
```

## Question 2
**`alignSelf`** decides the side. In `MessageBubble`, the user's bubble gets `alignSelf: 'flex-end'` (pushed to the right of the list) and the model's bubble gets `alignSelf: 'flex-start'` (kept on the left). The choice is made by `isUser ? styles.user : styles.assistant`, from `message.role`. `maxWidth: '85%'` keeps a gap on the other side, so the bubbles do not take the full width.

## Question 3
My laptop takes about **2 seconds** to answer: **1.91 s** for the first question and **1.63 s** for the second. The first one is a little slower because the model has just been loaded; after that, answers are faster.

## Question 4
With the LM Studio server stopped, my question appears on the right but **no answer ever comes** and nothing tells me why. `fetch` cannot connect to `10.0.2.2:1234`, so `askModel` throws an error (`TypeError: Network request failed`). Nothing catches it in `send`, so the promise is rejected without being handled: in development, Expo only shows an unhandled-promise-rejection error in its developer overlay. A user of the finished app would see nothing at all.
It is a problem for a user because the app looks frozen: they don't know if the model is still thinking, if they should wait or retry, or that the server is the problem. The app must show that it is waiting and explain errors (done in STEP-5).

## Question 5
- **`try`** contains the code that may fail: calling `askModel()` (two network requests to LM Studio) and adding the answer bubble. If everything works, the answer is shown and `catch` is skipped.
- **`catch`** runs only if something in `try` throws an error (server stopped, no model loaded, bad status, bad JSON). Instead of crashing or failing silently, it saves a clear message in the `error` state, which is shown in red above the input.
- **`finally`** runs **in every case**, after `try` or after `catch`. It calls `setLoading(false)`, so "Thinking…" always disappears and the Send button is enabled again, even when the request failed. Without it, an error would leave the app stuck in loading mode.

## Question 6
Mode **Quiz me**, topic sent: *"SQL joins"*.

The model did **not** ask a question. Instead it explained the topic: it listed the types of joins (INNER, LEFT, RIGHT, FULL, CROSS and NATURAL JOIN) with one line each, and ended with "Each type of join has its own use case depending on what kind of data you want to retrieve from your database."

So `granite-4-micro` ignored the Quiz me instruction ("Ask the student one short question about the topic, then wait for the answer"). A small 3B model follows instructions less reliably than a large one, especially when the user message (just "SQL joins") looks like a request for an explanation. Writing a stricter instruction, for example "Your whole reply must be ONE question, ending with a question mark. Do not explain the topic.", would help.

The **Fix my code** mode (6.5) uses this instruction:
> You are a code reviewer helping a student. The student sends you a piece of code. Find the bug or bugs, explain each one in one short sentence, then show the full corrected code in a code block. Do not change anything that is not related to a bug.

## Question 7
My mode: **Summarise notes**. It turns my course notes into revision material.

Instruction:
> You help a software engineering student revise. The student pastes course notes. Reply in three parts: "Key ideas:" with 3 to 6 short bullet points, "Words to know:" with each important term and a one-line definition, and "Exam questions:" with 3 questions a teacher could ask on these notes. Only use what is in the notes; if something is unclear or missing, say so instead of inventing it.

Why this instruction: it gives a fixed format (three titled parts) so every answer is easy to scan, limits the length, and forbids the model from inventing content that is not in my notes, a common problem with small models.

Tested with three different notes: **React Native** (props, state, FlatList), **databases** (primary and foreign keys, normalisation) and **networks** (TCP vs UDP).

One answer I am happy with, for the networks notes (TCP vs UDP):

> - **TCP (Transmission Control Protocol)**:
>   - Connection-Oriented: Establishes a dedicated connection before data transfer begins.
>   - **Three-Way Handshake**:
>     - A process where the client sends a SYN packet to the server, the server responds with a SYN-ACK packet, and finally, the client replies with an ACK packet. This sequence confirms both parties' readiness for communication.
>   - Guarantees Delivery: Ensures that data packets are delivered in the correct order.
>   - **Packet Order**: Maintains the sequence of packets to ensure that they arrive correctly.
> - **UDP (User Datagram Protocol)**:
>   - Connectionless: No dedicated connection is established before data transfer; it's a "fire-and-forget" model.
>   - Faster than TCP as there’s no handshake process required for every packet sent.
>   - No Guarantee of Delivery or Order: Does not ensure that packets will be received or in the correct sequence.
> - **Use Cases**:
>   - **TCP**: Primarily used for activities requiring reliability and order, such as web browsing (for loading web pages) and email transmission.
>   - **UDP**: Used for applications where speed is crucial and some loss of data can occur without significant impact, like video calls, online gaming, and DNS lookups.

What I like: the notes are turned into a clear structure (TCP / UDP / use cases) that is quick to revise, every point of my notes is kept, and it adds the full names of the protocols.
What could be better: the model did not use my three parts ("Key ideas", "Words to know", "Exam questions"), so there are no exam questions, and it added details that were not in my notes (the SYN / SYN-ACK / ACK steps). Those details are correct, but the instruction asked it not to add content. As in Question 6, the small model follows the topic well but follows the requested format less strictly.

## Bonus

### Clear button
A **Clear** button in the header (top right, added with `<Stack.Screen options={{ headerRight: ... }} />` from the screen) calls `clear()`, which empties `messages` and the error message. It is disabled while the model is thinking or when there is nothing to clear.

### Flashcards mode
A fifth mode, **Flashcards**, asks the model to answer **only** with JSON:
> You make revision flashcards. The student gives a topic. Answer ONLY with a JSON array of 4 objects, each with a "question" and an "answer" field, both short strings. No text before or after the JSON, no code block. Example: [{"question": "What is a prop?", "answer": "A value a parent passes to a component."}]

- `parseFlashcards()` in `src/lib/ai.ts` reads the answer. Small models often add a sentence or wrap the JSON in a ```json block anyway, so it keeps only the text between the first `[` and the last `]`, parses it with `JSON.parse` inside a `try`, and keeps only objects that really have a `question` and an `answer` string.
- If it works, the cards are stored on the message (`cards?: Flashcard[]`) and `MessageBubble` shows a `FlashcardList` instead of a text bubble. Each card shows its question; tapping it flips it to the answer (and back), with a different colour.
- If the JSON is invalid, the app does not crash: it shows the model's text in a normal bubble with a red note "The model did not answer with valid flashcards".
