import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { classesService } from "@/services/classes.service";
import { Tables } from "@/src/types/database";

export function useRegisterForm() {
  const { signUp } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [classId, setClassId] = useState<string | null>(null);

  const [availableClasses, setAvailableClasses] = useState<Tables<"classes">[]>([]);
  const [isLoadingClasses, setIsLoadingClasses] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchClasses = async () => {
      setIsLoadingClasses(true);
      try {
        const { supabase } = await import("@/src/lib/supabase");
        const { data, error: fetchErr } = await supabase
          .from("classes")
          .select("*")
          .order("stage_order");
        if (!fetchErr && data && isMounted) {
          setAvailableClasses(data);
        }
      } catch (err) {
        console.error("Error loading classes for registration:", err);
      } finally {
        if (isMounted) setIsLoadingClasses(false);
      }
    };
    fetchClasses();
    return () => {
      isMounted = false;
    };
  }, []);

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    setError(null);

    if (!fullName.trim()) {
      newErrors.fullName = "الاسم بالكامل مطلوب";
    }

    if (!email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      newErrors.email = "البريد الإلكتروني غير صالحة صيغته";
    }

    if (!password) {
      newErrors.password = "كلمة المرور مطلوبة";
    } else if (password.length < 6) {
      newErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "كلمات المرور غير متطابقة";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setIsLoading(true);
    setError(null);

    try {
      const res = await signUp(
        email.trim(),
        password,
        fullName.trim(),
        phone.trim(),
        gender,
        classId
      );

      if (res.success) {
        router.replace("/(tabs)");
      } else {
        setError(res.error || "فشل إنشاء الحساب. يرجى محاولة وقت آخر.");
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع أثناء التسجيل.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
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
    navigateToLogin: () => router.push("/(auth)/Login"),
  };
}
