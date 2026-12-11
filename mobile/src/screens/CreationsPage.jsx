import { useCallback, useState } from "react";
import {
  ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, TextInput, ToastAndroid, View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import PublicationCard from "../components/PublicationCard";
import { getMyPublications, deletePublication } from "../services/publicationService";
import { useDraft } from "../context/PublicationDraftContext";
import { colors } from "../theme/colors";

export default function CreationsPage({ navigation }) {
  const [search, setSearch] = useState("");
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { updateDraft } = useDraft();

  const load = useCallback(async () => {
    try {
      const data = await getMyPublications({ search });
      setPublications(data);
      setError(null);
    } catch (e) {
      setError(e.response?.data?.message || e.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(load, 300);
      return () => clearTimeout(timer);
    }, [load])
  );

  function handleEdit(publication) {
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

  function handleDelete(publication) {
    Alert.alert("Supprimer", "Voulez-vous vraiment supprimer cette publication ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            await deletePublication(publication.id);
            ToastAndroid.show("Publication supprimée", ToastAndroid.SHORT);
            await load();
          } catch (e) {
            Alert.alert("Erreur", e.response?.data?.message || e.message);
          }
        },
      },
    ]);
  }

  const header = (
    <View>
      <Text style={styles.title}>Mes créations</Text>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={colors.text} />
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Rechercher par mot-clé"
          placeholderTextColor={colors.placeholder}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={publications}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <PublicationCard
            publication={item}
            onPress={() => navigation.navigate("PublicationDetail", { publicationId: item.id })}
          >
            <View style={styles.actions}>
              <Pressable style={[styles.button, styles.editButton]} onPress={() => handleEdit(item)}>
                <Text style={styles.editText}>Modifier</Text>
              </Pressable>
              <Pressable style={[styles.button, styles.deleteButton]} onPress={() => handleDelete(item)}>
                <Text style={styles.deleteText}>Supprimer</Text>
              </Pressable>
            </View>
          </PublicationCard>
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator style={styles.loader} color={colors.primary} />
          ) : (
            <Text style={styles.empty}>
              {error || "Tu n'as encore créé aucun événement."}
            </Text>
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: "700", color: colors.text, marginBottom: 16 },
  searchBar: {
    flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 20,
    backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: 14, height: 48,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  actions: { flexDirection: "row", gap: 12, marginTop: 16 },
  button: { flex: 1, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  editButton: { backgroundColor: colors.primary },
  editText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600" },
  deleteButton: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: colors.border },
  deleteText: { color: colors.text, fontSize: 15, fontWeight: "600" },
  loader: { marginTop: 40 },
  empty: { textAlign: "center", color: colors.subtitle, marginTop: 40 },
});