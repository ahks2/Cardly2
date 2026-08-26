import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { useAuth } from "../Context/AuthContext";

import { AppColors } from "../Constant/Colors";
import { getDecks, StoredDeck } from "../Data/Database";

type CourseStatus = "All" | "In Progress" | "Completed";

const FILTERS: CourseStatus[] = ["All", "In Progress", "Completed"];

const BADGE_COLORS = [
  "#FFB4C9",
  "#62D995",
  "#FDCB6E",
  "#9653E8",
  "#74B9FF",
  "#FAB1A0",
];

const getBadgeColor = (id: string): string => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % BADGE_COLORS.length;
  return BADGE_COLORS[index];
};

export default function Courses() {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [decks, setDecks] = useState<StoredDeck[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<CourseStatus>("All");
  const [searchText, setSearchText] = useState("");

  // Reload decks whenever screen gains focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const fetchSavedDecks = async () => {
        if (isActive) {
          setLoading(true);
        }

        try {
          // Do not load all local decks when no user is authenticated.
          if (!user?.id) {
            if (isActive) {
              setDecks([]);
            }
            return;
          }

          const savedDecks = await getDecks(user.id);

          if (isActive) {
            setDecks(savedDecks);
          }
        } catch (error) {
          console.error("Error loading decks from storage:", error);

          if (isActive) {
            setDecks([]);
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      fetchSavedDecks();

      return () => {
        isActive = false;
      };
    }, [user?.id]),
  );

  const formattedCourses = useMemo(() => {
    return decks.map((deck) => {
      const cards = Object.values(deck.cards || {});
      const cardCount = cards.length;

      const studiedCardCount = cards.filter(
        (card) => (card.reps ?? 0) > 0,
      ).length;

      const progress =
        cardCount > 0 ? Math.round((studiedCardCount / cardCount) * 100) : 0;

      const status: "In Progress" | "Completed" =
        cardCount > 0 && progress === 100 ? "Completed" : "In Progress";

      return {
        id: deck.id,
        title: deck.title,
        cardsCount: cardCount,
        cardsLabel: `${cardCount} card${cardCount === 1 ? "" : "s"}`,
        progress,
        cover: deck.cover,
        backgroundColor:
          deck.cover?.type === "color"
            ? deck.cover.value
            : getBadgeColor(deck.id),
        progressColor: "#42B883",
        status,
      };
    });
  }, [decks]);

  const filteredCourses = useMemo(() => {
    return formattedCourses.filter((course) => {
      const matchesFilter =
        selectedFilter === "All" || course.status === selectedFilter;

      const matchesSearch = course.title
        .toLowerCase()
        .includes(searchText.toLowerCase().trim());

      return matchesFilter && matchesSearch;
    });
  }, [formattedCourses, selectedFilter, searchText]);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons
              name="menu-outline"
              size={moderateScale(25)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Courses</Text>

          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("CreateDeck")}
          >
            <Ionicons
              name="add"
              size={moderateScale(24)}
              color={AppColors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* SEARCH INPUT */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={moderateScale(18)}
            color={AppColors.textSecondary}
          />

          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search courses"
            placeholderTextColor={AppColors.textSecondary}
            style={styles.searchInput}
          />
        </View>

        {/* FILTER TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
        >
          {FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                activeOpacity={0.8}
                style={[
                  styles.filterButton,
                  isSelected && styles.filterButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    isSelected && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* COURSE LIST */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={AppColors.primary} />
          </View>
        ) : (
          <View style={styles.coursesContainer}>
            {filteredCourses.map((course) => (
              <TouchableOpacity
                key={course.id}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate("ChosenCourse", { deckId: course.id })
                }
                style={styles.courseCard}
              >
                {/* Deck Cover / Avatar */}
                <View
                  style={[
                    styles.courseAvatar,
                    { backgroundColor: course.backgroundColor },
                  ]}
                >
                  {course.cover?.type === "image" ? (
                    <Image
                      source={{ uri: course.cover.value }}
                      style={styles.courseImage}
                    />
                  ) : (
                    <Text style={styles.courseEmoji}>
                      {course.cover?.value || "📚"}
                    </Text>
                  )}
                </View>

                {/* Deck Info */}
                <View style={styles.courseContent}>
                  <View style={styles.titleRow}>
                    <Text style={styles.courseTitle} numberOfLines={1}>
                      {course.title}
                    </Text>

                    <Ionicons
                      name="chevron-forward"
                      size={moderateScale(17)}
                      color={AppColors.textMuted}
                    />
                  </View>

                  <View style={styles.courseInfoRow}>
                    <Text style={styles.courseCards}>{course.cardsLabel}</Text>
                    <Text style={styles.dot}>•</Text>
                    <Text
                      style={[
                        styles.courseProgressText,
                        { color: course.progressColor },
                      ]}
                    >
                      {course.progress}%
                    </Text>
                  </View>

                  {/* Progress Bar */}
                  <View style={styles.progressBackground}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${Math.max(course.progress, 0)}%`,
                          backgroundColor: course.progressColor,
                        },
                      ]}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}

            {filteredCourses.length === 0 && (
              <View style={styles.emptyContainer}>
                <Ionicons
                  name="book-outline"
                  size={moderateScale(46)}
                  color={AppColors.textMuted}
                />
                <Text style={styles.emptyTitle}>No Decks Found</Text>
                <Text style={styles.emptySubText}>
                  {searchText
                    ? "Try searching for a different keyword."
                    : "Create your first flashcard deck to get started!"}
                </Text>

                {!searchText && (
                  <TouchableOpacity
                    style={styles.createDeckButton}
                    onPress={() => navigation.navigate("CreateDeck")}
                    activeOpacity={0.85}
                  >
                    <Ionicons
                      name="add-circle"
                      size={moderateScale(18)}
                      color="#FFFFFF"
                    />
                    <Text style={styles.createDeckButtonText}>Create Deck</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },

  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(22),
    paddingBottom: verticalScale(40),
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(18),
  },

  menuButton: {
    width: scale(34),
    height: scale(34),
    justifyContent: "center",
    alignItems: "flex-start",
  },

  addButton: {
    width: scale(34),
    height: scale(34),
    justifyContent: "center",
    alignItems: "flex-end",
  },

  headerTitle: {
    flex: 1,
    marginLeft: scale(4),
    fontSize: moderateScale(20),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  searchContainer: {
    height: verticalScale(44),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(14),
    borderRadius: scale(13),
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.borderSoft,
  },

  searchInput: {
    flex: 1,
    marginLeft: scale(8),
    fontSize: moderateScale(13),
    color: AppColors.textPrimary,
  },

  filtersContainer: {
    gap: scale(10),
    paddingBottom: verticalScale(20),
  },

  filterButton: {
    minWidth: scale(75),
    height: verticalScale(38),
    paddingHorizontal: scale(14),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(12),
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.borderSoft,
  },

  filterButtonActive: {
    backgroundColor: AppColors.primaryLight,
    borderColor: AppColors.primaryLight,
  },

  filterText: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },

  filterTextActive: {
    color: AppColors.primary,
  },

  loadingContainer: {
    paddingVertical: verticalScale(60),
    alignItems: "center",
    justifyContent: "center",
  },

  coursesContainer: {
    gap: verticalScale(14),
  },

  courseCard: {
    minHeight: verticalScale(88),
    flexDirection: "row",
    alignItems: "center",
    padding: scale(12),
    borderRadius: scale(17),
    backgroundColor: AppColors.surface,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: verticalScale(4),
    },
    shadowOpacity: 0.04,
    shadowRadius: scale(9),
    elevation: 2,
  },

  courseAvatar: {
    width: scale(57),
    height: scale(57),
    borderRadius: scale(29),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(13),
    overflow: "hidden",
  },

  courseEmoji: {
    fontSize: moderateScale(28),
  },

  courseImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  courseContent: {
    flex: 1,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  courseTitle: {
    flex: 1,
    marginRight: scale(8),
    fontSize: moderateScale(14),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  courseInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(5),
    marginBottom: verticalScale(8),
  },

  courseCards: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    color: AppColors.textSecondary,
  },

  dot: {
    marginHorizontal: scale(5),
    fontSize: moderateScale(12),
    color: AppColors.textSecondary,
  },

  courseProgressText: {
    fontSize: moderateScale(12),
    fontWeight: "800",
  },

  progressBackground: {
    width: "100%",
    height: verticalScale(5),
    overflow: "hidden",
    borderRadius: scale(5),
    backgroundColor: AppColors.borderSoft,
  },

  progressFill: {
    height: "100%",
    borderRadius: scale(5),
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(50),
    paddingHorizontal: scale(20),
  },

  emptyTitle: {
    marginTop: verticalScale(12),
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  emptySubText: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(13),
    fontWeight: "500",
    color: AppColors.textSecondary,
    textAlign: "center",
  },

  createDeckButton: {
    marginTop: verticalScale(16),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    backgroundColor: AppColors.primary,
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(10),
    borderRadius: scale(12),
  },

  createDeckButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(13),
    fontWeight: "700",
  },
});
