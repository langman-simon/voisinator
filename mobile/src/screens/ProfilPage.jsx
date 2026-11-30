import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { Inputfield } from "../components/InputField";

export default function ProfilPage() {
  const [pseudo, setPseudo] = useState("");
  const [firstName, setFirstName] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [searchRadiusKm, setSearchRadiusKm] = useState(0);

  return <SafeAreaView style={styles.container}></SafeAreaView>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 48 },
  header: { marginBottom: 40 },
  title: { fontSize: 36, fontWeight: "700", color: colors.primary },
  subtitle: { fontSize: 16, color: colors.subtitle, marginTop: 4 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 16,
  },
  buttonPressed: { opacity: 0.85 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  link: { alignItems: "center", marginTop: 20 },
  linkText: { color: colors.primary, fontSize: 15, fontWeight: "600" },
});
