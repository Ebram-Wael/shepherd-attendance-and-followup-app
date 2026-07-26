import { useState } from "react";
import { useRouter } from "expo-router";
import { authService } from "@/services/auth.service";

export function useForgotPasswordForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    setEmailError(null);
    setError(null);
    setSuccessMessage(null);

    if (!email.trim()) {
      setEmailError("البريد الإلكتروني مطلوب");
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setEmailError("البريد الإلكتروني غير صالحة صيغته");
      return false;
    }
    return true;
  };

  const handleResetPassword = async () => {
    if (!validate()) return;

    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await authService.resetPassword(email.trim());
      setSuccessMessage("تم إرسال رابط إعادة ضبط كلمة المرور إلى بريدك الإلكتروني.");
    } catch (err: any) {
      setError(err.message || "حدث خطأ أثناء إرسال رابط إعادة الضبط.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    error,
    emailError,
    successMessage,
    isLoading,
    handleResetPassword,
    navigateToLogin: () => router.push("/(auth)/Login"),
  };
}
