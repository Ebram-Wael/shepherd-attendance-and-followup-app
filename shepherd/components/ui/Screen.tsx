import React from "react";
import {
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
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

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        <SafeAreaView style={styles.safe}>
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        </SafeAreaView>

      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >

      <SafeAreaView style={styles.container}>
        {children}
      </SafeAreaView>
    </KeyboardAvoidingView>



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



