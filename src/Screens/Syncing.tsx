import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

type SyncingScreenProps = {
  /** Use this when real sync progress comes from your API/sync store. */
  progress?: number;
  /** Enables a visual progress demo when no real sync logic is connected yet. */
  autoProgress?: boolean;
  onBack?: () => void;
  onSyncComplete?: () => void;
};

export default function SyncingScreen({
  progress,
  autoProgress = false,
  onBack,
  onSyncComplete,
}: SyncingScreenProps) {
  const [demoProgress, setDemoProgress] = useState(0);

  const currentProgress = useMemo(() => {
    const value = progress ?? demoProgress;
    return Math.max(0, Math.min(100, Math.round(value)));
  }, [demoProgress, progress]);

  useEffect(() => {
    if (!autoProgress || progress !== undefined) return;

    const interval = setInterval(() => {
      setDemoProgress((previousProgress) => {
        if (previousProgress >= 100) {
          clearInterval(interval);
          return 100;
        }

        return Math.min(previousProgress + 1, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [autoProgress, progress]);

  useEffect(() => {
    if (currentProgress >= 100) {
      onSyncComplete?.();
    }
  }, [currentProgress, onSyncComplete]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          activeOpacity={0.7}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={moderateScale(22)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Syncing</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        <SyncMascot />

        <Text style={styles.title}>
          {currentProgress >= 100 ? "Sync Complete!" : "Syncing Data"}
        </Text>

        <Text style={styles.description}>
          {currentProgress >= 100
            ? "Your progress has been safely saved."
            : "Please wait while we sync\nyour data with the server."}
        </Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${currentProgress}%`,
              },
            ]}
          />
        </View>

        <Text style={styles.progressText}>{currentProgress}%</Text>

        <Text style={styles.helperText}>
          {currentProgress >= 100
            ? "Everything is up to date."
            : "This may take a few moments."}
        </Text>
      </View>
    </View>
  );
}

function SyncMascot() {
  return (
    <View style={styles.mascotArea}>
      {/* Floating decorative shapes */}
      <View style={styles.tealDot} />

      <View style={styles.heartLeft}>
        <Ionicons name="heart" size={moderateScale(19)} color="#F75D75" />
      </View>

      <View style={styles.heartRight}>
        <Ionicons name="heart" size={moderateScale(21)} color="#F76C83" />
      </View>

      <View style={styles.yellowHeart}>
        <Ionicons name="heart" size={moderateScale(16)} color="#FFC94C" />
      </View>

      {/* Rainbow */}
      <View style={styles.rainbowOuter}>
        <View style={styles.rainbowRed}>
          <View style={styles.rainbowOrange}>
            <View style={styles.rainbowYellow}>
              <View style={styles.rainbowGreen}>
                <View style={styles.rainbowBlue} />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Cloud */}
      <View style={styles.cloud}>
        <View style={styles.cloudLeftPuff} />
        <View style={styles.cloudRightPuff} />
        <View style={styles.cloudTopPuff} />
        <View style={styles.cloudBase} />

        {/* Face */}
        <View style={styles.eyeLeft} />
        <View style={styles.eyeRight} />

        <View style={styles.mouth}>
          <View style={styles.mouthLeft} />
          <View style={styles.mouthRight} />
        </View>

        <View style={styles.cheekLeft} />
        <View style={styles.cheekRight} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    paddingHorizontal: scale(22),
  },

  header: {
    height: verticalScale(58),
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: scale(38),
    height: scale(38),
    justifyContent: "center",
    alignItems: "flex-start",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  headerSpacer: {
    width: scale(38),
  },

  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: verticalScale(42),
  },

  mascotArea: {
    width: scale(245),
    height: verticalScale(175),
    position: "relative",
    marginBottom: verticalScale(16),
  },

  tealDot: {
    width: scale(9),
    height: scale(9),
    borderRadius: scale(5),
    backgroundColor: "#65D3C5",
    position: "absolute",
    top: verticalScale(2),
    left: scale(123),
  },

  heartLeft: {
    position: "absolute",
    top: verticalScale(70),
    left: scale(12),
    transform: [{ rotate: "-20deg" }],
  },

  heartRight: {
    position: "absolute",
    top: verticalScale(28),
    right: scale(35),
    transform: [{ rotate: "18deg" }],
  },

  yellowHeart: {
    position: "absolute",
    top: verticalScale(95),
    right: scale(4),
    transform: [{ rotate: "24deg" }],
  },

  rainbowOuter: {
    width: scale(126),
    height: verticalScale(95),
    borderTopLeftRadius: scale(70),
    borderTopRightRadius: scale(70),
    backgroundColor: "#F46672",
    position: "absolute",
    top: verticalScale(43),
    left: scale(60),
    overflow: "hidden",
  },

  rainbowRed: {
    flex: 1,
    marginHorizontal: scale(5),
    marginTop: verticalScale(5),
    borderTopLeftRadius: scale(65),
    borderTopRightRadius: scale(65),
    backgroundColor: "#FF786A",
    overflow: "hidden",
  },

  rainbowOrange: {
    flex: 1,
    marginHorizontal: scale(5),
    marginTop: verticalScale(5),
    borderTopLeftRadius: scale(60),
    borderTopRightRadius: scale(60),
    backgroundColor: "#FFAA58",
    overflow: "hidden",
  },

  rainbowYellow: {
    flex: 1,
    marginHorizontal: scale(5),
    marginTop: verticalScale(5),
    borderTopLeftRadius: scale(55),
    borderTopRightRadius: scale(55),
    backgroundColor: "#FFE367",
    overflow: "hidden",
  },

  rainbowGreen: {
    flex: 1,
    marginHorizontal: scale(5),
    marginTop: verticalScale(5),
    borderTopLeftRadius: scale(50),
    borderTopRightRadius: scale(50),
    backgroundColor: "#82D991",
    overflow: "hidden",
  },

  rainbowBlue: {
    flex: 1,
    marginHorizontal: scale(5),
    marginTop: verticalScale(5),
    borderTopLeftRadius: scale(45),
    borderTopRightRadius: scale(45),
    backgroundColor: "#68C7E8",
  },

  cloud: {
    width: scale(165),
    height: verticalScale(84),
    position: "absolute",
    left: scale(40),
    bottom: verticalScale(0),
  },

  cloudBase: {
    width: scale(145),
    height: verticalScale(55),
    borderRadius: scale(28),
    position: "absolute",
    bottom: 0,
    left: scale(10),
    backgroundColor: "#7ED2EC",
  },

  cloudLeftPuff: {
    width: scale(72),
    height: scale(72),
    borderRadius: scale(36),
    position: "absolute",
    left: 0,
    bottom: verticalScale(8),
    backgroundColor: "#82D5EF",
  },

  cloudRightPuff: {
    width: scale(76),
    height: scale(76),
    borderRadius: scale(38),
    position: "absolute",
    right: 0,
    bottom: verticalScale(7),
    backgroundColor: "#78CDEA",
  },

  cloudTopPuff: {
    width: scale(88),
    height: scale(88),
    borderRadius: scale(44),
    position: "absolute",
    left: scale(39),
    bottom: verticalScale(18),
    backgroundColor: "#83D6F0",
  },

  eyeLeft: {
    width: scale(10),
    height: verticalScale(15),
    borderRadius: scale(7),
    backgroundColor: "#26394C",
    position: "absolute",
    bottom: verticalScale(27),
    left: scale(57),
    zIndex: 5,
  },

  eyeRight: {
    width: scale(10),
    height: verticalScale(15),
    borderRadius: scale(7),
    backgroundColor: "#26394C",
    position: "absolute",
    bottom: verticalScale(27),
    right: scale(57),
    zIndex: 5,
  },

  mouth: {
    position: "absolute",
    width: scale(24),
    height: verticalScale(13),
    left: scale(70),
    bottom: verticalScale(19),
    flexDirection: "row",
    justifyContent: "center",
    zIndex: 5,
  },

  mouthLeft: {
    width: scale(12),
    height: verticalScale(9),
    borderBottomWidth: scale(2),
    borderColor: "#26394C",
    borderBottomLeftRadius: scale(10),
    transform: [{ rotate: "11deg" }],
  },

  mouthRight: {
    width: scale(12),
    height: verticalScale(9),
    borderBottomWidth: scale(2),
    borderColor: "#26394C",
    borderBottomRightRadius: scale(10),
    transform: [{ rotate: "-11deg" }],
  },

  cheekLeft: {
    width: scale(14),
    height: scale(8),
    borderRadius: scale(6),
    backgroundColor: "#F59AA7",
    position: "absolute",
    bottom: verticalScale(22),
    left: scale(34),
    zIndex: 5,
    opacity: 0.85,
  },

  cheekRight: {
    width: scale(14),
    height: scale(8),
    borderRadius: scale(6),
    backgroundColor: "#F59AA7",
    position: "absolute",
    bottom: verticalScale(22),
    right: scale(34),
    zIndex: 5,
    opacity: 0.85,
  },

  title: {
    fontSize: moderateScale(20),
    fontWeight: "900",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(11),
  },

  description: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: AppColors.textSecondary,
    textAlign: "center",
    lineHeight: moderateScale(20),
    marginBottom: verticalScale(29),
  },

  progressTrack: {
    width: "88%",
    height: verticalScale(13),
    borderRadius: scale(12),
    overflow: "hidden",
    backgroundColor: "#EDEBE3",
  },

  progressFill: {
    height: "100%",
    borderRadius: scale(12),
    backgroundColor: "#4DBDE3",
  },

  progressText: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: AppColors.textPrimary,
    marginTop: verticalScale(14),
    marginBottom: verticalScale(17),
  },

  helperText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
});
