const COLORS = {
  primary: "#1D9E75",        // الأخضر الأساسي
  secondary: "#6366F1",      // البنفسجي للبيانات الثانوية
  success: "#10B981",        // للحضور وعلامات الصح
  warning: "#F59E0B",        // للتنبيهات والنسب المتوسطة
  danger: "#EF4444",         // للغياب والأخطاء
  textPrimary: "#1F2937",    // النص الأساسي
  textSecondary: "#6B7280",  // النص الثانوي
  textDark: "#111827",       // للنصوص الغامقة جداً
  placeholderText: "#9CA3AF",// للنصوص التوضيحية
  background: "#F9FAFB",     // خلفية التطبيق العامة
  cardBackground: "#FFFFFF", // خلفية الكروت
  inputBackground: "#FFFFFF",// خلفية حقول الإدخال
  border: "#E5E7EB",         // حدود العناصر
  white: "#FFFFFF",
  black: "#000000",
};

const tintColorLight = '#1D9E75';
const tintColorDark = '#fff';

export default {
  light: {
    ...COLORS,
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
  },
  dark: {
    ...COLORS,
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
  },
};