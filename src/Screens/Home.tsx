import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
  s,
  vs,
} from "react-native-size-matters";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { useAuth } from "../Context/AuthContext";
import {
  getDecks,
  getStudyStats,
  StoredDeck,
  UserStudyStats,
} from "../Data/Database";

// Color palettes for dynamically rendered course deck icons & bars
const THEME_PALETTES = [
  { bgColor: "#FFD1E3", barColor: "#6C48FA" },
  { bgColor: "#C5F1D4", barColor: "#4A80F0" },
  { bgColor: "#FFD4D4", barColor: "#6C48FA" },
  { bgColor: "#FFF3D1", barColor: "#FFB800" },
  { bgColor: "#E2D9FC", barColor: "#6C48FA" },
];

export default function Home() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  const [decks, setDecks] = useState<StoredDeck[]>([]);
  const [stats, setStats] = useState<UserStudyStats>({
    streakCount: 0,
    lastStudiedDate: "",
    todayCardsStudied: 0,
    dailyGoal: 20,
  });
  const [loading, setLoading] = useState(true);

  // Reload user decks and study stats whenever Home tab comes into focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadHomeData = async () => {
        if (!user?.id) {
          if (isActive) {
            setDecks([]);
            setLoading(false);
          }
          return;
        }

        try {
          if (isActive) setLoading(true);

          const [userDecks, userStats] = await Promise.all([
            getDecks(user.id),
            getStudyStats(user.id),
          ]);

          if (isActive) {
            setDecks(userDecks);
            setStats(userStats);
          }
        } catch (error) {
          console.error("Error loading home dashboard data:", error);
        } finally {
          if (isActive) setLoading(false);
        }
      };

      loadHomeData();

      return () => {
        isActive = false;
      };
    }, [user?.id]),
  );

  // Compute Greeting Time
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good morning";
    if (hours < 18) return "Good afternoon";
    return "Good evening";
  };

  const displayName = user?.name ? user.name.split(" ")[0] : "Student";

  // Calculate stats & counts
  const totalCardsInDecks = decks.reduce(
    (acc, deck) => acc + Object.keys(deck.cards || {}).length,
    0,
  );

  // Daily progress %
  const dailyGoal = stats.dailyGoal || 20;
  const progressPercent = Math.min(
    100,
    Math.round(((stats.todayCardsStudied || 0) / dailyGoal) * 100),
  );

  // Handle "Start Studying"
  const handleStartStudying = (selectedDeck?: StoredDeck) => {
    const deckId = selectedDeck?.id ?? decks[0]?.id;

    if (!deckId) {
      navigation.navigate("FlashCardDescription");
      return;
    }

    navigation.navigate("StudySessionController", { deckId });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.greeting}>
          {getGreeting()}, {displayName}! 👋
        </Text>
        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => navigation.navigate("FlashCardDescription")}
        >
          <MaterialIcons
            name="add-circle"
            size={moderateScale(30)}
            color="#6C48FA"
          />
        </TouchableOpacity>
      </View>

      {/* STATS CARD */}
      <View style={[styles.card, styles.statsCard]}>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.streakCount || 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>

          <View style={styles.fireContainer}>
            <Text style={styles.fireIcon}>🔥</Text>
          </View>

          <View style={styles.statItem}>
            <View style={styles.progressValueRow}>
              <Text style={styles.statValue}>{progressPercent}%</Text>
              <Text style={styles.starIcon}>⭐</Text>
            </View>
            <Text style={styles.statLabel}>
              {stats.todayCardsStudied || 0}/{dailyGoal} Cards
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${progressPercent}%`, backgroundColor: "#FFB800" },
            ]}
          />
        </View>
      </View>

      {/* TODAY'S PLAN */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Plan</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Courses")}>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.planRow}>
        <View style={[styles.card, styles.planCard]}>
          <Text style={styles.planCardIcon}>📘</Text>
          <Text style={styles.planCardLabel}>Total Cards</Text>
          <Text style={styles.planCardValue}>{totalCardsInDecks}</Text>
        </View>
        <View style={[styles.card, styles.planCard]}>
          <Text style={styles.planCardIcon}>🦉</Text>
          <Text style={styles.planCardLabel}>Studied Today</Text>
          <Text style={styles.planCardValue}>
            {stats.todayCardsStudied || 0}
          </Text>
        </View>
      </View>

      {/* CTA BUTTON */}
      <TouchableOpacity
        style={styles.ctaButton}
        activeOpacity={0.85}
        onPress={() => handleStartStudying()}
      >
        <Text style={styles.ctaButtonText}>Start Studying 🚀</Text>
      </TouchableOpacity>

      {/* COURSES */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Courses</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Courses")}>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.coursesContainer}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color="#6C48FA"
            style={{ marginVertical: verticalScale(20) }}
          />
        ) : decks.length === 0 ? (
          <TouchableOpacity
            style={styles.emptyStateCard}
            onPress={() => navigation.navigate("FlashCardDescription")}
          >
            <Text style={styles.emptyStateEmoji}>✨</Text>
            <Text style={styles.emptyStateTitle}>No courses yet</Text>
            <Text style={styles.emptyStateSubtitle}>
              Tap the (+) icon or here to create your first flashcard deck!
            </Text>
          </TouchableOpacity>
        ) : (
          decks.map((course, idx) => {
            const cardCount = Object.keys(course.cards || {}).length;
            const theme = THEME_PALETTES[idx % THEME_PALETTES.length];
            const courseProgress =
              cardCount > 0
                ? Math.min(100, Math.round((cardCount / 20) * 100))
                : 0;

            const iconValue =
              course.cover?.type === "emoji" ? course.cover.value : "📚";

            return (
              <TouchableOpacity
                key={course.id}
                style={styles.courseItem}
                activeOpacity={0.8}
                onPress={() => handleStartStudying(course)}
              >
                <View
                  style={[
                    styles.courseIconWrap,
                    { backgroundColor: theme.bgColor },
                  ]}
                >
                  <Text style={styles.courseEmoji}>{iconValue}</Text>
                </View>

                <View style={styles.courseDetails}>
                  <View style={styles.courseTitleRow}>
                    <Text style={styles.courseTitle} numberOfLines={1}>
                      {course.title}
                    </Text>
                    <Text style={styles.courseProgressText}>
                      {courseProgress}%
                    </Text>
                  </View>

                  <Text style={styles.courseSubtitle}>
                    {cardCount} {cardCount === 1 ? "card" : "cards"}
                  </Text>

                  <View style={[styles.progressBarBg, styles.courseBarBg]}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${courseProgress}%`,
                          backgroundColor: theme.barColor,
                        },
                      ]}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F3",
  },
  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(40),
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(20),
  },
  greeting: {
    fontSize: moderateScale(20),
    fontWeight: "800",
    color: "#1C1C3A",
  },
  bellButton: {
    padding: scale(4),
  },

  // Base Card Styles
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: scale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.04,
    shadowRadius: scale(10),
    elevation: 2,
  },

  // Stats Card
  statsCard: {
    padding: moderateScale(20),
    marginBottom: verticalScale(24),
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  statItem: {
    alignItems: "flex-start",
  },
  statValue: {
    fontSize: moderateScale(26),
    fontWeight: "800",
    color: "#1C1C3A",
  },
  statLabel: {
    fontSize: moderateScale(12),
    color: "#8E8E9F",
    marginTop: verticalScale(2),
    fontWeight: "600",
  },
  progressValueRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  starIcon: {
    fontSize: moderateScale(14),
    marginLeft: scale(4),
  },
  fireContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  fireIcon: {
    fontSize: moderateScale(40),
  },

  // Progress Bars
  progressBarBg: {
    height: verticalScale(6),
    backgroundColor: "#F0F0F5",
    borderRadius: scale(4),
    width: "100%",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: scale(4),
  },

  // Section Headers
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(12),
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1C1C3A",
  },
  seeAllText: {
    fontSize: moderateScale(12),
    color: "#8E8E9F",
    fontWeight: "600",
  },

  // Today's Plan Cards
  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(24),
  },
  planCard: {
    flex: 0.48,
    padding: moderateScale(16),
    minHeight: verticalScale(100),
    position: "relative",
    alignItems: "center",
  },
  planCardLabel: {
    fontSize: moderateScale(12),
    marginTop: vs(10),
    color: "#1C1C3A",
    fontWeight: "600",
  },
  planCardValue: {
    fontSize: moderateScale(26),
    fontWeight: "800",
    color: "#1C1C3A",
    marginTop: verticalScale(4),
  },
  planCardIcon: {
    fontSize: moderateScale(36),
  },

  // CTA Button
  ctaButton: {
    backgroundColor: "#6C48FA",
    paddingVertical: verticalScale(16),
    borderRadius: scale(14),
    alignItems: "center",
    marginBottom: verticalScale(30),
  },
  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(16),
    fontWeight: "bold",
  },

  // Courses List
  coursesContainer: {
    marginBottom: verticalScale(20),
  },
  courseItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
    padding: s(12),
    backgroundColor: "#FFFFFF",
    borderRadius: scale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(5) },
    shadowOpacity: 0.04,
    shadowRadius: scale(10),
    elevation: 2,
  },
  courseIconWrap: {
    width: scale(52),
    height: scale(52),
    borderRadius: scale(26),
    justifyContent: "center",
    alignItems: "center",
    marginRight: scale(16),
  },
  courseEmoji: {
    fontSize: moderateScale(24),
  },
  courseDetails: {
    flex: 1,
    justifyContent: "center",
  },
  courseTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(2),
  },
  courseTitle: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#1C1C3A",
  },
  courseProgressText: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: "#1C1C3A",
  },
  courseSubtitle: {
    fontSize: moderateScale(12),
    color: "#8E8E9F",
    fontWeight: "500",
    marginBottom: verticalScale(8),
  },
  courseBarBg: {
    height: verticalScale(4),
  },

  // Empty state fallback
  emptyStateCard: {
    padding: moderateScale(20),
    backgroundColor: "#FFFFFF",
    borderRadius: scale(16),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EFEFEF",
    borderStyle: "dashed",
  },
  emptyStateEmoji: {
    fontSize: moderateScale(32),
    marginBottom: verticalScale(6),
  },
  emptyStateTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#1C1C3A",
  },
  emptyStateSubtitle: {
    fontSize: moderateScale(12),
    color: "#8E8E9F",
    textAlign: "center",
    marginTop: verticalScale(4),
  },
});
