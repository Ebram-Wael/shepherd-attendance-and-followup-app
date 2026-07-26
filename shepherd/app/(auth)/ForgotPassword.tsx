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
import { useForgotPasswordForm } from "@/hooks";
import Colors from "@/constants/Colors";

export default function ForgotPasswordScreen() {
  const {
    email,
    setEmail,
    error,
    emailError,
    successMessage,
    isLoading,
    handleResetPassword,
    navigateToLogin,
  } = useForgotPasswordForm();

  return (
    <Screen>
      <AppLogo />
      <AppCard>
        <AppHeader
          title="نسيت كلمة المرور"
          subtitle="أدخل بريدك الإلكتروني لإرسال رابط إعادة الضبط"
          showBack
        />

        {error && (
          <View style={styles.errorContainer}>
            <AppText style={styles.errorText}>{error}</AppText>
          </View>
        )}

        {successMessage && (
          <View style={styles.successContainer}>
            <AppText style={styles.successText}>{successMessage}</AppText>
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

        <AppButton
          title="إرسال رابط الإعادة"
          onPress={handleResetPassword}
          loading={isLoading}
          style={styles.submitButton}
        />

        <View style={styles.footer}>
          <TouchableOpacity onPress={navigateToLogin}>
            <AppText style={styles.loginLink}>العودة لتسجيل الدخول</AppText>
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
  successContainer: {
    backgroundColor: "#D1FAE5",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.success,
  },
  successText: {
    color: Colors.light.success,
    fontSize: 14,
    textAlign: "center",
  },
  submitButton: {
    marginTop: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  loginLink: {
    color: Colors.light.primary,
    fontWeight: "700",
    fontSize: 14,
  },
});
