import React, { useState } from "react";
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

type PlanType = "monthly" | "yearly";

type SubscriptionScreenProps = {
  onBack?: () => void;
  onStartplusTrial?: () => void;
  onRestorePurchases?: () => void;
  onSelectPlan?: (plan: PlanType) => void;
  initialSelectedPlan?: PlanType;
};

export default function SubscriptionScreen({
  onBack,
  onStartplusTrial,
  onRestorePurchases,
  onSelectPlan,
  initialSelectedPlan = "yearly",
}: SubscriptionScreenProps) {
  const [selectedPlan, setSelectedPlan] =
    useState<PlanType>(initialSelectedPlan);

  const handleSelectPlan = (plan: PlanType) => {
    setSelectedPlan(plan);
    onSelectPlan?.(plan);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={moderateScale(22)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Subscription</Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Free Trial Card */}
        <View style={styles.freeTrialCard}>
          <View style={styles.freeTrialTextWrap}>
            <Text style={styles.freeTrialTitle}>5-Day Free Trial</Text>
            <Text style={styles.freeTrialSubtitle}>
              Explore and learn with
              {"\n"}
              limited access.
            </Text>
          </View>

          <View style={styles.catBlob}>
            <Text style={styles.catFace}>😺</Text>
          </View>
        </View>

        {/* Premium Card */}
        <View style={styles.premiumCard}>
          <Text style={styles.premiumTitle}>Premium Plan</Text>

          <View style={styles.benefitRow}>
            <Text style={styles.benefitIcon}>✔</Text>
            <Text style={styles.benefitText}>Unlimited cards</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitIcon}>✔</Text>
            <Text style={styles.benefitText}>Unlimited reviews</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitIcon}>✔</Text>
            <Text style={styles.benefitText}>All courses</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitIcon}>✔</Text>
            <Text style={styles.benefitText}>Offline access</Text>
          </View>
          <View style={styles.benefitRow}>
            <Text style={styles.benefitIcon}>✔</Text>
            <Text style={styles.benefitText}>Sync across devices</Text>
          </View>
        </View>

        {/* Plans */}
        <View style={styles.planRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleSelectPlan("monthly")}
            style={[
              styles.planCard,
              selectedPlan === "monthly" && styles.planCardSelectedPurple,
            ]}
          >
            <View style={styles.planDotRow}>
              <View style={[styles.planDot, { backgroundColor: "#F06292" }]} />
              <Text style={styles.planName}>Monthly</Text>
            </View>
            <Text style={styles.planPrice}>$4.99 / month</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => handleSelectPlan("yearly")}
            style={[
              styles.planCard,
              selectedPlan === "yearly" && styles.planCardSelectedGreen,
            ]}
          >
            <View style={styles.planDotRow}>
              <View style={[styles.planDot, { backgroundColor: "#8BC34A" }]} />
              <Text style={styles.planName}>Yearly</Text>
            </View>
            <Text style={styles.planPrice}>$38.99 / year</Text>
            <Text style={styles.bestValue}>Best value</Text>
          </TouchableOpacity>
        </View>

        {/* CTA */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onStartplusTrial}
          style={styles.trialButton}
        >
          <Text style={styles.trialButtonText}>Start Free Trial</Text>
        </TouchableOpacity>

        {/* Restore */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onRestorePurchases}
          style={styles.restoreButton}
        >
          <Text style={styles.restoreButtonText}>Restore Purchases</Text>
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
    paddingHorizontal: scale(18),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(24),
  },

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
    textAlign: "center",
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  headerSpacer: {
    width: scale(36),
  },

  freeTrialCard: {
    backgroundColor: "#FBE6EE",
    borderRadius: scale(18),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(12),
  },
  freeTrialTextWrap: {
    flex: 1,
    paddingRight: scale(10),
  },
  freeTrialTitle: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(4),
  },
  freeTrialSubtitle: {
    fontSize: moderateScale(11),
    lineHeight: moderateScale(16),
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
  catBlob: {
    width: scale(72),
    height: scale(72),
    borderRadius: scale(26),
    backgroundColor: "#C88BE6",
    alignItems: "center",
    justifyContent: "center",
  },
  catFace: {
    fontSize: moderateScale(26),
  },

  premiumCard: {
    backgroundColor: "#FFF0B8",
    borderRadius: scale(18),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(14),
    marginBottom: verticalScale(12),
  },
  premiumTitle: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(10),
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(6),
  },
  benefitIcon: {
    width: scale(16),
    fontSize: moderateScale(11),
    color: "#64B35D",
    fontWeight: "900",
    marginRight: scale(8),
  },
  benefitText: {
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: AppColors.textPrimary,
  },

  planRow: {
    flexDirection: "row",
    gap: scale(10),
    marginBottom: verticalScale(14),
  },
  planCard: {
    flex: 1,
    backgroundColor: "#FFFDF7",
    borderRadius: scale(16),
    borderWidth: 1.5,
    borderColor: "#E5DDD0",
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(12),
    minHeight: verticalScale(82),
  },
  planCardSelectedPurple: {
    borderColor: "#BFA6F4",
    shadowColor: "#BFA6F4",
    shadowOpacity: 0.18,
    shadowRadius: scale(8),
    elevation: 1,
  },
  planCardSelectedGreen: {
    borderColor: "#A8D69A",
    shadowColor: "#A8D69A",
    shadowOpacity: 0.18,
    shadowRadius: scale(8),
    elevation: 1,
  },
  planDotRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  planDot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    marginRight: scale(8),
  },
  planName: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  planPrice: {
    fontSize: moderateScale(11),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  bestValue: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(10),
    fontWeight: "700",
    color: "#7DBA57",
  },

  trialButton: {
    backgroundColor: "#5B44E0",
    borderRadius: scale(16),
    height: verticalScale(48),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(12),
    shadowColor: "#5B44E0",
    shadowOpacity: 0.25,
    shadowRadius: scale(8),
    elevation: 3,
  },
  trialButtonText: {
    fontSize: moderateScale(14),
    fontWeight: "800",
    color: "#FFFFFF",
  },

  restoreButton: {
    alignItems: "center",
    paddingVertical: verticalScale(8),
  },
  restoreButtonText: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },
});
