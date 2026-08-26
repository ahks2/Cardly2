import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as XLSX from "xlsx";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

import { AppColors } from "../Constant/Colors";
import { DeckDraft } from "./FlashCardDescription";
import { useAuth } from "../Context/AuthContext";
import { createDeck, StoredCard } from "../Data/Database";
import { createRemoteDeckWithCards } from "../Services/DeckService";

export type FlashcardDraft = {
  id: string;
  front: string;
  back: string;
};

type FlashCardsCreationProps = {
  navigation: any;
  route: {
    params: {
      draft: DeckDraft;
    };
  };
};

const createEmptyCard = (): FlashcardDraft => ({
  id: `temp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  front: "",
  back: "",
});

export default function FlashCardsCreation({
  navigation,
  route,
}: FlashCardsCreationProps) {
  const { draft } = route.params;
  const { token, user } = useAuth();

  const [cards, setCards] = useState<FlashcardDraft[]>([createEmptyCard()]);
  const [isSaving, setIsSaving] = useState(false);
  const [savingStatus, setSavingStatus] = useState("");

  const validCardsCount = useMemo(() => {
    return cards.filter(
      (card) => card.front.trim().length > 0 && card.back.trim().length > 0,
    ).length;
  }, [cards]);

  const updateCard = (id: string, field: "front" | "back", value: string) => {
    setCards((previousCards) =>
      previousCards.map((card) =>
        card.id === id ? { ...card, [field]: value } : card,
      ),
    );
  };

  const addNewCard = () => {
    setCards((previousCards) => [...previousCards, createEmptyCard()]);
  };

  const removeCard = (id: string) => {
    if (cards.length === 1) {
      setCards([createEmptyCard()]);
      return;
    }
    setCards((previousCards) => previousCards.filter((card) => card.id !== id));
  };

  const uploadExcel = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "application/vnd.ms-excel",
          "text/csv",
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const selectedFile = result.assets[0];
      const response = await fetch(selectedFile.uri);
      const arrayBuffer = await response.arrayBuffer();

      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];

      const sheetRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
        worksheet,
        { defval: "" },
      );

      const importedCards: FlashcardDraft[] = sheetRows
        .map((row) => {
          const front = String(
            row.Front ?? row.front ?? row.Question ?? row.question ?? "",
          ).trim();

          const back = String(
            row.Back ?? row.back ?? row.Answer ?? row.answer ?? "",
          ).trim();

          return {
            id: `excel_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            front,
            back,
          };
        })
        .filter((card) => card.front && card.back);

      if (importedCards.length === 0) {
        Alert.alert(
          "No cards found",
          "Your Excel file needs columns named Front and Back (or Question and Answer).",
        );
        return;
      }

      setCards((previousCards) => {
        const currentRealCards = previousCards.filter(
          (card) => card.front.trim() || card.back.trim(),
        );
        return [...currentRealCards, ...importedCards];
      });

      Alert.alert(
        "Cards imported",
        `${importedCards.length} flashcard${
          importedCards.length === 1 ? "" : "s"
        } added successfully.`,
      );
    } catch (error) {
      console.error("Excel import error:", error);
      Alert.alert(
        "Import failed",
        "Could not read this file. Please ensure it is a valid Excel or CSV file.",
      );
    }
  };

  const finishDeck = async () => {
    const completedCards = cards.filter(
      (card) => card.front.trim().length > 0 && card.back.trim().length > 0,
    );

    const incompleteCardExists = cards.some(
      (card) =>
        (card.front.trim().length > 0 || card.back.trim().length > 0) &&
        !(card.front.trim().length > 0 && card.back.trim().length > 0),
    );

    if (incompleteCardExists) {
      Alert.alert(
        "Incomplete Cards",
        "Every card must have both a front and a back. Please fill in or delete blank entries.",
      );
      return;
    }

    if (completedCards.length === 0) {
      Alert.alert(
        "No Cards",
        "Please add at least one flashcard before saving the deck.",
      );
      return;
    }

    if (!user?.id) {
      Alert.alert("Login required", "Please log in before creating a deck.");
      return;
    }

    try {
      setIsSaving(true);
      let serverDeckId: number | string | null = null;

      // 1. Sync to remote server if authenticated
      if (token) {
        setSavingStatus("Syncing with server...");
        try {
          const remoteResult = await createRemoteDeckWithCards(
            token,
            {
              title: draft.title,
              description: draft.description,
              cover: draft.cover,
            },
            completedCards.map((card) => ({
              front: card.front.trim(),
              back: card.back.trim(),
            })),
          );
          serverDeckId = remoteResult.serverDeckId;
        } catch (apiError: any) {
          console.warn(
            "Remote sync failed, fallback to local:",
            apiError?.message,
          );
        }
      }

      // 2. Save into local Database scoped to user.id
      setSavingStatus("Saving locally...");
      const now = new Date().toISOString();
      const localCardsRecord: Record<string, StoredCard> = {};

      completedCards.forEach((card, index) => {
        const cardKey = `card_${Date.now()}_${index}`;
        localCardsRecord[cardKey] = {
          id: cardKey,
          front: card.front.trim(),
          back: card.back.trim(),
          createdAt: now,
          updatedAt: now,
          state: 0,
          stability: 0,
          difficulty: 0,
          elapsed_days: 0,
          scheduled_days: 0,
          reps: 0,
          lapses: 0,
        };
      });

      await createDeck({
        user_id: user.id,
        title: draft.title.trim(),
        description: draft.description.trim(),
        cover: draft.cover,
        cards: localCardsRecord,
        server_id: serverDeckId,
      });

      Alert.alert(
        "Deck created! 🎉",
        `"${draft.title}" is ready with ${completedCards.length} flashcard${
          completedCards.length === 1 ? "" : "s"
        }.`,
        [
          {
            text: "Great!",
            onPress: () => {
              navigation.popToTop();
            },
          },
        ],
      );
    } catch (error: any) {
      console.error("Create deck error:", error);
      Alert.alert(
        "Could not save deck",
        error?.message ||
          "Something went wrong while creating the deck. Please try again.",
      );
    } finally {
      setIsSaving(false);
      setSavingStatus("");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={moderateScale(22)}
            color={AppColors.textPrimary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Flashcards</Text>
        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Deck preview */}
        <View style={styles.deckPreview}>
          <View style={styles.previewCover}>
            {draft.cover.type === "emoji" ? (
              <Text style={styles.previewEmoji}>{draft.cover.value}</Text>
            ) : (
              <Ionicons
                name="image"
                size={moderateScale(22)}
                color={AppColors.primary}
              />
            )}
          </View>

          <View style={styles.previewTextArea}>
            <Text numberOfLines={1} style={styles.previewTitle}>
              {draft.title}
            </Text>
            <Text numberOfLines={1} style={styles.previewDescription}>
              {draft.description || "No description"}
            </Text>
          </View>

          <View style={styles.cardCountBadge}>
            <Text style={styles.cardCountText}>{validCardsCount}</Text>
            <Text style={styles.cardCountLabel}>cards</Text>
          </View>
        </View>

        <Text style={styles.pageTitle}>Create your flashcards</Text>
        <Text style={styles.pageSubtitle}>
          Add cards one by one, or import multiple cards from an Excel file.
        </Text>

        {/* Table header */}
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderText, styles.frontColumn]}>
            FRONT
          </Text>
          <Text style={[styles.tableHeaderText, styles.backColumn]}>BACK</Text>
          <View style={styles.deleteColumn} />
        </View>

        {/* Card rows */}
        <View style={styles.table}>
          {cards.map((card, index) => (
            <View
              key={card.id}
              style={[
                styles.cardRow,
                index === cards.length - 1 && styles.lastCardRow,
              ]}
            >
              <View style={[styles.cell, styles.frontColumn]}>
                <TextInput
                  value={card.front}
                  onChangeText={(value) => updateCard(card.id, "front", value)}
                  placeholder="Question / Term"
                  placeholderTextColor="#B5B1AA"
                  multiline
                  style={styles.cellInput}
                />
              </View>

              <View style={[styles.cell, styles.backColumn]}>
                <TextInput
                  value={card.back}
                  onChangeText={(value) => updateCard(card.id, "back", value)}
                  placeholder="Answer / Definition"
                  placeholderTextColor="#B5B1AA"
                  multiline
                  style={styles.cellInput}
                />
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => removeCard(card.id)}
                style={styles.deleteColumn}
              >
                <Ionicons
                  name="trash-outline"
                  size={moderateScale(17)}
                  color="#E77A7D"
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <TouchableOpacity
          onPress={addNewCard}
          activeOpacity={0.8}
          style={styles.addCardButton}
        >
          <View style={styles.plusCircle}>
            <Ionicons name="add" size={moderateScale(18)} color="#FFFFFF" />
          </View>
          <Text style={styles.addCardButtonText}>Add another card</Text>
        </TouchableOpacity>

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.orLine} />
        </View>

        <TouchableOpacity
          onPress={uploadExcel}
          activeOpacity={0.8}
          style={styles.uploadExcelButton}
        >
          <View style={styles.excelIconCircle}>
            <Ionicons
              name="document-text-outline"
              size={moderateScale(21)}
              color="#3BAA70"
            />
          </View>

          <View style={styles.uploadExcelTextArea}>
            <Text style={styles.uploadExcelTitle}>Upload Excel</Text>
            <Text style={styles.uploadExcelSubtitle}>
              Import cards from an .xlsx, .xls, or .csv file
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={moderateScale(19)}
            color={AppColors.textSecondary}
          />
        </TouchableOpacity>

        <View style={styles.excelHint}>
          <Ionicons
            name="information-circle-outline"
            size={moderateScale(16)}
            color="#8B7A49"
          />
          <Text style={styles.excelHintText}>
            Use columns named “Front” and “Back”. “Question” and “Answer” also
            work.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <TouchableOpacity
          disabled={isSaving}
          onPress={finishDeck}
          activeOpacity={0.85}
          style={[styles.finishButton, isSaving && styles.finishButtonDisabled]}
        >
          {isSaving ? (
            <>
              <ActivityIndicator color="#FFFFFF" size="small" />
              <Text style={styles.finishButtonText}>
                {savingStatus || "Saving deck..."}
              </Text>
            </>
          ) : (
            <>
              <Text style={styles.finishButtonText}>Finish</Text>
              <Ionicons
                name="checkmark"
                size={moderateScale(21)}
                color="#FFFFFF"
              />
            </>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    paddingHorizontal: scale(18),
    paddingBottom: verticalScale(25),
  },
  deckPreview: {
    padding: scale(13),
    flexDirection: "row",
    alignItems: "center",
    borderRadius: scale(17),
    backgroundColor: "#F1EBFF",
  },
  previewCover: {
    width: scale(49),
    height: scale(49),
    borderRadius: scale(16),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  previewEmoji: {
    fontSize: moderateScale(26),
  },
  previewTextArea: {
    flex: 1,
    marginLeft: scale(11),
  },
  previewTitle: {
    fontSize: moderateScale(13),
    fontWeight: "900",
    color: AppColors.textPrimary,
  },
  previewDescription: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(11),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
  cardCountBadge: {
    minWidth: scale(43),
    alignItems: "center",
  },
  cardCountText: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: AppColors.primary,
  },
  cardCountLabel: {
    marginTop: verticalScale(1),
    fontSize: moderateScale(9),
    fontWeight: "700",
    color: AppColors.textSecondary,
  },
  pageTitle: {
    marginTop: verticalScale(25),
    fontSize: moderateScale(21),
    textAlign: "center",
    color: AppColors.textPrimary,
    fontWeight: "900",
  },
  pageSubtitle: {
    marginTop: verticalScale(8),
    marginBottom: verticalScale(21),
    textAlign: "center",
    color: AppColors.textSecondary,
    fontWeight: "600",
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
  },
  tableHeader: {
    height: verticalScale(35),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(11),
    borderTopLeftRadius: scale(14),
    borderTopRightRadius: scale(14),
    backgroundColor: "#EAE4F7",
  },
  tableHeaderText: {
    fontSize: moderateScale(10),
    fontWeight: "900",
    color: "#695D7E",
  },
  frontColumn: {
    flex: 1,
  },
  backColumn: {
    flex: 1,
    marginLeft: scale(8),
  },
  deleteColumn: {
    width: scale(32),
    marginLeft: scale(4),
    alignItems: "center",
    justifyContent: "center",
  },
  table: {
    overflow: "hidden",
    borderBottomLeftRadius: scale(14),
    borderBottomRightRadius: scale(14),
    borderWidth: scale(1),
    borderTopWidth: 0,
    borderColor: "#E1DBD1",
    backgroundColor: "#FFFFFF",
  },
  cardRow: {
    minHeight: verticalScale(83),
    padding: scale(9),
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E7E1D8",
  },
  lastCardRow: {
    borderBottomWidth: 0,
  },
  cell: {
    minHeight: verticalScale(63),
    paddingHorizontal: scale(9),
    paddingVertical: verticalScale(7),
    borderRadius: scale(10),
    backgroundColor: "#FBFAF7",
  },
  cellInput: {
    flex: 1,
    fontSize: moderateScale(12),
    fontWeight: "600",
    lineHeight: moderateScale(17),
    color: AppColors.textPrimary,
    textAlignVertical: "top",
  },
  addCardButton: {
    height: verticalScale(48),
    marginTop: verticalScale(13),
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: scale(8),
    borderRadius: scale(14),
    borderWidth: scale(1.4),
    borderStyle: "dashed",
    borderColor: "#BDAEEE",
    backgroundColor: "#F8F5FF",
  },
  plusCircle: {
    width: scale(23),
    height: scale(23),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(12),
    backgroundColor: AppColors.primary,
  },
  addCardButtonText: {
    fontSize: moderateScale(13),
    fontWeight: "900",
    color: AppColors.primary,
  },
  orRow: {
    marginVertical: verticalScale(22),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(10),
  },
  orLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#DDD7CD",
  },
  orText: {
    fontSize: moderateScale(10),
    fontWeight: "800",
    color: AppColors.textSecondary,
  },
  uploadExcelButton: {
    minHeight: verticalScale(73),
    paddingHorizontal: scale(14),
    flexDirection: "row",
    alignItems: "center",
    borderRadius: scale(16),
    borderWidth: scale(1),
    borderColor: "#DCE8D7",
    backgroundColor: "#F5FBF2",
  },
  excelIconCircle: {
    width: scale(40),
    height: scale(40),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(13),
    backgroundColor: "#E0F2DB",
  },
  uploadExcelTextArea: {
    flex: 1,
    marginLeft: scale(11),
  },
  uploadExcelTitle: {
    fontSize: moderateScale(13),
    fontWeight: "900",
    color: AppColors.textPrimary,
  },
  uploadExcelSubtitle: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(10),
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
  excelHint: {
    marginTop: verticalScale(11),
    paddingHorizontal: scale(6),
    flexDirection: "row",
    alignItems: "flex-start",
    gap: scale(5),
  },
  excelHintText: {
    flex: 1,
    fontSize: moderateScale(10),
    lineHeight: moderateScale(15),
    fontWeight: "600",
    color: "#8B7A49",
  },
  bottomArea: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(24),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ECE7DE",
    backgroundColor: AppColors.background,
  },
  finishButton: {
    height: verticalScale(53),
    borderRadius: scale(15),
    backgroundColor: AppColors.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: scale(8),
  },
  finishButtonDisabled: {
    opacity: 0.7,
  },
  finishButtonText: {
    fontSize: moderateScale(15),
    fontWeight: "900",
    color: "#FFFFFF",
  },
});
