import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import AppButton from "./AppButton";

import Colors from "@/constants/Colors";

interface Props {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = "Something went wrong",
  message = "Please try again.",
  onRetry,
}: Props) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="alert-circle-outline"
        size={72}
        color={Colors.light.danger}
      />

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      {onRetry && (
        <AppButton
          title="Try Again"
          onPress={onRetry}
          style={{
            marginTop: 24,
            width: "100%",
          }}
        />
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
    fontSize: 22,
    fontWeight: "700",
    marginTop: 20,
    color: Colors.light.textDark,
  },

  message: {
    marginTop: 8,
    textAlign: "center",
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
});