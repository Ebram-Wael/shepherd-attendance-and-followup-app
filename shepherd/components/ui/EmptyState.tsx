import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import Colors from "@/constants/Colors";

interface Props {
  title: string;
  subtitle?: string;
}

export default function EmptyState({
  title,
  subtitle,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="folder-open-outline"
        size={70}
        color={Colors.light.placeholderText}
      />

      <Text style={styles.title}>
        {title}
      </Text>

      {subtitle && (
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  title: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: "700",
    color: Colors.light.textDark,
  },

  subtitle: {
    marginTop: 8,
    textAlign: "center",
    color: Colors.light.textSecondary,
  },
});