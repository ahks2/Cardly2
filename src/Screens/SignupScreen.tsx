import React, { useState } from "react";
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
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { AppColors } from "../Constant/Colors";
import { useAuth } from "../Context/AuthContext";

const API_SIGNUP_URL = "https://cardly.webwaki.ir/api/auth/signup.php";

type SignupScreenProps = {
  onSuccess?: () => void;
  onNavigateToLogin?: () => void;
  onBack?: () => void;
};

export default function SignupScreen({
  onSuccess,
  onNavigateToLogin,
  onBack,
}: SignupScreenProps) {
  const { signIn } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      Alert.alert("Required Fields", "Please complete all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Weak Password", "Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 15000);

    try {
      const response = await fetch(API_SIGNUP_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password,
        }),
        signal: controller.signal,
      });

      const rawText = await response.text();
      let resData: any;

      try {
        resData = JSON.parse(rawText);
      } catch {
        throw new Error(
          `Server returned invalid JSON. HTTP ${response.status}.`,
        );
      }

      if (!response.ok || !resData.success) {
        Alert.alert(
          "Registration Failed",
          resData.message || `Server error: ${response.status}`,
        );
        return;
      }

      const accessToken = resData?.data?.access_token;
      const user = resData?.data?.user;

      if (!accessToken || !user) {
        throw new Error("Missing access token or user profile from response.");
      }

      await signIn(accessToken, user);
      onSuccess?.();
    } catch (error: any) {
      if (error?.name === "AbortError") {
        Alert.alert(
          "Request Timeout",
          "The server did not respond within 15 seconds. Please try again.",
        );
      } else {
        Alert.alert(
          "Signup Error",
          error?.message || "Could not connect to the server.",
        );
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER / BACK IF APPLICABLE */}
        {onBack && (
          <View style={styles.topHeader}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <Ionicons
                name="arrow-back"
                size={moderateScale(22)}
                color={AppColors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.mascotContainer}>
          <View style={styles.mascotCircle}>
            <Text style={styles.mascotEmoji}>🌸</Text>
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join Cardly and start learning smarter
          </Text>
        </View>

        <View style={styles.card}>
          {/* Full Name */}
          <Text style={styles.inputLabel}>Full Name</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="person-outline"
              size={moderateScale(18)}
              color={AppColors.textSecondary}
            />
            <TextInput
              style={styles.textInput}
              placeholder="Alex Johnson"
              placeholderTextColor={AppColors.textSecondary}
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Email Address */}
          <Text style={[styles.inputLabel, { marginTop: verticalScale(14) }]}>
            Email Address
          </Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={moderateScale(18)}
              color={AppColors.textSecondary}
            />
            <TextInput
              style={styles.textInput}
              placeholder="name@email.com"
              placeholderTextColor={AppColors.textSecondary}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />
          </View>

          {/* Password */}
          <Text style={[styles.inputLabel, { marginTop: verticalScale(14) }]}>
            Password (Min. 8 chars)
          </Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={moderateScale(18)}
              color={AppColors.textSecondary}
            />
            <TextInput
              style={styles.textInput}
              placeholder="••••••••"
              placeholderTextColor={AppColors.textSecondary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity
            style={styles.signupButton}
            onPress={handleSignup}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.signupButtonText}>Create Account</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onNavigateToLogin}>
            <Text style={styles.footerLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.background },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(30),
    alignItems: "center",
  },
  topHeader: {
    width: "100%",
    alignItems: "flex-start",
    marginBottom: verticalScale(10),
  },
  backButton: { padding: scale(4) },
  mascotContainer: { alignItems: "center", marginBottom: verticalScale(28) },
  mascotCircle: {
    width: scale(72),
    height: scale(72),
    borderRadius: scale(36),
    backgroundColor: "#FCEBE3",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(14),
  },
  mascotEmoji: { fontSize: moderateScale(36) },
  title: {
    fontSize: moderateScale(22),
    fontWeight: "800",
    color: AppColors.textPrimary,
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: AppColors.textSecondary,
    marginTop: verticalScale(4),
  },
  card: {
    width: "100%",
    backgroundColor: AppColors.surface,
    padding: scale(18),
    borderRadius: scale(20),
    borderWidth: 1,
    borderColor: AppColors.borderSoft,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.04,
    shadowRadius: scale(8),
    elevation: 2,
  },
  inputLabel: {
    fontSize: moderateScale(12),
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: verticalScale(6),
  },
  inputContainer: {
    height: verticalScale(44),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: scale(12),
    borderRadius: scale(12),
    backgroundColor: AppColors.background,
    borderWidth: 1,
    borderColor: AppColors.borderSoft,
  },
  textInput: {
    flex: 1,
    marginLeft: scale(8),
    fontSize: moderateScale(13),
    color: AppColors.textPrimary,
  },
  signupButton: {
    height: verticalScale(46),
    backgroundColor: AppColors.primary,
    borderRadius: scale(14),
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(22),
  },
  signupButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(14),
    fontWeight: "800",
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(24),
  },
  footerText: { fontSize: moderateScale(13), color: AppColors.textSecondary },
  footerLink: {
    fontSize: moderateScale(13),
    fontWeight: "800",
    color: AppColors.primary,
  },
});
