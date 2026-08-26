import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { useAuth } from "../Context/AuthContext";
import {
  CardReviewRating,
  getDeckById,
  recordCardStudy,
  StoredCard,
  StoredDeck,
} from "../Data/Database";
import { AppColors } from "../Constant/Colors";
import CardFront from "./CardFront";
import CardBack from "./CardBack";

type StudyRouteParams = {
  deckId: string;
};

type RatingLabel = "Again" | "Hard" | "Good" | "Easy";

const RATING_MAP: Record<RatingLabel, CardReviewRating> = {
  Again: 1,
  Hard: 2,
  Good: 3,
  Easy: 4,
};

export default function StudySessionController() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { deckId } = (route.params || {}) as StudyRouteParams;
  const { user } = useAuth();

  const [deck, setDeck] = useState<StoredDeck | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadDeck = async () => {
      if (!deckId) {
        setLoading(false);
        return;
      }

      try {
        const data = await getDeckById(deckId);
        if (isMounted) {
          setDeck(data || null);
        }
      } catch (error) {
        console.error("Failed to load deck for study:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadDeck();

    return () => {
      isMounted = false;
    };
  }, [deckId]);

  const cardsList: StoredCard[] = useMemo(() => {
    if (!deck?.cards) return [];
    return Object.values(deck.cards);
  }, [deck?.cards]);

  const currentCard = cardsList[currentIndex];
  const totalCards = cardsList.length;

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < totalCards) {
      setCurrentIndex((prev) => prev + 1);
      setIsRevealed(false);
    } else {
      setIsCompleted(true);
    }
  }, [currentIndex, totalCards]);

  const handleRate = async (rating: RatingLabel) => {
    if (user?.id && deck && currentCard) {
      try {
        const numericRating = RATING_MAP[rating] || 3;
        await recordCardStudy(user.id, deck.id, currentCard.id, numericRating);
      } catch (error) {
        console.error("Failed to record card review:", error);
      }
    }
    handleNext();
  };

  // Loading State
  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  // Error / Empty Deck State
  if (!deck || cardsList.length === 0) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={moderateScale(48)}
          color={AppColors.textMuted}
        />
        <Text style={styles.emptyTitle}>No Cards to Study</Text>
        <Text style={styles.emptySubtitle}>
          This deck does not contain any cards yet.
        </Text>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.actionButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Session Completed State
  if (isCompleted) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.completeEmoji}>🎉</Text>
        <Text style={styles.completeTitle}>Deck Completed!</Text>
        <Text style={styles.completeSubtitle}>
          You have reviewed all {totalCards} cards in this session.
        </Text>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.actionButtonText}>Back to Courses</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Render Card Back (Answer + Ratings)
  if (isRevealed) {
    return (
      <CardBack
        courseTitle={deck.title}
        currentCardNumber={currentIndex + 1}
        totalCards={totalCards}
        answer={currentCard.back}
        onBack={() => setIsRevealed(false)}
        onRate={handleRate}
        onNextCard={handleNext}
      />
    );
  }

  // Render Card Front (Question)
  return (
    <CardFront
      courseTitle={deck.title}
      currentCardNumber={currentIndex + 1}
      totalCards={totalCards}
      question={currentCard.front}
      onBack={() => navigation.goBack()}
      onQuickAction={() => setIsRevealed(true)}
      onSettings={() => {}}
    />
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    backgroundColor: AppColors.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scale(24),
  },
  emptyTitle: {
    marginTop: verticalScale(14),
    fontSize: moderateScale(17),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  emptySubtitle: {
    marginTop: verticalScale(6),
    fontSize: moderateScale(13),
    color: AppColors.textSecondary,
    textAlign: "center",
    marginBottom: verticalScale(20),
  },
  completeEmoji: {
    fontSize: moderateScale(60),
    marginBottom: verticalScale(10),
  },
  completeTitle: {
    fontSize: moderateScale(22),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  completeSubtitle: {
    marginTop: verticalScale(6),
    fontSize: moderateScale(14),
    color: AppColors.textSecondary,
    textAlign: "center",
    marginBottom: verticalScale(24),
  },
  actionButton: {
    backgroundColor: AppColors.primary,
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: scale(14),
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(14),
    fontWeight: "700",
  },
});
