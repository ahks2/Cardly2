import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";
import { useNavigation } from "@react-navigation/native";

type CategoryItem = {
  id: string;
  name: string;
  totalCards: number;
  dueCards: number;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
};

type ChosenCourseProps = {
  courseTitle?: string;
  totalCards?: number;
  progressPercent?: number;
  categories?: CategoryItem[];
  onBack?: () => void;
  onSelectCategory?: (category: CategoryItem) => void;
  onResetProgress?: () => void;
};

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: "1",
    name: "Cardiovascular System",
    totalCards: 250,
    dueCards: 34,
    icon: "heart",
    iconBg: "#FF6B6B",
  },
  {
    id: "2",
    name: "Respiratory System",
    totalCards: 180,
    dueCards: 23,
    icon: "git-network-outline",
    iconBg: "#4D96FF",
  },
  {
    id: "3",
    name: "Nervous System",
    totalCards: 200,
    dueCards: 17,
    icon: "flash-outline",
    iconBg: "#9653E8",
  },
  {
    id: "4",
    name: "Digestive System",
    totalCards: 220,
    dueCards: 12,
    icon: "nutrition-outline",
    iconBg: "#8338EC",
  },
];

export default function ChosenCourse({
  courseTitle = "Medical Terminology",
  totalCards = 1250,
  progressPercent = 75,
  categories = DEFAULT_CATEGORIES,
  onBack,
  onSelectCategory,
  onResetProgress,
}: ChosenCourseProps) {
  const handleReset = () => {
    Alert.alert(
      "Reset Progress",
      "Are you sure you want to reset all progress for this course? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => onResetProgress?.(),
        },
      ],
    );
  };
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* 1. HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.7}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back"
              size={moderateScale(22)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle} numberOfLines={1}>
            {courseTitle}
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* 2. OVERVIEW BANNER CARD */}
        <View style={styles.overviewCard}>
          {/* Confetti / Sparkle Accents */}
          <Text style={styles.confettiLeft}>🟪</Text>
          <Text style={styles.confettiRight}>✦</Text>

          {/* Brain Mascot Reading Book */}
          <View style={styles.mascotContainer}>
            <Text style={styles.brainEmoji}>🧠</Text>
            <Text style={styles.bookEmoji}>📖</Text>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            {/* Total Cards Stat */}
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {totalCards.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Total Cards</Text>
            </View>

            {/* Progress Stat */}
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{progressPercent}%</Text>
              <Text style={styles.statLabel}>Progress</Text>
            </View>
          </View>

          {/* Purple Progress Bar */}
          <View style={styles.progressBarBackground}>
            <View
              style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
            />
          </View>
        </View>

        {/* 3. CATEGORIES SECTION */}
        <Text style={styles.sectionHeading}>Categories</Text>

        <View style={styles.categoriesCard}>
          {categories.map((category, index) => (
            <React.Fragment key={category.id}>
              <TouchableOpacity
                style={styles.categoryRow}
                activeOpacity={0.75}
                onPress={() => onSelectCategory?.(category)}
              >
                {/* Colored Category Icon */}
                <View
                  style={[
                    styles.categoryIconBox,
                    { backgroundColor: category.iconBg },
                  ]}
                >
                  <Ionicons
                    name={category.icon}
                    size={moderateScale(18)}
                    color="#FFFFFF"
                  />
                </View>

                {/* Details */}
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName} numberOfLines={1}>
                    {category.name}
                  </Text>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaText}>
                      {category.totalCards} cards
                    </Text>
                    <Text style={styles.metaDot}>•</Text>
                    <Text style={styles.metaDueText}>
                      {category.dueCards} due
                    </Text>
                  </View>
                </View>

                {/* Right Arrow */}
                <Ionicons
                  name="chevron-forward"
                  size={moderateScale(18)}
                  color={AppColors.textMuted}
                />
              </TouchableOpacity>

              {index < categories.length - 1 && (
                <View style={styles.categoryDivider} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* 4. RESET COURSE PROGRESS BUTTON */}
        <TouchableOpacity
          style={styles.resetButton}
          activeOpacity={0.85}
          onPress={() => {
            navigation.navigate("ResetProgress");
            // handleReset
          }}
        >
          <Text style={styles.resetFireEmoji}>🔥</Text>
          <Text style={styles.resetButtonText}>Reset Course Progress</Text>
        </TouchableOpacity>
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
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(30),
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(18),
  },

  backButton: {
    width: scale(36),
    height: scale(36),
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    fontSize: moderateScale(17),
    fontWeight: "800",
    color: AppColors.textPrimary,
    textAlign: "center",
  },

  headerSpacer: {
    width: scale(36),
  },

  // Overview Banner Card
  overviewCard: {
    backgroundColor: "#FDF4DB", // Light warm yellow/cream tint
    borderRadius: scale(22),
    paddingVertical: verticalScale(18),
    paddingHorizontal: scale(20),
    alignItems: "center",
    position: "relative",
    marginBottom: verticalScale(22),

    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.04,
    shadowRadius: scale(8),
    elevation: 2,
  },

  confettiLeft: {
    position: "absolute",
    top: verticalScale(16),
    left: scale(26),
    fontSize: moderateScale(12),
    opacity: 0.6,
  },

  confettiRight: {
    position: "absolute",
    top: verticalScale(14),
    right: scale(26),
    fontSize: moderateScale(16),
    color: "#E05638",
  },

  mascotContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(10),
  },

  brainEmoji: {
    fontSize: moderateScale(54),
  },

  bookEmoji: {
    fontSize: moderateScale(28),
    marginTop: verticalScale(-14),
  },

  statsRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(10),
    marginBottom: verticalScale(14),
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    fontSize: moderateScale(20),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  statLabel: {
    marginTop: verticalScale(2),
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },

  progressBarBackground: {
    width: "100%",
    height: verticalScale(6),
    backgroundColor: "#E8E2D2",
    borderRadius: scale(10),
    overflow: "hidden",
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: "#5B44E0", // Deep Purple progress
    borderRadius: scale(10),
  },

  // Categories Section
  sectionHeading: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(12),
  },

  categoriesCard: {
    backgroundColor: AppColors.surface,
    borderRadius: scale(18),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(26),

    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(3) },
    shadowOpacity: 0.04,
    shadowRadius: scale(8),
    elevation: 2,
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(13),
  },

  categoryIconBox: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(12),
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },

  categoryInfo: {
    flex: 1,
  },

  categoryName: {
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(3),
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  metaText: {
    fontSize: moderateScale(11),
    fontWeight: "500",
    color: AppColors.textSecondary,
  },

  metaDot: {
    marginHorizontal: scale(5),
    fontSize: moderateScale(10),
    color: AppColors.textSecondary,
  },

  metaDueText: {
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: "#E28B3B", // Warm orange due color
  },

  categoryDivider: {
    height: 1,
    backgroundColor: AppColors.borderSoft,
    marginLeft: scale(50),
  },

  // Reset Progress Button
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F7C948", // Warm Yellow/Orange button
    borderRadius: scale(22),
    height: verticalScale(50),
    gap: scale(8),

    shadowColor: "#F7C948",
    shadowOffset: { width: 0, height: verticalScale(3) },
    shadowOpacity: 0.25,
    shadowRadius: scale(6),
    elevation: 3,
  },

  resetFireEmoji: {
    fontSize: moderateScale(17),
  },

  resetButtonText: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: "#603A00", // Dark amber text on yellow
  },
});
