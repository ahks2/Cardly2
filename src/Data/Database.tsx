import * as FileSystem from "expo-file-system/legacy";
import { DeckCover } from "../Screens/FlashCardDescription";

export type StoredCard = {
  id: string;
  front: string;
  back: string;
};

export type StoredDeck = {
  id: string;
  title: string;
  description: string;
  cover: DeckCover;
  cards: Record<string, StoredCard>;
  createdAt: string;
  updatedAt: string;
};

type CreateDeckPayload = {
  title: string;
  description: string;
  cover: DeckCover;
  cards: Record<string, StoredCard>;
};

type CardlyDatabase = {
  decks: Record<string, StoredDeck>;
};

const DATABASE_FILE_NAME = "CardlyDatabase.json";

const DATABASE_FILE_URI = `${FileSystem.documentDirectory}${DATABASE_FILE_NAME}`;

const EMPTY_DATABASE: CardlyDatabase = {
  decks: {},
};

/**
 * Reads the local JSON database from phone storage.
 *
 * If this is the first time the app runs, it creates
 * CardlyDatabase.json automatically.
 */
async function getDatabase(): Promise<CardlyDatabase> {
  const fileInfo = await FileSystem.getInfoAsync(DATABASE_FILE_URI);

  // No database file yet: create it with an empty decks object.
  if (!fileInfo.exists) {
    await FileSystem.writeAsStringAsync(
      DATABASE_FILE_URI,
      JSON.stringify(EMPTY_DATABASE, null, 2),
      {
        encoding: FileSystem.EncodingType.UTF8,
      },
    );

    return EMPTY_DATABASE;
  }

  try {
    const fileContent = await FileSystem.readAsStringAsync(DATABASE_FILE_URI, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    // Protect against an accidentally empty file.
    if (!fileContent.trim()) {
      return EMPTY_DATABASE;
    }

    return JSON.parse(fileContent) as CardlyDatabase;
  } catch (error) {
    console.error("Could not read Cardly local database:", error);

    // Avoid crashing the app if the JSON file becomes invalid.
    return EMPTY_DATABASE;
  }
}

/**
 * Saves the full updated database to phone storage.
 */
async function saveDatabase(database: CardlyDatabase): Promise<void> {
  await FileSystem.writeAsStringAsync(
    DATABASE_FILE_URI,
    JSON.stringify(database, null, 2),
    {
      encoding: FileSystem.EncodingType.UTF8,
    },
  );
}

/**
 * Creates a new deck in phone storage.
 *
 * This does NOT overwrite existing decks because each deck
 * receives a unique ID and is saved under database.decks[deck.id].
 */
export async function createDeck(
  payload: CreateDeckPayload,
): Promise<StoredDeck> {
  const now = new Date().toISOString();

  const deck: StoredDeck = {
    id: `deck_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    title: payload.title.trim(),
    description: payload.description.trim(),
    cover: payload.cover,
    cards: payload.cards,
    createdAt: now,
    updatedAt: now,
  };

  const database = await getDatabase();

  // Adds this deck while preserving every previously saved deck.
  database.decks[deck.id] = deck;

  await saveDatabase(database);

  console.log("Deck saved in phone storage:", deck);
  console.log("Database file location:", DATABASE_FILE_URI);

  return deck;
}

/**
 * Returns every saved deck.
 */
export async function getDecks(): Promise<StoredDeck[]> {
  const database = await getDatabase();

  return Object.values(database.decks).sort((firstDeck, secondDeck) => {
    return (
      new Date(secondDeck.createdAt).getTime() -
      new Date(firstDeck.createdAt).getTime()
    );
  });
}

/**
 * Returns one deck by ID.
 */
export async function getDeckById(deckId: string): Promise<StoredDeck | null> {
  const database = await getDatabase();

  return database.decks[deckId] ?? null;
}

/**
 * Updates an existing deck without touching other decks.
 * Useful later for editing title, cards, description, and cover.
 */
export async function updateDeck(
  deckId: string,
  changes: Partial<
    Pick<StoredDeck, "title" | "description" | "cover" | "cards">
  >,
): Promise<StoredDeck> {
  const database = await getDatabase();

  const existingDeck = database.decks[deckId];

  if (!existingDeck) {
    throw new Error("Deck not found.");
  }

  const updatedDeck: StoredDeck = {
    ...existingDeck,
    ...changes,
    updatedAt: new Date().toISOString(),
  };

  database.decks[deckId] = updatedDeck;

  await saveDatabase(database);

  return updatedDeck;
}

/**
 * Deletes only one deck from phone storage.
 */
export async function deleteDeck(deckId: string): Promise<void> {
  const database = await getDatabase();

  delete database.decks[deckId];

  await saveDatabase(database);
}

/**
 * Development helper: deletes all saved decks.
 * Do not call this from the app unless you add a serious confirmation dialog.
 */
export async function clearDatabase(): Promise<void> {
  await saveDatabase(EMPTY_DATABASE);
}

/**
 * Useful for debugging.
 * This is the URI inside Expo's app sandbox, not a normal user-accessible
 * Downloads folder path.
 */
export function getDatabaseFileUri(): string {
  return DATABASE_FILE_URI;
}
