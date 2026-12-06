# AI session – Study Buddy – Answers

## Question 1
Id shown on `http://localhost:1234/v1/models`:

```
ibm/granite-4-micro
```

## Question 2
**`alignSelf`** decides the side. In `MessageBubble`, the user's bubble gets `alignSelf: 'flex-end'` (pushed to the right of the list) and the model's bubble gets `alignSelf: 'flex-start'` (kept on the left). The choice is made by `isUser ? styles.user : styles.assistant`, from `message.role`. `maxWidth: '85%'` keeps a gap on the other side, so the bubbles do not take the full width.

## Question 3
My laptop takes about **⟨fill in: X⟩ seconds** to answer. The first question is the slowest, because LM Studio loads the model into memory first; the next answers are faster.

## Question 4
With the LM Studio server stopped, my question appears on the right but **no answer ever comes** and nothing tells me why. `fetch` cannot connect to `10.0.2.2:1234`, so `askModel` throws an error (`TypeError: Network request failed`). Nothing catches it in `send`, so the promise is rejected without being handled: in development, Expo only shows an unhandled-promise-rejection error in its developer overlay. A user of the finished app would see nothing at all.
It is a problem for a user because the app looks frozen: they don't know if the model is still thinking, if they should wait or retry, or that the server is the problem. The app must show that it is waiting and explain errors (done in STEP-5).

