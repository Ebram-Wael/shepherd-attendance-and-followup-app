
import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";
import Colors from "@/constants/Colors";

interface Props extends TextProps {
  variant?:
    | "h1"
    | "h2"
    | "h3"
    | "body"
    | "caption";
}

export default function AppText({
  variant = "body",
  style,
  ...props
}: Props) {
  return (
    <Text
      {...props}
      style={[
        styles.base,
        styles[variant],
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    color: Colors.light.textDark,
  },

  h1: {
    fontSize: 32,
    fontWeight: "700",
  },

  h2: {
    fontSize: 24,
    fontWeight: "700",
  },

  h3: {
    fontSize: 20,
    fontWeight: "600",
  },

  body: {
    fontSize: 16,
  },

  caption: {
    fontSize: 13,
    color: Colors.light.textSecondary,
  },
});