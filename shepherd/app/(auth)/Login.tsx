import { AppButton, AppHeader, AppInput, AppCard, AppLogo , Screen} from "@/components/ui";

import { useState, useEffect } from "react";

import { useAuth } from "@/context/AuthContext";

import { useRouter } from "expo-router";
import Colors from "@/constants/Colors";


export default function LoginScreen() {

  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = () => {
    login(email, password)
      .then(() => {
        router.replace("/(tabs)");
      })
      .catch((error) => {
        console.error("Login failed:", error);
      });
  }

  return (
    <Screen>
      <AppLogo></AppLogo>
      <AppCard>
        <AppHeader title="Login" subtitle="Welcome back!" />
        <AppInput placeholder="Email" value={email} onChangeText={setEmail} />
        <AppInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <AppButton title="Login" onPress={handleLogin} />
        <AppButton style={{ marginTop: 10 , backgroundColor: Colors.light.warning}} title="Register" onPress={() => router.push("/(auth)/Register")} />
      </AppCard>
    </Screen>
  );
}