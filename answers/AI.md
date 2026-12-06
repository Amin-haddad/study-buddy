# AI session – Study Buddy – Answers

## Question 1
Id shown on `http://localhost:1234/v1/models`:

```
ibm/granite-4-micro
```

## Question 2
**`alignSelf`** decides the side. In `MessageBubble`, the user's bubble gets `alignSelf: 'flex-end'` (pushed to the right of the list) and the model's bubble gets `alignSelf: 'flex-start'` (kept on the left). The choice is made by `isUser ? styles.user : styles.assistant`, from `message.role`. `maxWidth: '85%'` keeps a gap on the other side, so the bubbles do not take the full width.

