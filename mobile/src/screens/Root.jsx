import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { colors } from "../theme/colors";

export default function Root() {
  const user = useSelector((state) => state.user.user);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.brand}>Voisinator</Text>

        <Text style={styles.title}>Bonjour, {user?.pseudo || "voisin"} !</Text>

        <Text style={styles.subtitle}>
          Retrouvez les événements et les activités de votre quartier.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="people-outline" size={64} color={colors.primary} />
        </View>

        <Text style={styles.contentTitle}>
          Votre quartier, votre communauté.
        </Text>

        <Text style={styles.description}>
          Découvrez de nouvelles activités, partagez vos événements et
          rencontrez vos voisins.
        </Text>

        <View style={styles.badge}>
          <Ionicons name="construct-outline" size={16} color={colors.primary} />

          <Text style={styles.badgeText}>
            Cette rubrique est en cours de développement
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 24,
    gap: 12,
  },
  brand: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#252525",
  },
  subtitle: {
    fontSize: 16,
    color: "#777777",
    lineHeight: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 18,
    paddingBottom: 60,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FBEAE7",
    justifyContent: "center",
    alignItems: "center",
  },
  contentTitle: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    color: "#252525",
  },
  description: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 23,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FBEAE7",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    flexShrink: 1,
  },
});
