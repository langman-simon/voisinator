import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import Avatar from "../components/Avatar.jsx";
import InputField from "../components/InputField.jsx";
import LinkButton from "../components/LinkButton.jsx";
import RadioOption from "../components/RadioOption.jsx";
import RedButton from "../components/RedButton.jsx";
import SliderField from "../components/SliderField.jsx";
import { colors } from "../theme/colors.js";

export default function ProfilePage({ userId, navigation }) {
  const [user, setUser] = useState(null); // not yet loaded
  const [pseudo, setPseudo] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [radius, setRadius] = useState(10);

  

}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  inner: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 20,
  },
  profileRow: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  profileText: { marginLeft: 16 },
  fullName: { fontSize: 18, fontWeight: "700", color: colors.text },
  avatarLink: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
    marginTop: 4,
  },
  question: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginTop: 8,
    marginBottom: 8,
  },
  cityField: { marginTop: 12 },
  sliderWrapper: { marginTop: 12 },
  error: { color: "#B00020", fontSize: 14, marginBottom: 8 },
  success: { color: "#2E7D32", fontSize: 14, marginBottom: 8 },
});