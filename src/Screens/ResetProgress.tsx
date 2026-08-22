import React, { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type ResetProgressScreenProps = {
  courseTitle?: string;
  onBack?: () => void;
  onConfirmReset?: () => Promise<void> | void;
  onCancel?: () => void;
};

export default function ResetProgressScreen({
  courseTitle = "Medical Terminology",
  onBack,
  onConfirmReset,
  onCancel,
}: ResetProgressScreenProps) {
  const [isResetting, setIsResetting] = useState(false);

  const handleResetPress = async () => {
    if (!onConfirmReset) return;
    try {
      setIsResetting(true);
      await onConfirmReset();
    } finally {
      setIsResetting(false);
    }
  };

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

          <Text style={styles.headerTitle}>Reset Progress</Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* 2. NINJA HEADBAND MASCOT & CONFETTI DECORATIONS */}
        <View style={styles.mascotSection}>
          {/* Confetti Elements */}
          <Text style={styles.heartConfetti}>♥</Text>
          <Text style={styles.yellowStar}>✦</Text>
          <Text style={styles.blueOrb}>●</Text>
          <Text style={styles.yellowSquare}>◼</Text>

          {/* Blue Character */}
          <View style={styles.mascotContainer}>
            {/* Headband Ties */}
            <View style={styles.headbandTiesContainer}>
              <View style={styles.headbandTieUpper} />
              <View style={styles.headbandTieLower} />
            </View>

            {/* Main Head / Body */}
            <View style={styles.mascotBody}>
              {/* Red Ninja Headband */}
              <View style={styles.headband} />

              {/* Eyes */}
              <View style={styles.eyesRow}>
                <View style={styles.eye}>
                  <View style={styles.eyePupil} />
                </View>
                <View style={styles.eye}>
                  <View style={styles.eyePupil} />
                </View>
              </View>

              {/* Cute Blush Cheeks */}
              <View style={styles.blushLeft} />
              <View style={styles.blushRight} />

              {/* Snout / Nose & Mouth */}
              <View style={styles.snout}>
                <View style={styles.mouth} />
              </View>
            </View>

            {/* Resting Paws / Base */}
            <View style={styles.pawsContainer}>
              <View style={styles.paw} />
              <View style={styles.pawCenter} />
              <View style={styles.paw} />
            </View>
          </View>
        </View>

        {/* 3. HEADLINE & WARNING EXPLANATION */}
        <View style={styles.textContainer}>
          <Text style={styles.titleText}>
            Reset progress in{"\n"}
            <Text style={styles.titleCourseText}>{courseTitle}?</Text>
          </Text>

          <Text style={styles.bodyDescription}>
            This will reset your progress in this course. Your cards will
            remain, but your spaced-repetition history will be reset.
          </Text>
        </View>

        {/* 4. ACTIONS */}
        <View style={styles.actionsContainer}>
          {/* Reset Progress Button */}
          <TouchableOpacity
            style={[styles.resetButton, isResetting && styles.buttonDisabled]}
            activeOpacity={0.85}
            onPress={handleResetPress}
            disabled={isResetting}
          >
            {isResetting ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.resetButtonText}>Reset Progress</Text>
            )}
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            activeOpacity={0.7}
            onPress={onCancel ?? onBack}
            disabled={isResetting}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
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
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(28),
    flexGrow: 1,
    justifyContent: "space-between",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },

  backButton: {
    width: scale(36),
    height: scale(36),
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
    textAlign: "center",
  },

  headerSpacer: {
    width: scale(36),
  },

  // Mascot & floating shapes
  mascotSection: {
    height: verticalScale(180),
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginTop: verticalScale(6),
  },

  heartConfetti: {
    position: "absolute",
    top: verticalScale(20),
    left: scale(22),
    fontSize: moderateScale(18),
    color: "#EE6259",
    transform: [{ rotate: "-15deg" }],
  },

  yellowStar: {
    position: "absolute",
    top: verticalScale(85),
    left: scale(18),
    fontSize: moderateScale(16),
    color: "#F6C844",
  },

  blueOrb: {
    position: "absolute",
    top: verticalScale(10),
    right: scale(28),
    fontSize: moderateScale(22),
    color: "#7ACCF9",
  },

  yellowSquare: {
    position: "absolute",
    top: verticalScale(80),
    right: scale(22),
    fontSize: moderateScale(14),
    color: "#F6C844",
    transform: [{ rotate: "24deg" }],
  },

  mascotContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  mascotBody: {
    width: scale(118),
    height: scale(118),
    borderRadius: scale(59),
    backgroundColor: "#54C1F0",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 2,
  },

  headband: {
    position: "absolute",
    top: verticalScale(18),
    width: "100%",
    height: verticalScale(15),
    backgroundColor: "#E85C50",
  },

  headbandTiesContainer: {
    position: "absolute",
    right: scale(-18),
    top: verticalScale(20),
    zIndex: 1,
  },

  headbandTieUpper: {
    width: scale(24),
    height: verticalScale(12),
    backgroundColor: "#E85C50",
    borderRadius: scale(6),
    transform: [{ rotate: "35deg" }],
  },

  headbandTieLower: {
    width: scale(22),
    height: verticalScale(11),
    backgroundColor: "#D64D41",
    borderRadius: scale(6),
    marginTop: verticalScale(-4),
    marginLeft: scale(2),
    transform: [{ rotate: "-15deg" }],
  },

  eyesRow: {
    flexDirection: "row",
    gap: scale(26),
    marginTop: verticalScale(14),
    zIndex: 3,
  },

  eye: {
    width: scale(14),
    height: scale(14),
    borderRadius: scale(7),
    backgroundColor: "#1D2332",
    alignItems: "flex-end",
    justifyContent: "flex-start",
    padding: scale(2),
  },

  eyePupil: {
    width: scale(4),
    height: scale(4),
    borderRadius: scale(2),
    backgroundColor: "#FFFFFF",
  },

  blushLeft: {
    position: "absolute",
    left: scale(14),
    top: verticalScale(64),
    width: scale(14),
    height: verticalScale(8),
    borderRadius: scale(6),
    backgroundColor: "#F78A84",
    opacity: 0.85,
  },

  blushRight: {
    position: "absolute",
    right: scale(14),
    top: verticalScale(64),
    width: scale(14),
    height: verticalScale(8),
    borderRadius: scale(6),
    backgroundColor: "#F78A84",
    opacity: 0.85,
  },

  snout: {
    width: scale(20),
    height: verticalScale(14),
    borderRadius: scale(10),
    backgroundColor: "#E1F4FC",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(2),
    zIndex: 3,
  },

  mouth: {
    width: scale(9),
    height: verticalScale(6),
    borderBottomLeftRadius: scale(6),
    borderBottomRightRadius: scale(6),
    backgroundColor: "#1D2332",
  },

  pawsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(-12),
    zIndex: 3,
    gap: scale(6),
  },

  paw: {
    width: scale(32),
    height: verticalScale(16),
    borderRadius: scale(10),
    backgroundColor: "#41ADE0",
  },

  pawCenter: {
    width: scale(28),
    height: verticalScale(12),
    borderRadius: scale(8),
    backgroundColor: "#3AA1D3",
  },

  // Titles & Description
  textContainer: {
    alignItems: "center",
    marginVertical: verticalScale(16),
    paddingHorizontal: scale(10),
  },

  titleText: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: AppColors.textPrimary,
    textAlign: "center",
    lineHeight: moderateScale(25),
  },

  titleCourseText: {
    fontWeight: "900",
    color: AppColors.textPrimary,
  },

  bodyDescription: {
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
    fontWeight: "500",
    color: AppColors.textSecondary,
    textAlign: "center",
    marginTop: verticalScale(12),
    paddingHorizontal: scale(12),
  },

  // Action Buttons
  actionsContainer: {
    width: "100%",
    gap: verticalScale(6),
    marginTop: verticalScale(10),
  },

  resetButton: {
    height: verticalScale(48),
    backgroundColor: "#5B44E0", // Deep Purple Theme Button
    borderRadius: scale(24),
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#5B44E0",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.28,
    shadowRadius: scale(8),
    elevation: 4,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  resetButtonText: {
    fontSize: moderateScale(14),
    fontWeight: "800",
    color: "#FFFFFF",
  },

  cancelButton: {
    paddingVertical: verticalScale(12),
    alignItems: "center",
    justifyContent: "center",
  },

  cancelButtonText: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: "#5B44E0",
  },
});
