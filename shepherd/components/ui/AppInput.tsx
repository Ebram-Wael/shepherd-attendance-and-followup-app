import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import Colors from "@/constants/Colors";

interface Props extends TextInputProps {
  label?: string;
  error?: string;
}

export default function AppInput({
  label,
  error,
  secureTextEntry,
  ...props
}: Props) {
  const [hide, setHide] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>{label}</Text>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholderTextColor={Colors.light.placeholderText}
          secureTextEntry={hide}
          {...props}
        />

        {secureTextEntry && (
          <Pressable onPress={() => setHide(!hide)}>
            <Ionicons
              name={
                hide ? "eye-off-outline" : "eye-outline"
              }
              size={22}
              color={Colors.light.textSecondary}
            />
          </Pressable>
        )}
      </View>

      {!!error && (
        <Text style={styles.error}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: Colors.light.textPrimary,
  },

  inputContainer: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: 15,
    backgroundColor: Colors.light.white,
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.textDark,
  },

  error: {
    marginTop: 6,
    color: Colors.light.danger,
  },
});