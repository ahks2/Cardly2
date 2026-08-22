import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type SettingsItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  showChevron?: boolean;
  rightElement?: React.ReactNode;
  isDanger?: boolean;
  onPress?: () => void;
};

const SettingsItem = ({
  icon,
  title,
  subtitle,
  showChevron = true,
  rightElement,
  isDanger = false,
  onPress,
}: SettingsItemProps) => {
  return (
    <TouchableOpacity
      style={styles.settingsItem}
      activeOpacity={0.75}
      onPress={onPress}
    >
      <View
        style={[
          styles.settingIconContainer,
          isDanger && styles.settingIconContainerDanger,
        ]}
      >
        <Ionicons
          name={icon}
          size={moderateScale(19)}
          color={isDanger ? AppColors.danger : AppColors.textSecondary}
        />
      </View>

      <View style={styles.settingTextContainer}>
        <Text style={[styles.settingTitle, isDanger && styles.dangerText]}>
          {title}
        </Text>

        {!!subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>

      {rightElement}

      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={moderateScale(19)}
          color={AppColors.textMuted}
        />
      )}
    </TouchableOpacity>
  );
};

export default function Profile() {
  const handleLogOut = () => {
    // Later:
    // await signOut();
    // navigation.replace("Auth");
    console.log("Log out pressed");
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} activeOpacity={0.75}>
            <Ionicons
              name="arrow-back"
              size={moderateScale(23)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>

          {/* Keeps title visually centered */}
          <View style={styles.headerSpacer} />
        </View>

        {/* PROFILE DETAILS */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>🐶</Text>
          </View>

          <Text style={styles.userName}>Alex Johnson</Text>
          <Text style={styles.email}>alex@email.com</Text>

          <TouchableOpacity style={styles.premiumBadge} activeOpacity={0.8}>
            <Ionicons name="diamond" size={moderateScale(13)} color="#FFFFFF" />
            <Text style={styles.premiumBadgeText}>Premium</Text>
          </TouchableOpacity>
        </View>

        {/* SETTINGS CARD */}
        <View style={styles.settingsCard}>
          <SettingsItem
            icon="diamond-outline"
            title="Subscription"
            subtitle="Premium Monthly"
            showChevron={false}
            rightElement={
              <Text style={styles.subscriptionText}>Premium Monthly</Text>
            }
            onPress={() => console.log("Subscription pressed")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="settings-outline"
            title="Study Settings"
            subtitle="20 new / 100 reviews"
            onPress={() => console.log("Study settings pressed")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="cloud-outline"
            title="Data & Sync"
            subtitle="Last sync: 2m ago"
            onPress={() => console.log("Data and sync pressed")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="help-circle-outline"
            title="Help & Support"
            onPress={() => console.log("Help pressed")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="star-outline"
            title="Rate the App"
            showChevron={false}
            rightElement={
              <Ionicons
                name="heart"
                size={moderateScale(18)}
                color={AppColors.accentPink}
              />
            }
            onPress={() => console.log("Rate app pressed")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="log-out-outline"
            title="Log Out"
            showChevron={false}
            isDanger
            onPress={handleLogOut}
          />
        </View>

        <Text style={styles.versionText}>Version 1.0.0</Text>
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
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(32),
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(22),
  },

  backButton: {
    width: scale(36),
    height: scale(36),
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    fontSize: moderateScale(19),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  headerSpacer: {
    width: scale(36),
  },

  // Profile
  profileSection: {
    alignItems: "center",
    marginBottom: verticalScale(24),
  },

  avatarContainer: {
    width: scale(88),
    height: scale(88),
    borderRadius: scale(44),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6DCE9E",
    borderWidth: scale(4),
    borderColor: AppColors.surface,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: verticalScale(4),
    },
    shadowOpacity: 0.08,
    shadowRadius: scale(8),
    elevation: 3,
  },

  avatarEmoji: {
    fontSize: moderateScale(49),
  },

  userName: {
    marginTop: verticalScale(12),
    fontSize: moderateScale(19),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  email: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },

  premiumBadge: {
    marginTop: verticalScale(10),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(5),
    paddingHorizontal: scale(13),
    paddingVertical: verticalScale(6),
    borderRadius: scale(20),
    backgroundColor: AppColors.primary,
  },

  premiumBadgeText: {
    color: "#FFFFFF",
    fontSize: moderateScale(11),
    fontWeight: "800",
  },

  // Settings card
  settingsCard: {
    overflow: "hidden",
    borderRadius: scale(18),
    backgroundColor: AppColors.surface,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: verticalScale(5),
    },
    shadowOpacity: 0.05,
    shadowRadius: scale(12),
    elevation: 3,
  },

  settingsItem: {
    minHeight: verticalScale(62),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(10),
  },

  settingIconContainer: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    justifyContent: "center",
    alignItems: "center",
    marginRight: scale(10),
    backgroundColor: AppColors.surfaceSoft,
  },

  settingIconContainerDanger: {
    backgroundColor: "#FFF0F0",
  },

  settingTextContainer: {
    flex: 1,
  },

  settingTitle: {
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },

  settingSubtitle: {
    marginTop: verticalScale(3),
    fontSize: moderateScale(10),
    fontWeight: "500",
    color: AppColors.textSecondary,
  },

  subscriptionText: {
    marginRight: scale(8),
    fontSize: moderateScale(10),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },

  dangerText: {
    color: AppColors.danger,
  },

  divider: {
    height: 1,
    marginLeft: scale(58),
    backgroundColor: AppColors.borderSoft,
  },

  versionText: {
    alignSelf: "center",
    marginTop: verticalScale(20),
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: AppColors.textMuted,
  },
});
