import React, { useMemo, useState } from "react";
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

type CourseStatus = "All" | "In Progress" | "Completed";

type Course = {
  id: string;
  title: string;
  cards: string;
  progress: number;
  emoji: string;
  backgroundColor: string;
  progressColor: string;
  status: Exclude<CourseStatus, "All">;
};

const COURSES: Course[] = [
  {
    id: "1",
    title: "Medical Terminology",
    cards: "1,250 cards",
    progress: 75,
    emoji: "🌸",
    backgroundColor: "#FFB4C9",
    progressColor: "#42B883",
    status: "In Progress",
  },
  {
    id: "2",
    title: "Pharmacology",
    cards: "900 cards",
    progress: 42,
    emoji: "🦎",
    backgroundColor: "#62D995",
    progressColor: "#42B883",
    status: "In Progress",
  },
  {
    id: "3",
    title: "Anatomy",
    cards: "1,430 cards",
    progress: 60,
    emoji: "🐻",
    backgroundColor: "#F04444",
    progressColor: "#42B883",
    status: "In Progress",
  },
  {
    id: "4",
    title: "Microbiology",
    cards: "800 cards",
    progress: 20,
    emoji: "👾",
    backgroundColor: "#9653E8",
    progressColor: "#42B883",
    status: "In Progress",
  },
];

const FILTERS: CourseStatus[] = ["All", "In Progress", "Completed"];

export default function Cources() {
  const [selectedFilter, setSelectedFilter] = useState<CourseStatus>("All");
  const [searchText, setSearchText] = useState("");

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesFilter =
        selectedFilter === "All" || course.status === selectedFilter;

      const matchesSearch = course.title
        .toLowerCase()
        .includes(searchText.toLowerCase().trim());

      return matchesFilter && matchesSearch;
    });
  }, [selectedFilter, searchText]);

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

          <TouchableOpacity style={styles.searchButton}>
            <Ionicons
              name="search-outline"
              size={moderateScale(23)}
              color={AppColors.textPrimary}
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
        <View style={styles.coursesContainer}>
          {filteredCourses.map((course) => (
            <TouchableOpacity
              key={course.id}
              activeOpacity={0.85}
              style={styles.courseCard}
            >
              <View
                style={[
                  styles.courseAvatar,
                  { backgroundColor: course.backgroundColor },
                ]}
              >
                <Text style={styles.courseEmoji}>{course.emoji}</Text>
              </View>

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
                  <Text style={styles.courseCards}>{course.cards}</Text>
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

                <View style={styles.progressBackground}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${course.progress}%`,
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
                size={moderateScale(40)}
                color={AppColors.textMuted}
              />
              <Text style={styles.emptyText}>No courses found</Text>
            </View>
          )}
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
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(22),
    paddingBottom: verticalScale(30),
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

  searchButton: {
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
  },

  courseEmoji: {
    fontSize: moderateScale(30),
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
    paddingVertical: verticalScale(70),
  },

  emptyText: {
    marginTop: verticalScale(10),
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
});
