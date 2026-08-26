import * as FileSystem from "expo-file-system/legacy";

const DB_FILE = `${FileSystem.documentDirectory}CardlyDatabase.json`;

export type DeckCover =
  | { type: "emoji"; value: string }
  | { type: "image"; value: string }
  | { type: "color"; value: string };

export type StoredCard = {
  id: string;
  front: string;
  back: string;
  createdAt: string;
  updatedAt: string;
  state?: number; // 0: New, 1: Learning, 2: Review, 3: Relearning
  due?: string;
  stability?: number;
  difficulty?: number;
  elapsed_days?: number;
  scheduled_days?: number;
  reps?: number;
  lapses?: number;
  last_review?: string;
};

export type StoredDeck = {
  id: string;
  user_id?: string | number | null;
  title: string;
  description: string;
  cover: DeckCover;
  cards: Record<string, StoredCard>;
  server_id?: number | string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateDeckPayload = {
  user_id?: string | number | null;
  title: string;
  description: string;
  cover: DeckCover;
  cards: Record<string, StoredCard>;
  server_id?: number | string | null;
};

export type UserStudyStats = {
  streak: number;
  streakCount: number; // Compatibility alias
  lastStudiedDate: string | null; // Format: "YYYY-MM-DD"
  cardsStudiedToday: number;
  todayCardsStudied: number; // Compatibility alias
  totalCardsStudied: number;
  dailyGoal: number;
};

export type CardlyDatabase = {
  decks: Record<string, StoredDeck>;
  statsByUser: Record<string, any>;
  settings?: Record<string, unknown>;
};

const DEFAULT_DATABASE: CardlyDatabase = {
  decks: {},
  statsByUser: {},
  settings: {},
};

let databaseMemoryCache: CardlyDatabase | null = null;

export async function getDatabase(): Promise<CardlyDatabase> {
  if (databaseMemoryCache) {
    return databaseMemoryCache;
  }

  try {
    const info = await FileSystem.getInfoAsync(DB_FILE);

    if (!info.exists) {
      await saveDatabase(DEFAULT_DATABASE);
      return DEFAULT_DATABASE;
    }

    const content = await FileSystem.readAsStringAsync(DB_FILE, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    if (!content.trim()) {
      await saveDatabase(DEFAULT_DATABASE);
      return DEFAULT_DATABASE;
    }

    const parsed = JSON.parse(content) as CardlyDatabase;

    if (!parsed || typeof parsed !== "object" || !parsed.decks) {
      await saveDatabase(DEFAULT_DATABASE);
      return DEFAULT_DATABASE;
    }

    if (!parsed.statsByUser) {
      parsed.statsByUser = {};
    }

    databaseMemoryCache = parsed;
    return parsed;
  } catch (error) {
    console.error("Failed to read database file:", error);
    databaseMemoryCache = DEFAULT_DATABASE;
    return DEFAULT_DATABASE;
  }
}

export async function saveDatabase(data: CardlyDatabase): Promise<void> {
  try {
    const serialized = JSON.stringify(data, null, 2);
    await FileSystem.writeAsStringAsync(DB_FILE, serialized, {
      encoding: FileSystem.EncodingType.UTF8,
    });
    databaseMemoryCache = data;
  } catch (error) {
    console.error("Failed to write database file:", error);
    throw error;
  }
}

export async function clearDatabase(): Promise<void> {
  databaseMemoryCache = DEFAULT_DATABASE;
  await saveDatabase(DEFAULT_DATABASE);
}

// -------------------------------------------------------------
// DECK OPERATIONS
// -------------------------------------------------------------

export async function createDeck(
  payload: CreateDeckPayload,
): Promise<StoredDeck> {
  const database = await getDatabase();
  const now = new Date().toISOString();
  const newDeckId = `deck_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const newDeck: StoredDeck = {
    id: newDeckId,
    user_id: payload.user_id ?? null,
    title: payload.title,
    description: payload.description,
    cover: payload.cover,
    cards: payload.cards,
    server_id: payload.server_id ?? null,
    createdAt: now,
    updatedAt: now,
  };

  database.decks[newDeckId] = newDeck;
  await saveDatabase(database);

  return newDeck;
}

export async function updateDeck(
  deckId: string,
  updatedFields: Partial<Omit<StoredDeck, "id" | "createdAt">>,
): Promise<StoredDeck | null> {
  const database = await getDatabase();
  const deck = database.decks[deckId];
  if (!deck) return null;

  const now = new Date().toISOString();
  const updatedDeck: StoredDeck = {
    ...deck,
    ...updatedFields,
    updatedAt: now,
  };

  database.decks[deckId] = updatedDeck;
  await saveDatabase(database);
  return updatedDeck;
}

export async function getDecks(
  userId?: string | number | null,
): Promise<StoredDeck[]> {
  const database = await getDatabase();
  const allDecks = Object.values(database.decks);

  if (userId === undefined || userId === null || userId === "") {
    return [];
  }

  return allDecks.filter((deck) => String(deck.user_id) === String(userId));
}

export async function getDeckById(
  deckId: string,
): Promise<StoredDeck | undefined> {
  const database = await getDatabase();
  return database.decks[deckId];
}

export async function deleteDeck(deckId: string): Promise<boolean> {
  const database = await getDatabase();

  if (!database.decks[deckId]) {
    return false;
  }

  delete database.decks[deckId];
  await saveDatabase(database);
  return true;
}

// -------------------------------------------------------------
// STUDY STATISTICS & CARD REVIEWS
// -------------------------------------------------------------

export async function getStudyStats(
  userId: string | number,
): Promise<UserStudyStats> {
  const database = await getDatabase();
  const today = new Date().toISOString().slice(0, 10);
  const rawStats = database.statsByUser?.[String(userId)];

  const streak = rawStats?.streak ?? rawStats?.streakCount ?? 0;
  const lastStudiedDate = rawStats?.lastStudiedDate ?? null;
  const rawCardsToday =
    rawStats?.cardsStudiedToday ?? rawStats?.todayCardsStudied ?? 0;
  const cardsToday = lastStudiedDate === today ? rawCardsToday : 0;
  const total = rawStats?.totalCardsStudied ?? 0;
  const dailyGoal = rawStats?.dailyGoal ?? 20;

  return {
    streak,
    streakCount: streak,
    lastStudiedDate,
    cardsStudiedToday: cardsToday,
    todayCardsStudied: cardsToday,
    totalCardsStudied: total,
    dailyGoal,
  };
}

export async function getUserStats(
  userId: string | number,
): Promise<UserStudyStats> {
  return getStudyStats(userId);
}

export type CardReviewRating = 1 | 2 | 3 | 4; // 1: Again, 2: Hard, 3: Good, 4: Easy

export async function recordCardStudy(
  userId: string | number,
  deckId: string,
  cardId: string,
  rating: CardReviewRating,
): Promise<void> {
  const database = await getDatabase();
  const key = String(userId);
  const now = new Date();
  const today = now.toISOString().split("T")[0];

  // 1. Update Card in Deck
  const deck = database.decks[deckId];
  if (deck && deck.cards[cardId]) {
    const card = deck.cards[cardId];
    const prevReps = card.reps || 0;
    const prevLapses = card.lapses || 0;

    deck.cards[cardId] = {
      ...card,
      reps: prevReps + 1,
      lapses: rating === 1 ? prevLapses + 1 : prevLapses,
      last_review: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    deck.updatedAt = now.toISOString();
  }

  // 2. Update User Daily & Streak Stats
  if (!database.statsByUser) {
    database.statsByUser = {};
  }

  const currentStats = await getStudyStats(userId);

  let newStreak = currentStats.streak;
  const lastDate = currentStats.lastStudiedDate;

  if (!lastDate) {
    newStreak = 1;
  } else if (lastDate !== today) {
    const prevDateObj = new Date(lastDate);
    const todayDateObj = new Date(today);
    const diffTime = Math.abs(todayDateObj.getTime() - prevDateObj.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      newStreak += 1;
    } else if (diffDays > 1) {
      newStreak = 1;
    }
  }

  const cardsToday =
    currentStats.lastStudiedDate === today
      ? currentStats.todayCardsStudied + 1
      : 1;

  database.statsByUser[key] = {
    streak: newStreak,
    streakCount: newStreak,
    lastStudiedDate: today,
    cardsStudiedToday: cardsToday,
    todayCardsStudied: cardsToday,
    totalCardsStudied: currentStats.totalCardsStudied + 1,
    dailyGoal: currentStats.dailyGoal || 20,
  };

  await saveDatabase(database);
}
