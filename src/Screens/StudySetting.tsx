import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type CardOrder = "Random" | "Sequential";

type StudySettingsScreenProps = {
  initialNewCardsPerDay?: number;
  initialMaxReviewCards?: number;
  initialCardOrder?: CardOrder;
  initialShowAnswerOnTap?: boolean;
  initialDarkMode?: boolean;
  initialWifiOnlySync?: boolean;
  onBack?: () => void;
  onSaveSettings?: (settings: {
    newCardsPerDay: number;
    maxReviewCards: number;
    cardOrder: CardOrder;
    showAnswerOnTap: boolean;
    darkMode: boolean;
    wifiOnlySync: boolean;
  }) => void;
};

const MIN_NEW_CARDS = 0;
const MAX_NEW_CARDS = 100;

const MIN_REVIEW_CARDS = 0;
const MAX_REVIEW_CARDS = 500;

export default function StudySettingsScreen({
  initialNewCardsPerDay = 20,
  initialMaxReviewCards = 100,
  initialCardOrder = "Random",
  initialShowAnswerOnTap = true,
  initialDarkMode = false,
  initialWifiOnlySync = true,
  onBack,
  onSaveSettings,
}: StudySettingsScreenProps) {
  const [newCardsPerDay, setNewCardsPerDay] = useState(initialNewCardsPerDay);
  const [maxReviewCards, setMaxReviewCards] = useState(initialMaxReviewCards);
  const [cardOrder, setCardOrder] = useState<CardOrder>(initialCardOrder);
  const [showAnswerOnTap, setShowAnswerOnTap] = useState(
    initialShowAnswerOnTap,
  );
  const [darkMode, setDarkMode] = useState(initialDarkMode);
  const [wifiOnlySync, setWifiOnlySync] = useState(initialWifiOnlySync);

  const saveSettings = (
    updatedSettings?: Partial<{
      newCardsPerDay: number;
      maxReviewCards: number;
      cardOrder: CardOrder;
      showAnswerOnTap: boolean;
      darkMode: boolean;
      wifiOnlySync: boolean;
    }>,
  ) => {
    onSaveSettings?.({
      newCardsPerDay,
      maxReviewCards,
      cardOrder,
      showAnswerOnTap,
      darkMode,
      wifiOnlySync,
      ...updatedSettings,
    });
  };

  const updateNewCards = (amount: number) => {
    const nextValue = Math.min(
      MAX_NEW_CARDS,
      Math.max(MIN_NEW_CARDS, newCardsPerDay + amount),
    );

    setNewCardsPerDay(nextValue);
    saveSettings({ newCardsPerDay: nextValue });
  };

  const updateReviewCards = (amount: number) => {
    const nextValue = Math.min(
      MAX_REVIEW_CARDS,
      Math.max(MIN_REVIEW_CARDS, maxReviewCards + amount),
    );

    setMaxReviewCards(nextValue);
    saveSettings({ maxReviewCards: nextValue });
  };

  const toggleCardOrder = () => {
    const nextOrder: CardOrder =
      cardOrder === "Random" ? "Sequential" : "Random";

    setCardOrder(nextOrder);
    saveSettings({ cardOrder: nextOrder });
  };

  const handleShowAnswerToggle = (value: boolean) => {
    setShowAnswerOnTap(value);
    saveSettings({ showAnswerOnTap: value });
  };

  const handleDarkModeToggle = (value: boolean) => {
    setDarkMode(value);
    saveSettings({ darkMode: value });
  };

  const handleWifiToggle = (value: boolean) => {
    setWifiOnlySync(value);
    saveSettings({ wifiOnlySync: value });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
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

          <Text style={styles.headerTitle}>Study Settings</Text>
        </View>

        {/* Daily Limits */}
        <SettingsSection title="Daily Limits">
          <View style={styles.card}>
            <CounterRow
              label="New cards per day"
              value={newCardsPerDay}
              onDecrease={() => updateNewCards(-1)}
              onIncrease={() => updateNewCards(1)}
              disableDecrease={newCardsPerDay <= MIN_NEW_CARDS}
              disableIncrease={newCardsPerDay >= MAX_NEW_CARDS}
            />

            <View style={styles.divider} />

            <CounterRow
              label="Max review cards"
              value={maxReviewCards}
              onDecrease={() => updateReviewCards(-10)}
              onIncrease={() => updateReviewCards(10)}
              disableDecrease={maxReviewCards <= MIN_REVIEW_CARDS}
              disableIncrease={maxReviewCards >= MAX_REVIEW_CARDS}
            />
          </View>
        </SettingsSection>

        {/* Study Behavior */}
        <SettingsSection title="Study Behavior">
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.settingRow}
              activeOpacity={0.7}
              onPress={toggleCardOrder}
            >
              <Text style={styles.settingLabel}>Card order</Text>

              <View style={styles.rowRight}>
                <Text style={styles.settingValue}>{cardOrder}</Text>
                <Ionicons
                  name="chevron-down"
                  size={moderateScale(17)}
                  color={AppColors.textSecondary}
                />
              </View>
            </TouchableOpacity>

            <View style={styles.divider} />

            <ToggleRow
              label="Show answer on tap"
              value={showAnswerOnTap}
              onChange={handleShowAnswerToggle}
            />
          </View>
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection title="Appearance">
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Dark mode</Text>

              <View style={styles.darkModeRight}>
                {!darkMode && (
                  <View style={styles.moonMascot}>
                    <Text style={styles.moonFace}>◕‿◕</Text>
                    <Text style={styles.moonStar}>✦</Text>
                  </View>
                )}

                <Switch
                  value={darkMode}
                  onValueChange={handleDarkModeToggle}
                  trackColor={{
                    false: "#E8E8E2",
                    true: "#7954E7",
                  }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor="#E8E8E2"
                  style={styles.switch}
                />
              </View>
            </View>
          </View>
        </SettingsSection>

        {/* Data and Sync */}
        <SettingsSection title="Data & Sync">
          <View style={styles.card}>
            <ToggleRow
              label="Wi-Fi only sync"
              value={wifiOnlySync}
              onChange={handleWifiToggle}
            />
          </View>
        </SettingsSection>

        {/* Bottom plant decoration */}
        <View style={styles.plantContainer}>
          <View style={styles.plantStem} />
          <View style={styles.leafLeft} />
          <View style={styles.leafRight} />
          <View style={styles.flower} />
        </View>
      </ScrollView>
    </View>
  );
}

