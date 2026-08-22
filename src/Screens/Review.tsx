// src/screens/Review.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  scale,
  verticalScale,
  moderateScale,
  s,
  vs,
} from "react-native-size-matters";
import { AppColors } from "../Constant/Colors";

export default function Review() {
  const [activeTab, setActiveTab] = useState<"review" | "new">("review");

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons
              name="arrow-back"
              size={moderateScale(22)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Review</Text>

          <View style={styles.headerRightSpacer} />
        </View>

        {/* TOP TABS */}
        <View style={styles.tabsRow}>
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab("review")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "review" && styles.tabTextActive,
              ]}
            >
              To Review
            </Text>
            {activeTab === "review" && <View style={styles.tabUnderline} />}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab("new")}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "new" && styles.tabTextActive,
              ]}
            >
              New (20)
            </Text>
            {activeTab === "new" && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        </View>

        {/* MAIN CARD */}
        <View style={styles.mainCard}>
          <View style={styles.ringWrap}>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <Text style={styles.dueCount}>45</Text>
                <Text style={styles.dueLabel}>Cards Due</Text>
              </View>

              {/* Ring accents */}
              <View style={[styles.ringSegment, styles.ringPurple]} />
              <View style={[styles.ringSegment, styles.ringBlue]} />
              <View style={[styles.ringSegment, styles.ringYellow]} />
              <View style={[styles.ringSegment, styles.ringOrange]} />
            </View>
          </View>

          <Text style={styles.estimatedLabel}>Estimated time</Text>
          <Text style={styles.estimatedValue}>15 min</Text>

          {/* Dinosaur placeholder */}
          <View style={styles.dinoWrap}>
            <Text style={styles.dinoEmoji}>🦖</Text>
          </View>

          <TouchableOpacity style={styles.startButton} activeOpacity={0.9}>
            <Text style={styles.startButtonText}>Start Review</Text>
          </TouchableOpacity>
        </View>

        {/* UPCOMING */}
        <Text style={styles.sectionTitle}>Upcoming</Text>

        <View style={styles.upcomingRow}>
          <View style={styles.upcomingCard}>
            <Text style={styles.upcomingLabel}>Tomorrow</Text>
            <Text style={styles.upcomingValue}>23 cards</Text>
          </View>

          <View style={styles.upcomingCard}>
            <Text style={styles.upcomingLabel}>Next 7 days</Text>
            <Text style={styles.upcomingValue}>67 cards</Text>
          </View>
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
  scroll: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(90),
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(14),
  },
  backButton: {
    width: scale(34),
    height: scale(34),
    justifyContent: "center",
    alignItems: "center",
    borderRadius: scale(17),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  headerRightSpacer: {
    width: scale(34),
    height: scale(34),
  },

  // Tabs
  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(18),
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderSoft,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    paddingBottom: verticalScale(12),
  },
  tabText: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },
  tabTextActive: {
    color: AppColors.primary,
  },
  tabUnderline: {
    position: "absolute",
    bottom: -1,
    height: 3,
    width: "70%",
    borderRadius: 999,
    backgroundColor: AppColors.primary,
  },

  // Main Card
  mainCard: {
    backgroundColor: AppColors.surface,
    borderRadius: scale(24),
    paddingVertical: verticalScale(24),
    paddingHorizontal: scale(20),
    alignItems: "center",
    shadowColor: AppColors.cardShadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: verticalScale(22),
  },

  // Ring
  ringWrap: {
    marginBottom: verticalScale(12),
  },
  ringOuter: {
    width: scale(170),
    height: scale(170),
    borderRadius: scale(85),
    borderWidth: 10,
    borderColor: AppColors.borderSoft,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  ringInner: {
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    backgroundColor: AppColors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  dueCount: {
    fontSize: moderateScale(34),
    fontWeight: "900",
    color: AppColors.textPrimary,
    lineHeight: moderateScale(38),
  },
  dueLabel: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: AppColors.textSecondary,
    marginTop: verticalScale(2),
  },

  // Decorative ring segments
  ringSegment: {
    position: "absolute",
    width: scale(170),
    height: scale(170),
    borderRadius: scale(85),
    borderWidth: 10,
    borderColor: "transparent",
  },
  ringPurple: {
    borderTopColor: AppColors.primary,
    transform: [{ rotate: "-20deg" }],
  },
  ringBlue: {
    borderRightColor: AppColors.reviewRingBlue,
    transform: [{ rotate: "35deg" }],
  },
  ringYellow: {
    borderBottomColor: AppColors.reviewRingYellow,
    transform: [{ rotate: "110deg" }],
  },
  ringOrange: {
    borderLeftColor: AppColors.reviewRingOrange,
    transform: [{ rotate: "185deg" }],
  },

  estimatedLabel: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: AppColors.textSecondary,
    marginTop: verticalScale(6),
  },
  estimatedValue: {
    fontSize: moderateScale(22),
    fontWeight: "900",
    color: AppColors.textPrimary,
    marginTop: verticalScale(4),
    marginBottom: verticalScale(10),
  },

  // Dino
  dinoWrap: {
    width: scale(110),
    height: scale(110),
    borderRadius: scale(55),
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(18),
    backgroundColor: "rgba(108,72,250,0.06)",
  },
  dinoEmoji: {
    fontSize: moderateScale(60),
  },

  // Button
  startButton: {
    width: "100%",
    backgroundColor: AppColors.primary,
    borderRadius: scale(16),
    paddingVertical: verticalScale(16),
    alignItems: "center",
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 4,
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(16),
    fontWeight: "800",
  },

  // Upcoming
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(12),
  },
  upcomingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: scale(12),
  },
  upcomingCard: {
    flex: 1,
    backgroundColor: AppColors.surface,
    borderRadius: scale(18),
    paddingVertical: verticalScale(18),
    paddingHorizontal: scale(14),
    shadowColor: AppColors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  upcomingLabel: {
    fontSize: moderateScale(12),
    color: AppColors.textSecondary,
  },
  upcomingValue: {
    fontSize: moderateScale(16),
    color: AppColors.textPrimary,
    fontWeight: "800",
  },
});
