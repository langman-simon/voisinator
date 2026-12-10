import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View, ToastAndroid } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../components/ScreenHeader";
import RedButton from "../components/RedButton";
import { useDraft } from "../context/PublicationDraftContext";
import { addPublication, updatePublication } from "../services/publicationService";
import { formatDateTime } from "../services/dateService";
import { colors } from "../theme/colors";
import { useEffect, useState } from "react";
import { getMe } from "../services/userService"
import { imageUrl } from "../services/imageUrl";

//Made by AI

export default function PublicationPreviewPage({ navigation }) {
  const { draft, resetDraft } = useDraft();
  const [loading, setLoading] = useState(false);
  const photo = imageUrl(draft.photos?.[0]);
  const [user, setUser] = useState(null);
  const isEdit = !!draft.editingId;

  useEffect(() => {
    getMe().then(setUser).catch(() => {});
  }, []);

  async function handlePublish() {
    setLoading(true);
    try {
     if (isEdit) {
      const id = draft.editingId;
      await updatePublication(id, draft);
      ToastAndroid.show("Modifications enregistrées", ToastAndroid.SHORT);
      resetDraft();
      navigation.reset({
        index: 0,
        routes: [{ name: "PublicationDetail", params: { publicationId: id } }],
      });
    } else {
      const publication = await addPublication(draft);
      navigation.reset({
        index: 0,
        routes: [{ name: "PublicationSuccess", params: { publicationId: publication.id } }],
      });
    }
    } catch (e) {
      const message =
        e.response?.status === 404
          ? "Adresse introuvable, vérifiez-la."
          : e.response?.data?.message || e.message;
      Alert.alert("Erreur", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Aperçu de votre publication" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Ionicons name="alert-circle-outline" size={28} color={colors.warning} />
          <Text style={styles.bannerText}>
            Voici comment votre publication apparaîtra pour vos voisins.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={22} color={colors.placeholder} />
            </View>
            <View style={styles.author}>
              <Text style={styles.authorName}>
                {user ? `${user.pseudo}` : "..."}
              </Text>
              <Text style={styles.authorRole}>Organisateur • Voisin</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {(draft.categoryLabel || "Événement").toUpperCase()}
              </Text>
            </View>
          </View>

          {photo && <Image source={{ uri: photo }} style={styles.cover} />}

          <Text style={styles.title}>{draft.title}</Text>
          {!!draft.description && <Text style={styles.description}>{draft.description}</Text>}

          <View style={styles.separator} />

          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={colors.text} />
            <Text style={styles.infoText}>{formatDateTime(draft.startDate)}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={20} color={colors.text} />
            <Text style={styles.infoText}>{draft.address}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.secondaryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.secondaryText}>Modifier</Text>
          </Pressable>
          <View style={styles.primary}>
            <RedButton title="Publier maintenant" onPress={handlePublish} loading={loading} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  banner: {
    flexDirection: "row", alignItems: "center", gap: 12,
    backgroundColor: colors.warningBg, borderColor: colors.warning, borderWidth: 1,
    borderRadius: 16, padding: 14, marginBottom: 16,
  },
  bannerText: { flex: 1, color: colors.warning, fontSize: 14 },
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 24, padding: 16,
    borderWidth: 1, borderColor: colors.border,
  },
  cardTop: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatar: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.border,
    alignItems: "center", justifyContent: "center",
  },
  author: { flex: 1, marginLeft: 10 },
  authorName: { fontSize: 16, fontWeight: "600", color: colors.text },
  authorRole: { fontSize: 13, color: colors.subtitle },
  badge: { backgroundColor: colors.badgeBg, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { color: colors.primary, fontSize: 11, fontWeight: "700" },
  cover: { width: "100%", height: 170, borderRadius: 16, marginBottom: 14 },
  title: { fontSize: 22, fontWeight: "700", color: colors.text, marginBottom: 8 },
  description: { fontSize: 15, color: colors.subtitle, lineHeight: 22 },
  separator: { height: 1, backgroundColor: colors.border, marginVertical: 14 },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 8 },
  infoText: { flex: 1, fontSize: 15, color: colors.text },
  actions: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 20 },
  secondaryButton: {
    paddingHorizontal: 22, height: 52, borderRadius: 26, backgroundColor: "#FFFFFF",
    borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center",
  },
  secondaryText: { fontSize: 16, fontWeight: "600", color: colors.text },
  primary: { flex: 1 },
});