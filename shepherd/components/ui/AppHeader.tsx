import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";
import Colors from "@/constants/Colors";

interface Props {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export default function AppHeader({
  title,
  subtitle,
  showBack = false,
}: Props) {
  return (
    <View style={styles.container}>
      {showBack && (
        <Pressable
          style={styles.back}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={Colors.light.textDark}
          />
        </Pressable>
      )}

      <View>
        <Text style={styles.title}>
          {title}
        </Text>

        {subtitle && (
          <Text style={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },

  back: {
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.light.textDark,
  },

  subtitle: {
    marginTop: 6,
    color: Colors.light.textSecondary,
    fontSize: 15,
  },
});