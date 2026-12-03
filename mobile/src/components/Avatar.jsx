import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function Avatar({ name = "", size = 72 }) {
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.35 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: "#FBE9E6",
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: colors.primary, fontWeight: "700" },
});
