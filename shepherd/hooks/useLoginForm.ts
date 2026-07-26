import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "@/context/AuthContext";

export function useLoginForm() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    let isValid = true;
    setEmailError(null);
    setPasswordError(null);
    setError(null);

    if (!email.trim()) {
      setEmailError("البريد الإلكتروني مطلوب");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setEmailError("البريد الإلكتروني غير صالحة صيغته");
      isValid = false;
    }

    if (!password) {
      setPasswordError("كلمة المرور مطلوبة");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await login(email.trim(), password);

      if (res.success) {
        router.replace("/(tabs)");
      } else {
        setError(res.error || "فشل تسجيل الدخول. يرجى التحقق من البيانات.");
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء تسجيل الدخول.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    emailError,
    passwordError,
    isLoading,
    handleLogin,
    navigateToRegister: () => router.push("/(auth)/Register"),
    navigateToForgotPassword: () => router.push("/(auth)/ForgotPassword" as any),
  };
}
