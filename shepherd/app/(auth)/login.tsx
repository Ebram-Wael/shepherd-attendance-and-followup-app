import { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../../src/lib/firebase";
import { useRouter } from "expo-router";

export default function Login() {
  const [name, setName] = useState("");
  const router = useRouter();

  const login = async () => {
    const q = query(collection(db, "servants"), where("name", "==", name));
    const snap = await getDocs(q);
    if (snap.empty) return alert("اسم غير موجود!");
    const servant = { id: snap.docs[0].id, ...snap.docs[0].data() };

    router.push({
      pathname: "/(tabs)/two",
      params: { servant: JSON.stringify(servant) },
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ color: "#D4AF37", fontSize: 24 }}>تسجيل الدخول</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="ادخل اسمك"
        placeholderTextColor="#AAAAAA"
        style={{
          borderWidth: 1,
          borderColor: "#D4AF37",
          marginVertical: 20,
          padding: 10,
          borderRadius: 8,
          color: "#EEEEEE",
        }}
      />
      <Button title="دخول" onPress={login} color="#D4AF37" />
    </View>
  );
}
