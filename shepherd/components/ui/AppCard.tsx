import React from "react";
import { View, StyleSheet, ViewProps } from "react-native";
import Colors from "@/constants/Colors";

interface Props extends ViewProps {
  children: React.ReactNode;
}

export default function AppCard({
  children,
  style,
  ...props
}: Props) {
  return (
    <View style={[styles.card, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 3,
  },
});