type SettingsSectionProps = {
  title: string;
  children: React.ReactNode;
};

function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

type CounterRowProps = {
  label: string;
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  disableDecrease?: boolean;
  disableIncrease?: boolean;
};

function CounterRow({
  label,
  value,
  onDecrease,
  onIncrease,
  disableDecrease,
  disableIncrease,
}: CounterRowProps) {
  return (
    <View style={styles.counterRow}>
      <Text style={styles.settingLabel}>{label}</Text>

      <View style={styles.counterControl}>
        <TouchableOpacity
          style={[
            styles.counterButton,
            disableDecrease && styles.counterButtonDisabled,
          ]}
          onPress={onDecrease}
          disabled={disableDecrease}
          activeOpacity={0.7}
        >
          <Ionicons
            name="remove"
            size={moderateScale(17)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>

        <Text style={styles.counterValue}>{value}</Text>

        <TouchableOpacity
          style={[
            styles.counterButton,
            disableIncrease && styles.counterButtonDisabled,
          ]}
          onPress={onIncrease}
          disabled={disableIncrease}
          activeOpacity={0.7}
        >
          <Ionicons
            name="add"
            size={moderateScale(17)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

type ToggleRowProps = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function ToggleRow({ label, value, onChange }: ToggleRowProps) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>{label}</Text>

      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: "#E8E8E2",
          true: "#7954E7",
        }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#E8E8E2"
        style={styles.switch}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },

  scrollContent: {
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(32),
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(24),
  },

  backButton: {
    width: scale(38),
    height: scale(38),
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
    marginLeft: scale(3),
  },

  section: {
    marginBottom: verticalScale(24),
  },

  sectionTitle: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(10),
  },

  card: {
    backgroundColor: "#FFFDF7",
    borderRadius: scale(16),
    borderWidth: 1,
    borderColor: "#F1EDE3",
    paddingHorizontal: scale(14),

    shadowColor: "#B7AF9C",
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.06,
    shadowRadius: scale(8),
    elevation: 1,
  },

  counterRow: {
    minHeight: verticalScale(58),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  settingRow: {
    minHeight: verticalScale(58),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  settingLabel: {
    flex: 1,
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },

  divider: {
    height: 1,
    backgroundColor: "#F2EEE4",
  },

  counterControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(7),
  },

  counterButton: {
    width: scale(29),
    height: scale(29),
    borderRadius: scale(9),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAF8F1",
  },

  counterButtonDisabled: {
    opacity: 0.35,
  },

  counterValue: {
    width: scale(35),
    fontSize: moderateScale(13),
    fontWeight: "800",
    textAlign: "center",
    color: AppColors.textPrimary,
  },

  rowRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
  },

  settingValue: {
    fontSize: moderateScale(12),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  switch: {
    transform: [{ scaleX: 0.88 }, { scaleY: 0.88 }],
  },

  darkModeRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: scale(8),
  },

  moonMascot: {
    width: scale(42),
    height: scale(42),
    borderRadius: scale(21),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#A9D9EF",
    position: "relative",
  },

  moonFace: {
    fontSize: moderateScale(9),
    fontWeight: "900",
    color: "#526579",
  },

  moonStar: {
    position: "absolute",
    top: verticalScale(-5),
    right: scale(-5),
    fontSize: moderateScale(16),
    color: "#F5CD43",
  },

  plantContainer: {
    width: scale(72),
    height: verticalScale(58),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: verticalScale(-6),
  },

  plantStem: {
    width: scale(4),
    height: verticalScale(30),
    borderRadius: scale(3),
    backgroundColor: "#72BC61",
  },

  leafLeft: {
    position: "absolute",
    width: scale(28),
    height: verticalScale(14),
    borderTopLeftRadius: scale(20),
    borderBottomRightRadius: scale(20),
    backgroundColor: "#8FD176",
    bottom: verticalScale(12),
    left: scale(8),
    transform: [{ rotate: "28deg" }],
  },

  leafRight: {
    position: "absolute",
    width: scale(28),
    height: verticalScale(14),
    borderTopRightRadius: scale(20),
    borderBottomLeftRadius: scale(20),
    backgroundColor: "#82CA6B",
    bottom: verticalScale(19),
    right: scale(8),
    transform: [{ rotate: "-28deg" }],
  },

  flower: {
    position: "absolute",
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    backgroundColor: "#9B72D9",
    top: verticalScale(0),
  },
});
