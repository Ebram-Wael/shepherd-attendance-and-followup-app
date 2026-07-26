import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import {
  Screen,
  AppLogo,
  AppCard,
  AppHeader,
  AppInput,
  AppButton,
  AppText,
} from "@/components/ui";
import { useLoginForm } from "@/hooks";
import Colors from "@/constants/Colors";

export default function LoginScreen() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    emailError,
    passwordError,
    isLoading,
    handleLogin,
    navigateToRegister,
    navigateToForgotPassword,
  } = useLoginForm();

  return (
    <Screen>
      <AppLogo />
      <AppCard>
        <AppHeader
          title="تسجيل الدخول"
          subtitle="مرحباً بعودتك! الرجاء إدخال بيانات الحساب"
        />

        {error && (
          <View style={styles.errorContainer}>
            <AppText style={styles.errorText}>{error}</AppText>
          </View>
        )}

        <AppInput
          label="البريد الإلكتروني"
          placeholder="example@domain.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={emailError || undefined}
        />

        <AppInput
          label="كلمة المرور"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={passwordError || undefined}
        />

        <TouchableOpacity
          onPress={navigateToForgotPassword}
          style={styles.forgotButton}
        >
          <AppText variant="caption" style={styles.forgotText}>
            نسيت كلمة المرور؟
          </AppText>
        </TouchableOpacity>

        <AppButton
          title="تسجيل الدخول"
          onPress={handleLogin}
          loading={isLoading}
          style={styles.loginButton}
        />

        <View style={styles.footer}>
          <AppText variant="body" style={styles.footerText}>
            ليس لديك حساب؟{" "}
          </AppText>
          <TouchableOpacity onPress={navigateToRegister}>
            <AppText style={styles.registerLink}>إنشاء حساب جديد</AppText>
          </TouchableOpacity>
        </View>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.danger,
  },
  errorText: {
    color: Colors.light.danger,
    fontSize: 14,
    textAlign: "center",
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 20,
    marginTop: -8,
  },
  forgotText: {
    color: Colors.light.primary,
    fontWeight: "600",
  },
  loginButton: {
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  footerText: {
    color: Colors.light.textSecondary,
    fontSize: 14,
  },
  registerLink: {
    color: Colors.light.primary,
    fontWeight: "700",
    fontSize: 14,
  },
});