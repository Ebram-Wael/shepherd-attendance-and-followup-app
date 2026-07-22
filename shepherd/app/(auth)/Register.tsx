import { AppButton, AppHeader, AppInput, AppCard, AppLogo , Screen} from "@/components/ui";

export default function RegisterScreen() {
  return (
    <Screen>
      <AppLogo></AppLogo>
      <AppCard>
        <AppHeader title="Register" subtitle="Create a new account" />
        <AppInput placeholder="Email" />
        <AppInput placeholder="Name" />
        <AppInput placeholder="Password" secureTextEntry />
        <AppButton title="Register" onPress={() => {}} />
      </AppCard>
    </Screen>
  );
}