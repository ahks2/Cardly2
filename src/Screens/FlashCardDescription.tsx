import React, { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";

export type DeckCover =
  | {
      type: "emoji";
      value: string;
    }
  | {
      type: "image";
      value: string;
    };

export type DeckDraft = {
  title: string;
  description: string;
  cover: DeckCover;
};

type FlashCardDescriptionProps = {
  navigation: any;
};

const EMOJIS = ["🧠", "📚", "🫀", "🦴", "💊", "🧬", "🩺", "🔬", "📝", "🌟"];

export default function FlashCardDescription({
  navigation,
}: FlashCardDescriptionProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState<DeckCover>({
    type: "emoji",
    value: "📚",
  });
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission needed",
        "Please allow photo library access to choose a deck image.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setCover({
        type: "image",
        value: result.assets[0].uri,
      });
    }
  };

  const handleCreateDeck = () => {
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) {
      Alert.alert("Deck title required", "Please enter a title for your deck.");
      return;
    }

    const draft: DeckDraft = {
      title: cleanTitle,
      description: cleanDescription,
      cover,
    };

    navigation.navigate("FlashCardsCreation", { draft });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={moderateScale(22)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Create Deck</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.pageTitle}>Create a new deck</Text>

        <Text style={styles.pageSubtitle}>
          Organize your flashcards into a subject or topic.
        </Text>

        {/* Cover selector */}
        <View style={styles.coverSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setShowEmojiPicker(true)}
            style={styles.coverCircle}
          >
            {cover.type === "image" ? (
              <Image source={{ uri: cover.value }} style={styles.coverImage} />
            ) : (
              <Text style={styles.coverEmoji}>{cover.value}</Text>
            )}

            <View style={styles.editCoverBadge}>
              <Ionicons
                name="pencil"
                size={moderateScale(13)}
                color="#FFFFFF"
              />
            </View>
          </TouchableOpacity>

          <Text style={styles.coverLabel}>Choose a cover</Text>

          <View style={styles.coverActions}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowEmojiPicker(true)}
              style={styles.smallActionButton}
            >
              <Ionicons
                name="happy-outline"
                size={moderateScale(16)}
                color={AppColors.primary}
              />
              <Text style={styles.smallActionText}>Emoji</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={pickImage}
              style={styles.smallActionButton}
            >
              <Ionicons
                name="image-outline"
                size={moderateScale(16)}
                color={AppColors.primary}
              />
              <Text style={styles.smallActionText}>Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.inputLabel}>Deck title</Text>

        <View style={styles.inputWrapper}>
          <Ionicons
            name="book-outline"
            size={moderateScale(19)}
            color={AppColors.textSecondary}
          />

          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Medical Terminology"
            placeholderTextColor="#B3B0A9"
            style={styles.titleInput}
            maxLength={60}
            returnKeyType="next"
          />
        </View>

        {/* Description */}
        <Text style={styles.inputLabel}>Short description</Text>

        <View style={[styles.inputWrapper, styles.descriptionWrapper]}>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="What will you learn in this deck?"
            placeholderTextColor="#B3B0A9"
            style={styles.descriptionInput}
            multiline
            textAlignVertical="top"
            maxLength={180}
          />
        </View>

        <Text style={styles.characterText}>
          {description.length}/180 characters
        </Text>

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Text style={styles.tipEmoji}>💡</Text>
          </View>

          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>A helpful tip</Text>
            <Text style={styles.tipDescription}>
              Keep each deck focused on one subject for easier studying.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <TouchableOpacity
          onPress={handleCreateDeck}
          activeOpacity={0.85}
          style={styles.createButton}
        >
          <Text style={styles.createButtonText}>Create Deck</Text>

          <Ionicons
            name="arrow-forward"
            size={moderateScale(19)}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      {/* Emoji picker */}
      <Modal
        visible={showEmojiPicker}
        animationType="fade"
        transparent
        onRequestClose={() => setShowEmojiPicker(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowEmojiPicker(false)}
        >
          <Pressable style={styles.emojiModal} onPress={() => undefined}>
            <View style={styles.modalHandle} />

            <Text style={styles.modalTitle}>Choose a deck cover</Text>
            <Text style={styles.modalSubtitle}>
              Pick an emoji that represents your deck.
            </Text>

            <View style={styles.emojiGrid}>
              {EMOJIS.map((emoji) => {
                const selected =
                  cover.type === "emoji" && cover.value === emoji;

                return (
                  <TouchableOpacity
                    key={emoji}
                    activeOpacity={0.8}
                    onPress={() => {
                      setCover({ type: "emoji", value: emoji });
                      setShowEmojiPicker(false);
                    }}
                    style={[
                      styles.emojiOption,
                      selected && styles.emojiOptionSelected,
                    ]}
                  >
                    <Text style={styles.emojiOptionText}>{emoji}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              onPress={pickImage}
              activeOpacity={0.8}
              style={styles.uploadPhotoButton}
            >
              <Ionicons
                name="image-outline"
                size={moderateScale(19)}
                color={AppColors.primary}
              />
              <Text style={styles.uploadPhotoText}>Choose from photos</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },

  header: {
    height: verticalScale(62),
    paddingHorizontal: scale(20),
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: scale(40),
    height: scale(40),
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  headerSpace: {
    width: scale(40),
  },

  scrollContent: {
    paddingHorizontal: scale(22),
    paddingBottom: verticalScale(24),
  },

  pageTitle: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(25),
    fontWeight: "900",
    color: AppColors.textPrimary,
    textAlign: "center",
  },

  pageSubtitle: {
    marginTop: verticalScale(9),
    fontSize: moderateScale(13),
    lineHeight: moderateScale(20),
    fontWeight: "500",
    color: AppColors.textSecondary,
    textAlign: "center",
  },

  coverSection: {
    alignItems: "center",
    marginTop: verticalScale(29),
    marginBottom: verticalScale(29),
  },

  coverCircle: {
    width: scale(102),
    height: scale(102),
    borderRadius: scale(51),
    backgroundColor: "#F0E9FF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: scale(3),
    borderColor: "#FFFFFF",
    shadowColor: "#5C36D8",
    shadowOpacity: 0.11,
    shadowRadius: scale(10),
    shadowOffset: { width: 0, height: verticalScale(4) },
    elevation: 3,
  },

  coverEmoji: {
    fontSize: moderateScale(47),
  },

  coverImage: {
    width: "100%",
    height: "100%",
    borderRadius: scale(51),
  },

  editCoverBadge: {
    width: scale(30),
    height: scale(30),
    position: "absolute",
    right: scale(-1),
    bottom: scale(-1),
    borderRadius: scale(15),
    backgroundColor: AppColors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: scale(2),
    borderColor: "#FFFFFF",
  },

  coverLabel: {
    marginTop: verticalScale(10),
    fontSize: moderateScale(13),
    fontWeight: "700",
    color: AppColors.textPrimary,
  },

  coverActions: {
    flexDirection: "row",
    gap: scale(10),
    marginTop: verticalScale(12),
  },

  smallActionButton: {
    height: verticalScale(36),
    paddingHorizontal: scale(13),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(6),
    borderWidth: scale(1),
    borderColor: "#E3DDF0",
    borderRadius: scale(12),
    backgroundColor: "#FFFFFF",
  },

  smallActionText: {
    fontSize: moderateScale(12),
    fontWeight: "800",
    color: AppColors.primary,
  },

  inputLabel: {
    marginBottom: verticalScale(9),
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },

  inputWrapper: {
    minHeight: verticalScale(54),
    paddingHorizontal: scale(15),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
    borderRadius: scale(15),
    borderWidth: scale(1),
    borderColor: "#E7E2D9",
    backgroundColor: "#FFFFFF",
  },

  titleInput: {
    flex: 1,
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: AppColors.textPrimary,
  },

  descriptionWrapper: {
    height: verticalScale(104),
    paddingVertical: verticalScale(12),
    alignItems: "flex-start",
  },

  descriptionInput: {
    flex: 1,
    width: "100%",
    fontSize: moderateScale(14),
    lineHeight: moderateScale(20),
    fontWeight: "600",
    color: AppColors.textPrimary,
  },

  characterText: {
    alignSelf: "flex-end",
    marginTop: verticalScale(7),
    fontSize: moderateScale(11),
    color: AppColors.textSecondary,
  },

  tipCard: {
    marginTop: verticalScale(26),
    padding: scale(14),
    flexDirection: "row",
    gap: scale(11),
    borderRadius: scale(16),
    backgroundColor: "#FFF4CC",
  },

  tipIcon: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFE596",
  },

  tipEmoji: {
    fontSize: moderateScale(17),
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontSize: moderateScale(12),
    fontWeight: "900",
    color: "#7A5A15",
  },

  tipDescription: {
    marginTop: verticalScale(3),
    fontSize: moderateScale(11),
    lineHeight: moderateScale(17),
    color: "#8A7139",
    fontWeight: "600",
  },

  bottomArea: {
    paddingHorizontal: scale(22),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(24),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ECE7DE",
    backgroundColor: AppColors.background,
  },

  createButton: {
    height: verticalScale(53),
    paddingHorizontal: scale(20),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(9),
    borderRadius: scale(15),
    backgroundColor: AppColors.primary,
    shadowColor: AppColors.primary,
    shadowOpacity: 0.22,
    shadowRadius: scale(8),
    shadowOffset: { width: 0, height: verticalScale(4) },
    elevation: 4,
  },

  createButtonText: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: "#FFFFFF",
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(31, 28, 39, 0.38)",
  },

  emojiModal: {
    paddingHorizontal: scale(22),
    paddingTop: verticalScale(11),
    paddingBottom: verticalScale(33),
    borderTopLeftRadius: scale(28),
    borderTopRightRadius: scale(28),
    backgroundColor: AppColors.background,
  },

  modalHandle: {
    alignSelf: "center",
    width: scale(42),
    height: verticalScale(4),
    borderRadius: scale(5),
    backgroundColor: "#CBC4D4",
  },

  modalTitle: {
    marginTop: verticalScale(20),
    fontSize: moderateScale(19),
    fontWeight: "900",
    color: AppColors.textPrimary,
    textAlign: "center",
  },

  modalSubtitle: {
    marginTop: verticalScale(7),
    fontSize: moderateScale(12),
    color: AppColors.textSecondary,
    textAlign: "center",
  },

  emojiGrid: {
    marginTop: verticalScale(22),
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: scale(11),
  },

  emojiOption: {
    width: scale(52),
    height: scale(52),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(16),
    backgroundColor: "#FFFFFF",
    borderWidth: scale(1),
    borderColor: "#E9E3DB",
  },

  emojiOptionSelected: {
    borderColor: AppColors.primary,
    borderWidth: scale(2),
    backgroundColor: "#F0EAFF",
  },

  emojiOptionText: {
    fontSize: moderateScale(25),
  },

  uploadPhotoButton: {
    height: verticalScale(50),
    marginTop: verticalScale(24),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: scale(8),
    borderRadius: scale(14),
    backgroundColor: "#EEE8FC",
  },

  uploadPhotoText: {
    fontSize: moderateScale(13),
    fontWeight: "900",
    color: AppColors.primary,
  },
});
