import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
} from "react-native";

import Colors from "@/constants/Colors";

interface Props extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
  variant?: "primary" | "outline" | "danger";
}

export default function AppButton({
  title,
  loading = false,
  variant = "primary",
  style,
  disabled,
  ...props
}: Props) {
  const background =
    variant === "primary"
      ? Colors.light.primary
      : variant === "danger"
      ? Colors.light.danger
      : "transparent";

  const borderColor =
    variant === "outline"
      ? Colors.light.primary
      : background;

  const textColor =
    variant === "outline"
      ? Colors.light.primary
      : "#fff";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={loading || disabled}
      style={[
        styles.button,
        {
          backgroundColor: background,
          borderColor,
        },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
  },

  text: {
    fontSize: 16,
    fontWeight: "700",
  },
});