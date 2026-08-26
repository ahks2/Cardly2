import React, { useState } from "react";
import {
  ActivityIndicator,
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
import { useAuth } from "../Context/AuthContext";

import LoginScreen from "./LoginScreen";
import SignupScreen from "./SignupScreen";
import Subscription from "./Subscription";
import StudySetting from "./StudySetting";
import Syncing from "./Syncing";

export default function Profile() {
  const { user, signOut, isLoading } = useAuth();
  const [activeSection, setActiveSection] = useState("");
  const [authView, setAuthView] = useState<"login" | "signup">("login");

  // 1. Show loading state while checking SecureStore session
  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </View>
    );
  }

  // 2. If NOT authenticated, show Login or Signup flow
  if (!user) {
    if (authView === "signup") {
      return (
        <SignupScreen
          onNavigateToLogin={() => setAuthView("login")}
          onSuccess={() => setAuthView("login")}
        />
      );
    }
    return (
      <LoginScreen
        onNavigateToSignup={() => setAuthView("signup")}
        onSuccess={() => setAuthView("login")}
      />
    );
  }

  // 3. If authenticated and user navigated into a sub-screen
  if (activeSection === "Subscription") {
    return <Subscription onBack={() => setActiveSection("")} />;
  }
  if (activeSection === "StudySetting") {
    return <StudySetting onBack={() => setActiveSection("")} />;
  }
  if (activeSection === "Syncing") {
    return <Syncing onBack={() => setActiveSection("")} />;
  }

  const isSubscribed = Boolean(user?.is_subscribed);
  const planLabel = isSubscribed
    ? user?.subscription_plan === "yearly"
      ? "Premium Yearly"
      : "Premium Monthly"
    : "Free Plan";

  const handleLogOut = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          setActiveSection("");
          setAuthView("login");
          await signOut();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* PROFILE DETAILS */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>🐶</Text>
          </View>

          <Text style={styles.userName}>
            {user?.name || "FlashMaster User"}
          </Text>
          <Text style={styles.email}>{user?.email || "user@email.com"}</Text>

          {/* Subscription Badge */}
          <TouchableOpacity
            onPress={() => setActiveSection("Subscription")}
            style={[styles.premiumBadge, !isSubscribed && styles.freeBadge]}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isSubscribed ? "diamond" : "flash-outline"}
              size={moderateScale(13)}
              color="#FFFFFF"
            />
            <Text style={styles.premiumBadgeText}>
              {isSubscribed ? "Premium" : "Free Plan"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* SETTINGS CARD */}
        <View style={styles.settingsCard}>
          <SettingsItem
            icon="diamond-outline"
            title="Subscription"
            subtitle={planLabel}
            showChevron={false}
            rightElement={
              <Text
                style={
                  isSubscribed ? styles.subscriptionText : styles.freePlanText
                }
              >
                {planLabel}
              </Text>
            }
            onPress={() => setActiveSection("Subscription")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="settings-outline"
            title="Study Settings"
            subtitle="20 new / 100 reviews"
            onPress={() => setActiveSection("StudySetting")}
          />

          <View style={styles.divider} />

          <SettingsItem
            icon="cloud-outline"
            title="Data & Sync"
            subtitle="Cloud Synced"
            onPress={() => setActiveSection("Syncing")}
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

function SettingsItem({
  icon,
  title,
  subtitle,
  rightElement,
  showChevron = true,
  isDanger = false,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.settingsItem}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View
        style={[styles.iconContainer, isDanger && styles.dangerIconContainer]}
      >
        <Ionicons
          name={icon}
          size={moderateScale(19)}
          color={isDanger ? "#EF4444" : AppColors.textPrimary}
        />
      </View>

      <View style={styles.itemTextContainer}>
        <Text style={[styles.itemTitle, isDanger && styles.dangerTitle]}>
          {title}
        </Text>
        {subtitle && <Text style={styles.itemSubtitle}>{subtitle}</Text>}
      </View>

      {rightElement}
      {showChevron && (
        <Ionicons
          name="chevron-forward"
          size={moderateScale(18)}
          color={AppColors.textSecondary}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.background },
  centered: { justifyContent: "center", alignItems: "center" },
  contentContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(22),
    paddingBottom: verticalScale(30),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  headerSpacer: { width: scale(34) },
  profileSection: { alignItems: "center", marginBottom: verticalScale(24) },
  avatarContainer: {
    width: scale(76),
    height: scale(76),
    borderRadius: scale(38),
    backgroundColor: "#F4EEFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(10),
  },
  avatarEmoji: { fontSize: moderateScale(38) },
  userName: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  email: {
    fontSize: moderateScale(13),
    color: AppColors.textSecondary,
    marginTop: verticalScale(2),
  },
  premiumBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(4),
    backgroundColor: "#9653E8",
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: scale(20),
    marginTop: verticalScale(8),
  },
  freeBadge: {
    backgroundColor: AppColors.textSecondary,
  },
  premiumBadgeText: {
    color: "#FFFFFF",
    fontSize: moderateScale(11),
    fontWeight: "700",
  },
  settingsCard: {
    backgroundColor: AppColors.surface,
    borderRadius: scale(18),
    paddingVertical: verticalScale(6),
    borderWidth: 1,
    borderColor: AppColors.borderSoft,
  },
  settingsItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(12),
  },
  iconContainer: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(10),
    backgroundColor: AppColors.background,
    alignItems: "center",
    justifyContent: "center",
    marginRight: scale(12),
  },
  dangerIconContainer: {
    backgroundColor: "#FEE2E2",
  },
  itemTextContainer: { flex: 1 },
  itemTitle: {
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  dangerTitle: { color: "#EF4444" },
  itemSubtitle: {
    fontSize: moderateScale(11),
    color: AppColors.textSecondary,
    marginTop: verticalScale(2),
  },
  subscriptionText: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: "#9653E8",
  },
  freePlanText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.borderSoft,
    marginHorizontal: scale(16),
  },
  versionText: {
    textAlign: "center",
    marginTop: verticalScale(24),
    fontSize: moderateScale(12),
    color: AppColors.textSecondary,
    fontWeight: "500",
  },
});
