// src/Services/DeckService.ts

export type RemoteDeckCover = {
  type: "emoji" | "image" | "color";
  value: string;
};

export type RemoteDeckDraft = {
  title: string;
  description: string;
  cover: RemoteDeckCover;
};

export type RemoteFlashcard = {
  front: string;
  back: string;
};

type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  data?: T;
};

const API_BASE_URL = "https://cardly.webwaki.ir/api";

const API_DECK_CREATE_URL = `${API_BASE_URL}/decks/create.php`;
const API_CARD_CREATE_URL = `${API_BASE_URL}/flashcards/create.php`;

const REQUEST_TIMEOUT_MS = 15000;

async function requestJson<T>(
  url: string,
  token: string,
  body: Record<string, unknown>,
  operation: string,
): Promise<ApiResponse<T>> {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    console.log(`[${operation}] request`, {
      url,
      body,
      hasToken: Boolean(token?.trim()),
      tokenLength: token?.trim().length ?? 0,
      tokenStart: token?.trim().slice(0, 8) ?? null,
    });

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.trim()}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const rawText = await response.text();

    console.log(`[${operation}] response`, {
      status: response.status,
      statusText: response.statusText,
      rawText,
    });

    let data: ApiResponse<T>;

    try {
      data = JSON.parse(rawText);
    } catch {
      throw new Error(
        `${operation} returned invalid JSON (HTTP ${response.status}).`,
      );
    }

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || `${operation} failed (HTTP ${response.status}).`,
      );
    }

    return data;
  } catch (error: unknown) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(
        `${operation} timed out after ${REQUEST_TIMEOUT_MS / 1000} seconds.`,
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        `${operation} could not reach the server. Check server/PHP error logs and SSL configuration.`,
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function createRemoteDeckWithCards(
  token: string,
  draft: RemoteDeckDraft,
  cards: RemoteFlashcard[],
) {
  if (!token?.trim()) {
    throw new Error("Your login token is missing. Please log in again.");
  }

  const deckResponse = await requestJson<{
    id?: number | string;
    deck_id?: number | string;
    deck?: {
      id?: number | string;
      deck_id?: number | string;
    };
  }>(
    API_DECK_CREATE_URL,
    token,
    {
      title: draft.title.trim(),
      description: draft.description.trim(),
      cover_type: draft.cover.type,
      cover_value: draft.cover.value,
    },
    "Deck creation",
  );

  const serverDeckId =
    deckResponse.data?.id ??
    deckResponse.data?.deck_id ??
    deckResponse.data?.deck?.id ??
    deckResponse.data?.deck?.deck_id;

  if (!serverDeckId) {
    console.log("Unexpected deck response:", deckResponse);
    throw new Error(
      "The deck was created, but the API response did not include its ID.",
    );
  }

  for (let index = 0; index < cards.length; index += 1) {
    const card = cards[index];

    await requestJson(
      API_CARD_CREATE_URL,
      token,
      {
        deck_id: Number(serverDeckId),
        front_text: card.front.trim(),
        back_text: card.back.trim(),
      },
      `Flashcard ${index + 1} of ${cards.length}`,
    );
  }

  return {
    serverDeckId,
    count: cards.length,
  };
}

// Wrapper to support both naming signatures
export async function syncDeckAndCardsToRemote(
  draft: RemoteDeckDraft,
  cards: RemoteFlashcard[],
  token: string,
) {
  return createRemoteDeckWithCards(token, draft, cards);
}
