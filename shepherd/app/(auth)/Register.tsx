import React from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import {
  Screen,
  AppLogo,
  AppCard,
  AppHeader,
  AppInput,
  AppButton,
  AppText,
} from "@/components/ui";
import { useRegisterForm } from "@/hooks";
import Colors from "@/constants/Colors";

export default function RegisterScreen() {
  const {
    fullName,
    setFullName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    gender,
    setGender,
    classId,
    setClassId,
    availableClasses,
    isLoadingClasses,
    error,
    errors,
    isLoading,
    handleRegister,
    navigateToLogin,
  } = useRegisterForm();

  return (
    <Screen>
      <AppLogo />
      <AppCard>
        <AppHeader
          title="إنشاء حساب جديد"
          subtitle="أدخل البيانات المطلوبة للانضمام"
          showBack
        />

        {error && (
          <View style={styles.errorContainer}>
            <AppText style={styles.errorText}>{error}</AppText>
          </View>
        )}

        <AppInput
          label="الاسم بالكامل"
          placeholder="مثال: بيشوي عماد"
          value={fullName}
          onChangeText={setFullName}
          error={errors.fullName}
        />

        <AppInput
          label="البريد الإلكتروني"
          placeholder="example@domain.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />

        <AppInput
          label="رقم الهاتف"
          placeholder="01234567890"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          error={errors.phone}
        />

        <View style={styles.sectionContainer}>
          <AppText style={styles.sectionLabel}>النوع</AppText>
          <View style={styles.genderRow}>
            <TouchableOpacity
              style={[
                styles.genderOption,
                gender === "male" && styles.genderOptionSelected,
              ]}
              onPress={() => setGender("male")}
            >
              <AppText
                style={[
                  styles.genderOptionText,
                  gender === "male" && styles.genderOptionTextSelected,
                ]}
              >
                ذكر
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderOption,
                gender === "female" && styles.genderOptionSelected,
              ]}
              onPress={() => setGender("female")}
            >
              <AppText
                style={[
                  styles.genderOptionText,
                  gender === "female" && styles.genderOptionTextSelected,
                ]}
              >
                أنثى
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        {availableClasses.length > 0 && (
          <View style={styles.sectionContainer}>
            <AppText style={styles.sectionLabel}>الفصل (اختياري)</AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.classesScroll}
            >
              <TouchableOpacity
                style={[
                  styles.classChip,
                  classId === null && styles.classChipSelected,
                ]}
                onPress={() => setClassId(null)}
              >
                <AppText
                  style={[
                    styles.classChipText,
                    classId === null && styles.classChipTextSelected,
                  ]}
                >
                  بدون فصل
                </AppText>
              </TouchableOpacity>
              {availableClasses.map((cls) => (
                <TouchableOpacity
                  key={cls.id}
                  style={[
                    styles.classChip,
                    classId === cls.id && styles.classChipSelected,
                  ]}
                  onPress={() => setClassId(cls.id)}
                >
                  <AppText
                    style={[
                      styles.classChipText,
                      classId === cls.id && styles.classChipTextSelected,
                    ]}
                  >
                    {cls.name}
                  </AppText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <AppInput
          label="كلمة المرور"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <AppInput
          label="تأكيد كلمة المرور"
          placeholder="••••••••"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          error={errors.confirmPassword}
        />

        <AppButton
          title="إنشاء حساب"
          onPress={handleRegister}
          loading={isLoading}
          style={styles.registerButton}
        />

        <View style={styles.footer}>
          <AppText variant="body" style={styles.footerText}>
            لديك حساب بالفعل؟{" "}
          </AppText>
          <TouchableOpacity onPress={navigateToLogin}>
            <AppText style={styles.loginLink}>تسجيل الدخول</AppText>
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
  sectionContainer: {
    marginBottom: 18,
  },
  sectionLabel: {
    marginBottom: 8,
    fontWeight: "600",
    color: Colors.light.textPrimary,
  },
  genderRow: {
    flexDirection: "row",
    gap: 12,
  },
  genderOption: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.white,
  },
  genderOptionSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + "15",
  },
  genderOptionText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.light.textSecondary,
  },
  genderOptionTextSelected: {
    color: Colors.light.primary,
  },
  classesScroll: {
    gap: 8,
    paddingVertical: 4,
  },
  classChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
    backgroundColor: Colors.light.white,
  },
  classChipSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary,
  },
  classChipText: {
    fontSize: 14,
    color: Colors.light.textDark,
  },
  classChipTextSelected: {
    color: Colors.light.white,
    fontWeight: "600",
  },
  registerButton: {
    marginTop: 8,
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
  loginLink: {
    color: Colors.light.primary,
    fontWeight: "700",
    fontSize: 14,
  },
});