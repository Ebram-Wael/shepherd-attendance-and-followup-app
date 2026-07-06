import * as React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { theme } from "../src/lib/theme";
import { StatusBar } from "expo-status-bar";

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="light" />
    </PaperProvider>
  );
}
