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

type OfflineScreenProps = {
  onBack?: () => void;
  onRetry?: () => Promise<void> | void;
};

export default function OfflineScreen({ onBack, onRetry }: OfflineScreenProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetryPress = async () => {
    if (!onRetry) return;
    try {
      setIsRetrying(true);
      await onRetry();
    } finally {
      setIsRetrying(false);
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

          <Text style={styles.headerTitle}>Offline</Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* 2. SLEEPING CAT & CLOUD ILLUSTRATION */}
        <View style={styles.mascotSection}>
          {/* Cloud Base */}
          <View style={styles.cloudLeft} />
          <View style={styles.cloudRight} />
          <View style={styles.cloudCenter} />

          {/* Sleeping 'Zzz' & Stars Floating */}
          <Text style={styles.sparkleTop}>✦</Text>
          <Text style={styles.sparkleRight}>✦</Text>
          <View style={styles.zzzContainer}>
            <Text style={styles.zzzBig}>Z</Text>
            <Text style={styles.zzzMed}>z</Text>
            <Text style={styles.zzzSmall}>z</Text>
          </View>

          {/* Sleeping Cat Mascot */}
          <View style={styles.catWrapper}>
            {/* Pillow Cushion */}
            <View style={styles.pillow}>
              <View style={styles.pillowFold} />
            </View>

            {/* Cat Body & Head */}
            <View style={styles.catHead}>
              {/* Ears */}
              <View style={styles.earLeft} />
              <View style={styles.earRight} />

              {/* Sleeping Eyes */}
              <View style={styles.eyesRow}>
                <Text style={styles.sleepingEye}>⌣</Text>
                <Text style={styles.sleepingEye}>⌣</Text>
              </View>

              {/* Blush */}
              <View style={styles.blushLeft} />
              <View style={styles.blushRight} />

              {/* Nose & Mouth Area */}
              <View style={styles.muzzle}>
                <View style={styles.catNose} />
                <Text style={styles.catMouth}>3</Text>
              </View>

              {/* Paws */}
              <View style={styles.pawsRow}>
                <View style={styles.paw} />
                <View style={styles.paw} />
              </View>
            </View>
          </View>
        </View>

        {/* 3. HEADLINE & MESSAGE */}
        <Text style={styles.mainTitle}>You're Offline</Text>
        <Text style={styles.subTitle}>No internet connection.</Text>

        <Text style={styles.description}>
          Don't worry! Your progress is saved locally and will sync
          automatically when you're back online.
        </Text>

        {/* 4. RETRY ACTION BUTTON */}
        <TouchableOpacity
          style={[styles.retryButton, isRetrying && styles.retryButtonDisabled]}
          activeOpacity={0.85}
          onPress={handleRetryPress}
          disabled={isRetrying}
        >
          {isRetrying ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.retryButtonText}>Retry</Text>
          )}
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
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(30),
    flexGrow: 1,
    justifyContent: "space-between",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(20),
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

  // Mascot & Sleep Scene
  mascotSection: {
    height: verticalScale(190),
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginTop: verticalScale(10),
  },

  cloudCenter: {
    position: "absolute",
    bottom: verticalScale(12),
    width: scale(190),
    height: verticalScale(60),
    borderRadius: scale(30),
    backgroundColor: "#DCF1FC",
  },

  cloudLeft: {
    position: "absolute",
    bottom: verticalScale(20),
    left: scale(20),
    width: scale(80),
    height: verticalScale(50),
    borderRadius: scale(25),
    backgroundColor: "#E4F5FD",
  },

  cloudRight: {
    position: "absolute",
    bottom: verticalScale(22),
    right: scale(20),
    width: scale(75),
    height: verticalScale(48),
    borderRadius: scale(24),
    backgroundColor: "#E4F5FD",
  },

  sparkleTop: {
    position: "absolute",
    top: verticalScale(2),
    left: scale(115),
    fontSize: moderateScale(14),
    color: "#F6C744",
  },

  sparkleRight: {
    position: "absolute",
    top: verticalScale(36),
    right: scale(45),
    fontSize: moderateScale(12),
    color: "#F6C744",
  },

  zzzContainer: {
    position: "absolute",
    top: verticalScale(4),
    right: scale(65),
    alignItems: "center",
  },

  zzzBig: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: "#4FA8D8",
    transform: [{ rotate: "12deg" }],
  },

  zzzMed: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: "#4FA8D8",
    marginTop: verticalScale(-4),
    marginLeft: scale(10),
    transform: [{ rotate: "15deg" }],
  },

  zzzSmall: {
    fontSize: moderateScale(9),
    fontWeight: "800",
    color: "#4FA8D8",
    marginTop: verticalScale(-3),
    marginLeft: scale(18),
    transform: [{ rotate: "15deg" }],
  },

  catWrapper: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  pillow: {
    position: "absolute",
    bottom: verticalScale(-10),
    width: scale(120),
    height: verticalScale(34),
    borderRadius: scale(17),
    backgroundColor: "#FCE79E",
    borderWidth: scale(1.5),
    borderColor: "#EACD75",
    zIndex: 1,
  },

  pillowFold: {
    width: "80%",
    height: verticalScale(8),
    backgroundColor: "#F6DA83",
    borderRadius: scale(6),
    alignSelf: "center",
    marginTop: verticalScale(12),
    opacity: 0.5,
  },

  catHead: {
    width: scale(96),
    height: verticalScale(84),
    borderRadius: scale(38),
    backgroundColor: "#8A63D2", // Purple cat color
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 2,
  },

  earLeft: {
    position: "absolute",
    top: verticalScale(-10),
    left: scale(6),
    width: scale(26),
    height: verticalScale(26),
    borderRadius: scale(6),
    backgroundColor: "#8A63D2",
    transform: [{ rotate: "-28deg" }],
  },

  earRight: {
    position: "absolute",
    top: verticalScale(-10),
    right: scale(6),
    width: scale(26),
    height: verticalScale(26),
    borderRadius: scale(6),
    backgroundColor: "#8A63D2",
    transform: [{ rotate: "28deg" }],
  },

  eyesRow: {
    flexDirection: "row",
    gap: scale(24),
    marginTop: verticalScale(10),
  },

  sleepingEye: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: "#2C1B4D",
  },

  blushLeft: {
    position: "absolute",
    left: scale(14),
    top: verticalScale(44),
    width: scale(12),
    height: verticalScale(7),
    borderRadius: scale(6),
    backgroundColor: "#F48FB1",
    opacity: 0.8,
  },

  blushRight: {
    position: "absolute",
    right: scale(14),
    top: verticalScale(44),
    width: scale(12),
    height: verticalScale(7),
    borderRadius: scale(6),
    backgroundColor: "#F48FB1",
    opacity: 0.8,
  },

  muzzle: {
    alignItems: "center",
    marginTop: verticalScale(2),
    backgroundColor: "#FFFFFF",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(2),
    borderRadius: scale(12),
  },

  catNose: {
    width: scale(5),
    height: verticalScale(4),
    borderRadius: scale(2),
    backgroundColor: "#2C1B4D",
    marginBottom: verticalScale(1),
  },

  catMouth: {
    fontSize: moderateScale(11),
    fontWeight: "800",
    color: "#2C1B4D",
    transform: [{ rotate: "90deg" }],
  },

  pawsRow: {
    flexDirection: "row",
    gap: scale(8),
    marginTop: verticalScale(4),
  },

  paw: {
    width: scale(18),
    height: verticalScale(9),
    borderRadius: scale(6),
    backgroundColor: "#7B52C4",
  },

  // Text Content
  mainTitle: {
    fontSize: moderateScale(19),
    fontWeight: "800",
    color: AppColors.textPrimary,
    textAlign: "center",
    marginTop: verticalScale(22),
  },

  subTitle: {
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
    textAlign: "center",
    marginTop: verticalScale(4),
  },

  description: {
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
    fontWeight: "500",
    color: AppColors.textSecondary,
    textAlign: "center",
    marginTop: verticalScale(14),
    paddingHorizontal: scale(10),
  },

  // Retry Button
  retryButton: {
    height: verticalScale(48),
    backgroundColor: "#5B44E0", // Vibrant Purple
    borderRadius: scale(24),
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(36),
    marginBottom: verticalScale(12),

    shadowColor: "#5B44E0",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.3,
    shadowRadius: scale(8),
    elevation: 4,
  },

  retryButtonDisabled: {
    opacity: 0.7,
  },

  retryButtonText: {
    fontSize: moderateScale(14),
    fontWeight: "800",
    color: "#FFFFFF",
  },
});
