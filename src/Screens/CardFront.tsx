import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type StudyScreenProps = {
  courseTitle?: string;
  currentCardNumber?: number;
  totalCards?: number;
  question?: string;
  answer?: string;
  onBack?: () => void;
  onOptions?: () => void;
  onQuickAction?: () => void;
  onSettings?: () => void;
};

export default function StudyScreen({
  courseTitle = "Medical Terminology",
  currentCardNumber = 12,
  totalCards = 20,
  question = "What is the medical term for high blood pressure?",
  answer = "Hypertension",
  onBack,
  onOptions,
  onQuickAction,
  onSettings,
}: StudyScreenProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  const progressPercent = (currentCardNumber / totalCards) * 100;

  const toggleReveal = () => {
    setIsRevealed((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      {/* 1. TOP HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          onPress={onBack}
        >
          <Ionicons
            name="arrow-back"
            size={moderateScale(22)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {courseTitle}
          </Text>
          <Text style={styles.headerSubtitle}>
            New Card {currentCardNumber}/{totalCards}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          activeOpacity={0.7}
          onPress={onOptions}
        >
          <Ionicons
            name="ellipsis-vertical"
            size={moderateScale(20)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* 2. PROGRESS BAR & MASCOT TOP ACCENT */}
      <View style={styles.progressSection}>
        <View style={styles.progressBarBackground}>
          <View
            style={[styles.progressBarFill, { width: `${progressPercent}%` }]}
          />
        </View>
      </View>

      {/* 3. MAIN PURPLE CARD CONTAINER */}
      <View style={styles.cardWrapper}>
        {/* Plant Mascot (positioned on top right corner of card) */}
        <View style={styles.plantMascotBadge}>
          <Text style={styles.plantEmoji}>🪴</Text>
        </View>

        <TouchableOpacity
          style={styles.cardContainer}
          activeOpacity={0.95}
          onPress={toggleReveal}
        >
          {/* Inner Note / Paper */}
          <View style={styles.noteSheet}>
            {/* Washi Tape Header */}
            <View style={styles.washiTape} />

            <View style={styles.noteContent}>
              <Text style={styles.cardPromptText}>
                {isRevealed ? answer : question}
              </Text>
            </View>
          </View>

          {/* Yellow Chick Mascot (bottom right of note) */}
          <View style={styles.chickMascotContainer}>
            <Text style={styles.chickEmoji}>🐥</Text>
          </View>

          {/* Reveal / Flip Action Bar at Bottom of Card */}
          <View style={styles.revealFooter}>
            <View style={styles.eyeIconWrapper}>
              <Ionicons
                name={isRevealed ? "eye-off-outline" : "eye-outline"}
                size={moderateScale(24)}
                color="#FFFFFF"
              />
            </View>
            <Text style={styles.revealText}>
              {isRevealed ? "Tap to view question" : "Tap to reveal answer"}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* 4. BOTTOM ACTION BUTTONS */}
      <View style={styles.bottomControls}>
        <TouchableOpacity
          style={styles.circleActionButton}
          activeOpacity={0.8}
          onPress={onQuickAction}
        >
          <Ionicons name="flash" size={moderateScale(20)} color="#FFB300" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.circleActionButton}
          activeOpacity={0.8}
          onPress={onSettings}
        >
          <Ionicons
            name="settings-sharp"
            size={moderateScale(20)}
            color={AppColors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(20),
    justifyContent: "space-between",
  },

  // Header styles
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconButton: {
    width: scale(38),
    height: scale(38),
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitleContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: scale(8),
  },

  headerTitle: {
    fontSize: moderateScale(15),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  headerSubtitle: {
    marginTop: verticalScale(3),
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },

  // Progress bar
  progressSection: {
    marginVertical: verticalScale(12),
    alignItems: "center",
  },

  progressBarBackground: {
    width: "70%",
    height: verticalScale(5),
    backgroundColor: "#E6E2D8",
    borderRadius: scale(10),
    overflow: "hidden",
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: "#52C498", // Green progress fill
    borderRadius: scale(10),
  },

  // Main Card
  cardWrapper: {
    flex: 1,
    position: "relative",
    marginVertical: verticalScale(6),
  },

  plantMascotBadge: {
    position: "absolute",
    top: -verticalScale(18),
    right: scale(18),
    zIndex: 10,
  },

  plantEmoji: {
    fontSize: moderateScale(34),
  },

  cardContainer: {
    flex: 1,
    backgroundColor: "#8B6BFF", // Vibrant Purple card background
    borderRadius: scale(26),
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(26),
    paddingBottom: verticalScale(18),
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(8) },
    shadowOpacity: 0.12,
    shadowRadius: scale(12),
    elevation: 6,
  },

  // Inner Sticky Note
  noteSheet: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: scale(16),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(36),
    paddingHorizontal: scale(20),
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    minHeight: verticalScale(280),

    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(3) },
    shadowOpacity: 0.08,
    shadowRadius: scale(6),
    elevation: 3,
  },

  washiTape: {
    position: "absolute",
    top: -verticalScale(9),
    width: scale(65),
    height: verticalScale(18),
    backgroundColor: "#E4DCD3", // Translucent tape beige
    borderRadius: scale(3),
    opacity: 0.85,
  },

  noteContent: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },

  cardPromptText: {
    fontSize: moderateScale(19),
    fontWeight: "800",
    color: AppColors.textPrimary,
    textAlign: "center",
    lineHeight: moderateScale(27),
  },

  // Yellow mascot placed over bottom edge of sticky note
  chickMascotContainer: {
    position: "absolute",
    right: scale(22),
    bottom: verticalScale(74),
    zIndex: 5,
  },

  chickEmoji: {
    fontSize: moderateScale(46),
  },

  // Reveal Eye footer inside purple card
  revealFooter: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(8),
  },

  eyeIconWrapper: {
    width: scale(42),
    height: scale(42),
    borderRadius: scale(21),
    backgroundColor: "rgba(255, 255, 255, 0.22)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(6),
  },

  revealText: {
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.9)",
  },

  // Bottom Floating Buttons
  bottomControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: verticalScale(10),
    paddingHorizontal: scale(6),
  },

  circleActionButton: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: AppColors.surface,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.06,
    shadowRadius: scale(6),
    elevation: 2,
  },
});
