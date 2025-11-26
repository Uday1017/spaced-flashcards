// src/storage/cardsStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Card = {
  front: string;
  back: string;
  strength: number;
};

const CARDS_KEY = "@flashcards_deck_v1";

// Load cards from storage
export async function loadCards(): Promise<Card[] | null> {
  try {
    const json = await AsyncStorage.getItem(CARDS_KEY);
    if (!json) return null;
    return JSON.parse(json) as Card[];
  } catch (e) {
    console.log("Error loading cards", e);
    return null;
  }
}

// Save cards to storage
export async function saveCards(cards: Card[]): Promise<void> {
  try {
    const json = JSON.stringify(cards);
    await AsyncStorage.setItem(CARDS_KEY, json);
  } catch (e) {
    console.log("Error saving cards", e);
  }
}
