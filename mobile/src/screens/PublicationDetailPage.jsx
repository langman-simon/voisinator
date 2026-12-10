import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, View, ToastAndroid } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ScreenHeader from "../components/ScreenHeader";
import RedButton from "../components/RedButton";
import LinkButton from "../components/LinkButton";
import { getPublicationById, deletePublication } from "../services/publicationService";
import { getMe } from "../services/userService";
import { formatDateTime } from "../services/dateService";
import { colors } from "../theme/colors";
import { useDraft } from "../context/PublicationDraftContext";
import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { imageUrl } from "../services/imageUrl";

export default function PublicationDetailPage({ navigation, route }) {
  const { publicationId } = route.params;
  const [publication, setPublication] = useState(null);
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);
  const { updateDraft, resetDraft } = useDraft();

  useFocusEffect(useCallback(() => { resetDraft(); }, []));
  
  useEffect(() => {
    async function load() {
      try {
        const [pub, user] = await Promise.all([getPublicationById(publicationId), getMe()]);
        setPublication(pub);
        setMe(user);
      } catch (e) {
        setError(e.response?.data?.message || e.message);
      }
    }
    load();
  }, [publicationId]);

  function handleEdit() {
    updateDraft({
        editingId: publication.id,
        title: publication.title,
        description: publication.description ?? "",
        startDate: new Date(publication.event_start_at),
        endDate: new Date(publication.event_end_at),
        address: publication.event_address,
        maxParticipants: String(publication.max_participants),
        categoryId: publication.category_id,
        categoryLabel: publication.category_label,
        photos: publication.cover_image ? [publication.cover_image] : [],
    });
    navigation.navigate("CreatePublicationPage1");
    }

  function handleDelete() {
    Alert.alert("Supprimer", "Voulez-vous vraiment supprimer cette publication ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            await deletePublication(publicationId);
            ToastAndroid.show("Publication supprimée", ToastAndroid.SHORT);
            navigation.reset({ index: 0, routes: [{ name: "CreatePublicationPage1" }] });
          } catch (e) {
            Alert.alert("Erreur", e.response?.data?.message || e.message);
          }
        },
      },
    ]);
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Détail" onBack={() => navigation.goBack()} />
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    );
  }

  if (!publication) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={styles.loader} color={colors.primary} />
      </SafeAreaView>
    );
  }

  const isOwner = me && me.id === publication.user_id;
  const coverUri = imageUrl(publication.cover_image);

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Détail" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {coverUri && <Image source={{ uri: coverUri }} style={styles.cover} />}

        <Text style={styles.category}>{publication.category_label || "Événement"}</Text>
        <Text style={styles.title}>{publication.title}</Text>
        <Text style={styles.date}>{formatDateTime(new Date(publication.event_start_at))}</Text>

        <Text style={styles.participants}>
          {publication.nb_participations} / {publication.max_participants} participants
        </Text>

        {!!publication.description && (
          <Text style={styles.description}>{publication.description}</Text>
        )}

        {isOwner && (
          <View style={styles.actions}>
            <RedButton title="Modifier" onPress={handleEdit} />
            <LinkButton title="Supprimer" onPress={handleDelete} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingBottom: 24 },
  loader: { marginTop: 80 },
  error: { color: colors.error, textAlign: "center", marginTop: 40, paddingHorizontal: 24 },
  cover: { width: "100%", height: 200, borderRadius: 24, marginBottom: 16 },
  category: { color: colors.primary, fontSize: 14, fontWeight: "600" },
  title: { fontSize: 26, fontWeight: "700", color: colors.text, marginTop: 4 },
  date: { fontSize: 15, color: colors.text, marginTop: 20 },
  participants: { color: colors.success, fontSize: 15, fontWeight: "600", marginTop: 20 },
  description: { fontSize: 15, color: colors.subtitle, lineHeight: 22, marginTop: 14 },
  actions: { marginTop: 28 },
});