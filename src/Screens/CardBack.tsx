import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type Rating = "Again" | "Hard" | "Good" | "Easy";

type StudyScreenProps = {
  courseTitle?: string;
  currentCardNumber?: number;
  totalCards?: number;
  question?: string;
  answer?: string;
  onBack?: () => void;
  onOptions?: () => void;
  onNextCard?: () => void;
  onRate?: (rating: Rating) => void;
};

const RATINGS: {
  label: Rating;
  number: string;
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    label: "Again",
    number: "1",
    color: "#F04444",
    icon: "sad-outline",
  },
  {
    label: "Hard",
    number: "2",
    color: "#F3B52D",
    icon: "happy-outline",
  },
  {
    label: "Good",
    number: "3",
    color: "#3FAFE8",
    icon: "happy-outline",
  },
  {
    label: "Easy",
    number: "4",
    color: "#65C957",
    icon: "happy-outline",
  },
];

export default function StudyScreen({
  courseTitle = "Medical Terminology",
  currentCardNumber = 12,
  totalCards = 20,
  question = "What is the medical term for high blood pressure?",
  answer = "Hypertension",
  onBack,
  onOptions,
  onNextCard,
  onRate,
}: StudyScreenProps) {
  const [isRevealed, setIsRevealed] = useState(true);
  const [note, setNote] = useState("");

  const progress = currentCardNumber / totalCards;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={moderateScale(22)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.courseTitle}>{courseTitle}</Text>
            <Text style={styles.cardCounter}>
              New Card {currentCardNumber}/{totalCards}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.headerButton}
            onPress={onOptions}
            activeOpacity={0.7}
          >
            <Ionicons
              name="ellipsis-vertical"
              size={moderateScale(20)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Decorative plant */}
        <View style={styles.plantContainer}>
          <Text style={styles.flower}>🌸</Text>
          <Text style={styles.heart}>♥</Text>
          <Text style={styles.plant}>🪴</Text>
        </View>

        {/* Progress */}
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>

        {/* Flashcard */}
        <TouchableOpacity
          activeOpacity={0.95}
          onPress={() => setIsRevealed((previous) => !previous)}
          style={[
            styles.flashcard,
            isRevealed ? styles.answerCard : styles.questionCard,
          ]}
        >
          <View style={styles.tape} />

          <Text style={styles.flashcardText}>
            {isRevealed ? answer : question}
          </Text>

          {/* Cat mascot */}
          <View style={styles.catContainer}>
            <Text style={styles.cat}>🐱</Text>
          </View>

          {/* Note row */}
          <TouchableOpacity
            style={styles.noteRow}
            activeOpacity={0.8}
            onPress={() => {}}
          >
            <Ionicons
              name="pencil-outline"
              size={moderateScale(17)}
              color="#256B55"
            />

            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Add a note..."
              placeholderTextColor="#397C67"
              style={styles.noteInput}
              onPressIn={(event) => event.stopPropagation()}
            />

            <Ionicons
              name="chevron-forward"
              size={moderateScale(18)}
              color="#256B55"
            />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Rating title */}
        <Text style={styles.ratingTitle}>How did you do?</Text>

        {/* Rating buttons */}
        <View style={styles.ratingsRow}>
          {RATINGS.map((rating) => (
            <TouchableOpacity
              key={rating.label}
              style={styles.ratingItem}
              activeOpacity={0.8}
              onPress={() => onRate?.(rating.label)}
            >
              <View
                style={[styles.ratingButton, { backgroundColor: rating.color }]}
              >
                <Ionicons
                  name={rating.icon}
                  size={moderateScale(25)}
                  color="#FFFFFF"
                />
              </View>

              <Text style={styles.ratingLabel}>{rating.label}</Text>
              <Text style={styles.ratingNumber}>{rating.number}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next card */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={onNextCard}
          activeOpacity={0.8}
        >
          <Text style={styles.nextButtonText}>Next Card</Text>

          <Ionicons
            name="arrow-forward"
            size={moderateScale(19)}
            color={AppColors.textPrimary}
          />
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
    paddingHorizontal: scale(25),
    paddingTop: verticalScale(22),
    paddingBottom: verticalScale(28),
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerButton: {
    width: scale(32),
    height: scale(32),
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    alignItems: "center",
  },

  courseTitle: {
    fontSize: moderateScale(14),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  cardCounter: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(10),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },

  plantContainer: {
    height: verticalScale(53),
    alignItems: "flex-end",
    justifyContent: "flex-end",
    paddingRight: scale(7),
    marginTop: verticalScale(-7),
  },

  flower: {
    position: "absolute",
    top: verticalScale(7),
    right: scale(43),
    fontSize: moderateScale(15),
  },

  heart: {
    position: "absolute",
    top: verticalScale(8),
    right: scale(10),
    fontSize: moderateScale(16),
    color: "#EF6684",
  },

  plant: {
    fontSize: moderateScale(43),
  },

  progressTrack: {
    height: verticalScale(4),
    width: "52%",
    alignSelf: "center",
    marginTop: verticalScale(-7),
    marginBottom: verticalScale(17),
    overflow: "hidden",
    borderRadius: scale(5),
    backgroundColor: "#E2E5D9",
  },

  progressFill: {
    height: "100%",
    borderRadius: scale(5),
    backgroundColor: "#A8DDB8",
  },

  flashcard: {
    minHeight: verticalScale(340),
    overflow: "hidden",
    borderRadius: scale(22),
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: verticalScale(62),
    paddingHorizontal: scale(18),
    paddingBottom: 0,
  },

  answerCard: {
    backgroundColor: "#85D4A2",
  },

  questionCard: {
    backgroundColor: "#A5DDAF",
  },

  tape: {
    position: "absolute",
    top: verticalScale(28),
    width: scale(62),
    height: verticalScale(28),
    transform: [{ rotate: "-7deg" }],
    backgroundColor: "rgba(245, 255, 232, 0.72)",
  },

  flashcardText: {
    paddingHorizontal: scale(12),
    fontSize: moderateScale(25),
    fontWeight: "800",
    textAlign: "center",
    color: "#075C4B",
  },

  catContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(20),
    marginBottom: verticalScale(5),
  },

  cat: {
    fontSize: moderateScale(91),
  },

  noteRow: {
    width: "100%",
    minHeight: verticalScale(49),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(16),
    backgroundColor: "rgba(93, 200, 157, 0.55)",
  },

  noteInput: {
    flex: 1,
    marginHorizontal: scale(8),
    paddingVertical: 0,
    fontSize: moderateScale(11),
    fontWeight: "700",
    color: "#256B55",
  },

  ratingTitle: {
    marginTop: verticalScale(25),
    marginBottom: verticalScale(16),
    alignSelf: "center",
    fontSize: moderateScale(12),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  ratingsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scale(4),
  },

  ratingItem: {
    alignItems: "center",
  },

  ratingButton: {
    width: scale(49),
    height: scale(49),
    borderRadius: scale(14),
    alignItems: "center",
    justifyContent: "center",
  },

  ratingLabel: {
    marginTop: verticalScale(7),
    fontSize: moderateScale(10),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  ratingNumber: {
    marginTop: verticalScale(2),
    fontSize: moderateScale(10),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },

  nextButton: {
    height: verticalScale(48),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(9),
    marginTop: verticalScale(23),
    borderWidth: 1,
    borderColor: "#E7E2D9",
    borderRadius: scale(25),
    backgroundColor: "transparent",
  },

  nextButtonText: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
});
