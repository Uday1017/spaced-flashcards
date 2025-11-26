import React, { useState, useEffect } from "react";
import { loadCards, saveCards, Card } from "../../src/storage/cardsStorage";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Flashcards from "../../src/components/Flashcards";

const INITIAL_CARDS: Card[] = [
  {
    front: "What is React Native?",
    back: "A framework for building cross-platform mobile apps using JavaScript and React.",
    strength: 0,
  },
  {
    front: "Define a Component",
    back: "Reusable piece of UI that can manage its own structure and behavior.",
    strength: 0,
  },
  {
    front: "What is State?",
    back: "Data inside a component that changes and triggers re-render.",
    strength: 0,
  },
];

export default function FlashcardsScreen() {
  const [cards, setCards] = useState<Card[]>(INITIAL_CARDS);
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);


  const total = cards.length;
  const current = total > 0 ? cards[index] : undefined;

  useEffect(() => {
    (async () => {
      const stored = await loadCards();
      if (stored && stored.length > 0) {
        setCards(stored);
        setIndex(0);
        setShowBack(false);
      }
      setIsLoaded(true);
    })();
  }, []);
    useEffect(() => {
      if (!isLoaded) return; // avoid saving before initial load
      saveCards(cards);
    }, [cards, isLoaded]);


  const handleFlip = () => setShowBack((prev) => !prev);

  const handleNext = () => {
    if (cards.length === 0) return;
    setShowBack(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  // 🔹 adjustStrength: simple spaced-repetition style scoring (0–5)
  const adjustStrength = (delta: number) => {
    setCards((prev) =>
      prev.map((card, i) => {
        if (i !== index) return card;
        const nextStrength = Math.max(
          0,
          Math.min(5, (card.strength ?? 0) + delta)
        );
        return { ...card, strength: nextStrength };
      })
    );
  };

  const handleAddCard = () => {
    const trimmedFront = newFront.trim();
    const trimmedBack = newBack.trim();

    if (!trimmedFront || !trimmedBack) {
      // simple validation, later you can upgrade this
      return;
    }

    const updated = [
      ...cards,
      {
        front: trimmedFront,
        back: trimmedBack,
        strength: 0, // new cards start as "weak"
      },
    ];

    setCards(updated);
    setNewFront("");
    setNewBack("");

    // If this was the first card, reset index to 0
    if (updated.length === 1) {
      setIndex(0);
      setShowBack(false);
    }
  };

  // 🔹 Derived "dashboard" metrics
  const masteredCount = cards.filter((c) => (c.strength ?? 0) >= 4).length;
  const weakCount = cards.filter((c) => (c.strength ?? 0) <= 1).length;
  const averageStrength =
    cards.length === 0
      ? 0
      : Math.round(
          (cards.reduce((sum, c) => sum + (c.strength ?? 0), 0) /
            cards.length) *
            10
        ) / 10; // one decimal

  const strengthLabelFor = (s: number | undefined) => {
    const value = s ?? 0;
    if (value >= 4) return "Mastered";
    if (value >= 2) return "In Progress";
    return "Needs Practice";
  };

  const currentStrength = current?.strength ?? 0;
  const currentStrengthLabel = strengthLabelFor(currentStrength);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.header}>Flashcards MVP</Text>

        {total > 0 && current ? (
          <>
            <Flashcards
              label={showBack ? "Answer" : "Question"}
              text={showBack ? current.back : current.front}
              showBack={showBack}
              onFlip={handleFlip}
              onNext={handleNext}
              index={index}
              total={total}
            />

            {/* 🔹 Rating buttons: Again / Good / Easy */}
            <View style={styles.rateRow}>
              <TouchableOpacity
                style={[styles.rateBtn, { backgroundColor: "#ef4444" }]}
                onPress={() => adjustStrength(-1)}
              >
                <Text style={styles.rateText}>Again</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.rateBtn, { backgroundColor: "#3b82f6" }]}
                onPress={() => adjustStrength(1)}
              >
                <Text style={styles.rateText}>Good</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.rateBtn, { backgroundColor: "#22c55e" }]}
                onPress={() => adjustStrength(2)}
              >
                <Text style={styles.rateText}>Easy</Text>
              </TouchableOpacity>
            </View>

            {/* 🔹 Show current card's strength */}
            <Text style={styles.currentStrength}>
              Strength: {currentStrength}/5 ({currentStrengthLabel})
            </Text>
          </>
        ) : (
          <Text style={styles.emptyText}>
            No cards yet. Add your first flashcard below.
          </Text>
        )}

        {/* 🔹 Deck summary "dashboard" */}
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Deck Summary</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Cards</Text>
              <Text style={styles.summaryValue}>{total}</Text>
            </View>

            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Mastered (≥4)</Text>
              <Text style={styles.summaryValue}>{masteredCount}</Text>
            </View>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Needs Practice (≤1)</Text>
              <Text style={styles.summaryValue}>{weakCount}</Text>
            </View>

            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Avg Strength</Text>
              <Text style={styles.summaryValue}>{averageStrength}</Text>
            </View>
          </View>
        </View>

        {/* 🔹 Add new card form */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Add New Flashcard</Text>

          <TextInput
            style={styles.input}
            placeholder="Question"
            placeholderTextColor="#6b7280"
            value={newFront}
            onChangeText={setNewFront}
          />

          <TextInput
            style={[styles.input, styles.answerInput]}
            placeholder="Answer"
            placeholderTextColor="#6b7280"
            value={newBack}
            onChangeText={setNewBack}
            multiline
          />

          <TouchableOpacity style={styles.addBtn} onPress={handleAddCard}>
            <Text style={styles.addBtnText}>Add Card</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    alignItems: "stretch",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "white",
    marginBottom: 20,
  },
  emptyText: {
    color: "#e5e7eb",
    marginBottom: 20,
    textAlign: "center",
  },
  summary: {
    width: "100%",
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryItem: {
    flex: 1,
    marginRight: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#e5e7eb",
  },
  form: {
    width: "100%",
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  formTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#1f2937",
    borderRadius: 8,
    padding: 12,
    color: "white",
    marginBottom: 8,
    backgroundColor: "#020617",
  },
  answerInput: {
    minHeight: 60,
    textAlignVertical: "top",
  },
  addBtn: {
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#22c55e",
    alignItems: "center",
  },
  addBtnText: {
    color: "#022c22",
    fontWeight: "700",
  },
  rateRow: {
    flexDirection: "row",
    width: "100%",
    marginTop: 16,
    marginBottom: 4,
  },
  rateBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  rateText: {
    color: "white",
    fontWeight: "600",
  },
  currentStrength: {
    color: "#e5e7eb",
    marginBottom: 12,
    marginTop: 4,
    alignSelf: "flex-start",
  },
});
