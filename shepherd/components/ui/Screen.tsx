import React from "react";
import {
  ScrollView,
  StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Colors from "@/constants/Colors";

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
}

export default function Screen({
  children,
  scroll = true,
}: Props) {
  if (scroll) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  container: {
    flexGrow: 1,
    backgroundColor: Colors.light.background,
    padding: 20,
  },
});