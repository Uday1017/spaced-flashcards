// src/components/Flashcard.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export type FlashcardProps = {
  label: string; // "Question" or "Answer"
  text: string; // front/back content
  showBack: boolean; // used just for button text
  onFlip: () => void;
  onNext: () => void;
  index: number;
  total: number;
};

export default function Flashcard(props: FlashcardProps) {
  const { label, text, showBack, onFlip, onNext, index, total } = props;

  return (
    <>
      <View style={styles.card}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btnPrimary} onPress={onFlip}>
          <Text style={styles.btnText}>
            {showBack ? "Show Question" : "Show Answer"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnOutline} onPress={onNext}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.progress}>
        Card {index + 1} / {total}
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    padding: 22,
    borderRadius: 12,
    minHeight: 150,
    justifyContent: "center",
  },
  label: { color: "#94a3b8", marginBottom: 8, fontSize: 14 },
  text: { color: "white", fontSize: 18 },
  row: { flexDirection: "row", width: "100%", marginTop: 20 },
  btnPrimary: {
    flex: 1,
    marginRight: 8,
    backgroundColor: "#22c55e",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnOutline: {
    flex: 1,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: "#22c55e",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "600" },
  progress: { color: "#bbb", marginTop: 14, textAlign: "center" },
});
