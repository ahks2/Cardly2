import React from "react";
import {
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

type DeleteCardScreenProps = {
  frontText?: string;
  backText?: string;
  onBack?: () => void;
  onDelete?: () => void;
  onCancel?: () => void;
};

export default function DeleteCardScreen({
  frontText = "What is the medical term for high blood pressure?",
  backText = "Hypertension",
  onBack,
  onDelete,
  onCancel,
}: DeleteCardScreenProps) {
  const handleDelete = () => {
    Alert.alert(
      "Delete Card",
      "Are you sure you want to permanently delete this card?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: onDelete,
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={moderateScale(22)}
              color={AppColors.textPrimary}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Delete Card</Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Decorative area */}
        <View style={styles.decoration}>
          <Text style={styles.yellowShape}>◼</Text>
          <Text style={styles.blueShape}>╱</Text>
          <Text style={styles.purpleShape}>●</Text>
          <Text style={styles.redShape}>♥</Text>
          <Text style={styles.smallYellowShape}>◆</Text>

          {/* Delete mascot */}
          <View style={styles.mascot}>
            <View style={styles.binLid} />

            <View style={styles.binBody}>
              <View style={styles.binFace}>
                <View style={styles.eyeRow}>
                  <View style={styles.eye} />
                  <View style={styles.eye} />
                </View>

                <View style={styles.mouth}>
                  <View style={styles.mouthTooth} />
                  <View style={styles.mouthTooth} />
                </View>
              </View>

              <View style={styles.binHandleLeft} />
              <View style={styles.binHandleRight} />
            </View>
          </View>
        </View>

        {/* Confirmation title */}
        <Text style={styles.confirmationTitle}>Delete this card?</Text>

        <Text style={styles.warningText}>This action cannot be undone.</Text>

        {/* Card preview */}
        <View style={styles.previewCard}>
          <Text style={styles.previewLabel}>Front</Text>

          <Text style={styles.frontText}>{frontText}</Text>

          <View style={styles.previewDivider} />

          <Text style={styles.previewLabel}>Back</Text>

          <Text style={styles.backText}>{backText}</Text>
        </View>

        {/* Delete button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          activeOpacity={0.85}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>

        {/* Cancel */}
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancel ?? onBack}
          activeOpacity={0.7}
        >
          <Text style={styles.cancelText}>Cancel</Text>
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
    paddingHorizontal: scale(21),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(30),
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: scale(34),
    height: scale(34),
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: "800",
    textAlign: "center",
    color: AppColors.textPrimary,
  },

  headerSpacer: {
    width: scale(34),
  },

  decoration: {
    height: verticalScale(124),
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  yellowShape: {
    position: "absolute",
    top: verticalScale(24),
    left: scale(58),
    fontSize: moderateScale(14),
    color: "#F4D66D",
    transform: [{ rotate: "35deg" }],
  },

  blueShape: {
    position: "absolute",
    top: verticalScale(37),
    right: scale(69),
    fontSize: moderateScale(20),
    fontWeight: "900",
    color: "#40B6D5",
    transform: [{ rotate: "35deg" }],
  },

  purpleShape: {
    position: "absolute",
    top: verticalScale(74),
    right: scale(38),
    fontSize: moderateScale(14),
    color: "#9646B8",
  },

  redShape: {
    position: "absolute",
    top: verticalScale(67),
    left: scale(27),
    fontSize: moderateScale(20),
    color: "#F04D55",
  },

  smallYellowShape: {
    position: "absolute",
    top: verticalScale(11),
    right: scale(26),
    fontSize: moderateScale(20),
    color: "#F4C42E",
  },

  mascot: {
    width: scale(84),
    height: verticalScale(93),
    alignItems: "center",
    justifyContent: "flex-end",
  },

  binLid: {
    position: "absolute",
    top: verticalScale(13),
    width: scale(65),
    height: verticalScale(14),
    borderRadius: scale(5),
    backgroundColor: "#ED4136",
  },

  binBody: {
    width: scale(61),
    height: verticalScale(64),
    borderRadius: scale(8),
    backgroundColor: "#F55345",
    alignItems: "center",
    justifyContent: "center",
  },

  binFace: {
    width: scale(39),
    height: verticalScale(31),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(10),
    backgroundColor: "#FA7561",
  },

  eyeRow: {
    flexDirection: "row",
    gap: scale(12),
  },

  eye: {
    width: scale(6),
    height: scale(6),
    borderRadius: scale(3),
    backgroundColor: "#242334",
  },

  mouth: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: scale(18),
    height: verticalScale(10),
    marginTop: verticalScale(4),
    borderRadius: scale(4),
    backgroundColor: "#242334",
  },

  mouthTooth: {
    width: scale(4),
    height: verticalScale(6),
    marginHorizontal: scale(1),
    backgroundColor: "#FFFFFF",
  },

  binHandleLeft: {
    position: "absolute",
    left: scale(-9),
    top: verticalScale(28),
    width: scale(11),
    height: verticalScale(17),
    borderWidth: scale(3),
    borderColor: "#242334",
    borderRightWidth: 0,
    borderRadius: scale(8),
  },

  binHandleRight: {
    position: "absolute",
    right: scale(-9),
    top: verticalScale(28),
    width: scale(11),
    height: verticalScale(17),
    borderWidth: scale(3),
    borderColor: "#242334",
    borderLeftWidth: 0,
    borderRadius: scale(8),
  },

  confirmationTitle: {
    marginTop: verticalScale(5),
    fontSize: moderateScale(18),
    fontWeight: "800",
    textAlign: "center",
    color: AppColors.textPrimary,
  },

  warningText: {
    marginTop: verticalScale(7),
    fontSize: moderateScale(12),
    fontWeight: "500",
    textAlign: "center",
    color: AppColors.textSecondary,
  },

  previewCard: {
    marginTop: verticalScale(24),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(15),
    borderRadius: scale(15),
    backgroundColor: "#FFFDF7",
    borderWidth: 1,
    borderColor: "#F3EFE4",
  },

  previewLabel: {
    marginBottom: verticalScale(5),
    fontSize: moderateScale(10),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },

  frontText: {
    maxWidth: "95%",
    fontSize: moderateScale(13),
    lineHeight: moderateScale(19),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },

  previewDivider: {
    height: 1,
    marginVertical: verticalScale(15),
    backgroundColor: "#F0EBDF",
  },

  backText: {
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },

  deleteButton: {
    height: verticalScale(47),
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(16),
    borderRadius: scale(23),
    backgroundColor: "#F2382C",
  },

  deleteButtonText: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: "#FFFFFF",
  },

  cancelButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(15),
  },

  cancelText: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
});
