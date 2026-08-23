import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppColors } from "../Constant/Colors";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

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
export default SettingsItem;
const styles = StyleSheet.create({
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
  dangerText: {
    color: AppColors.danger,
  },
});
