# Spaced Flashcards

A React Native + Expo app that lets you:

- Review flashcards (question/answer)
- Rate recall as **Again / Good / Easy**
- Track a strength score per card (0–5)
- View deck summary: **Mastered / Weak / Avg Strength**
- Persist progress with **AsyncStorage**

This project is structured with:

app/(tabs)/index.tsx → main screen (logic + UI)
src/components/Flashcards.tsx → presentational card component
src/storage/cardsStorage.ts → persistence layer

Strength scores update using spaced-repetition logic:

| Button   | Effect            | Strength Change |
| -------- | ----------------- | --------------- |
| ❗ Again | Forgot            | −1              |
| 👍 Good  | Acceptable recall | +1              |
| 🚀 Easy  | Strong recall     | +2              |

---

### Planned improvements:

- Add flip animation
- Add multiple decks / tags
- Add EAS build for device deployment
- Sync via backend instead of local only
