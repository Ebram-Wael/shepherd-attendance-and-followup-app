import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Colors from "@/constants/Colors";

export default function AppLogo() {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Ionicons
          name="people"
          size={42}
          color="#fff"
        />
      </View>

      <Text style={styles.title}>
        Shepherd
      </Text>

      <Text style={styles.subtitle}>
        Attendance & Follow-up
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 40,
  },

  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.primary,
    marginBottom: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: Colors.light.textDark,
  },

  subtitle: {
    marginTop: 4,
    color: Colors.light.textSecondary,
  },
});