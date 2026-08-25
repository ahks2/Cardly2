import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import {
  scale,
  verticalScale,
  moderateScale,
  s,
  vs,
} from "react-native-size-matters";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import ChosenCourse from "./ChosenCourse";
import { useNavigation } from "@react-navigation/native";
// --- MOCK DATA ---
const COURSES = [
  {
    id: "1",
    title: "Medical Terminology",
    cards: "1,250",
    progress: 75,
    icon: "🧠",
    bgColor: "#FFD1E3",
    barColor: "#6C48FA",
  },
  {
    id: "2",
    title: "Pharmacology",
    cards: "900",
    progress: 42,
    icon: "💊",
    bgColor: "#C5F1D4",
    barColor: "#4A80F0",
  },
  {
    id: "3",
    title: "Anatomy",
    cards: "1,430",
    progress: 60,
    icon: "❤️",
    bgColor: "#FFD4D4",
    barColor: "#6C48FA",
  },
];

export default function Home() {
  const navigation = useNavigation();
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Alex! 👋</Text>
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
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>

          <View style={styles.fireContainer}>
            <Text style={styles.fireIcon}>🔥</Text>
          </View>

          <View style={styles.statItem}>
            <View style={styles.progressValueRow}>
              <Text style={styles.statValue}>85%</Text>
              <Text style={styles.starIcon}>⭐</Text>
            </View>
            <Text style={styles.statLabel}>Daily Progress</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: "85%", backgroundColor: "#FFB800" },
            ]}
          />
        </View>
      </View>

      {/* TODAY'S PLAN */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Plan</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.planRow}>
        <View style={[styles.card, styles.planCard]}>
          <Text style={styles.planCardIcon}>📘</Text>
          <Text style={styles.planCardLabel}>New Cards</Text>
          <Text style={styles.planCardValue}>20</Text>
        </View>
        <View style={[styles.card, styles.planCard]}>
          <Text style={styles.planCardIcon}>🦉</Text>
          <Text style={styles.planCardLabel}>Reviews</Text>
          <Text style={styles.planCardValue}>45</Text>
        </View>
      </View>

      {/* CTA BUTTON */}
      <TouchableOpacity style={styles.ctaButton}>
        <Text style={styles.ctaButtonText}>Start Studying 🚀</Text>
      </TouchableOpacity>

      {/* COURSES */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Courses</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.coursesContainer}>
        {COURSES.map((course) => (
          <TouchableOpacity key={course.id} style={styles.courseItem}>
            <View
              style={[
                styles.courseIconWrap,
                { backgroundColor: course.bgColor },
              ]}
            >
              <Text style={styles.courseEmoji}>{course.icon}</Text>
            </View>

            <View style={styles.courseDetails}>
              <View style={styles.courseTitleRow}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseProgressText}>
                  {course.progress}%
                </Text>
              </View>

              <Text style={styles.courseSubtitle}>{course.cards} cards</Text>

              <View style={[styles.progressBarBg, styles.courseBarBg]}>
                <View
                  style={[
                    styles.progressBarFill,
                    {
                      width: `${course.progress}%`,
                      backgroundColor: course.barColor,
                    },
                  ]}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F3", // Warm off-white background
  },
  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(40), // Pad for Bottom Tabs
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
    elevation: 2, // For Android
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
    flex: 0.48, // slightly less than half to allow gap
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
    // position: "absolute",
    // bottom: verticalScale(12),
    // right: scale(12),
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
    elevation: 2, // For Android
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
});
