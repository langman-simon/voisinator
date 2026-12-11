import SliderField from "../components/SliderField";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import PublicationCard from "../components/PublicationCard";
import { explorePublications } from "../services/publicationService";
import { getCategories } from "../services/categoryService";
import { getMe } from "../services/userService";
import { colors } from "../theme/colors";

export default function ExplorerPage({ navigation }) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [radius, setRadius] = useState(null);
  const [sliderValue, setSliderValue] = useState(10);
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function init() {
      try {
        const [cats, me] = await Promise.all([getCategories(), getMe()]);
        const defaultRadius = Math.min(50, Math.max(1, me.search_radius_km));
        setCategories(cats);
        setRadius(defaultRadius);
        setSliderValue(defaultRadius);
      } catch (e) {
        setError("INIT : " + e.message);
        //setError(e.response?.data?.message || e.message);
        setLoading(false);
      }
    }
    init();
  }, []);

  useEffect(() => {
    if (radius === null) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await explorePublications({ radiusKm: radius, search, categoryId });
        setPublications(data);
        setError(null);
      } catch (e) {
        setError("FETCH : " + e.message);
        //setError(e.response?.data?.message || e.message);
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [radius, search, categoryId]);

  const header = (
    <View>
      <Text style={styles.title}>Explorer</Text>

      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={colors.text} />
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Rechercher par nom"
          placeholderTextColor={colors.placeholder}
        />
      </View>

      <View style={styles.chips}>
        <Chip label="Toutes" active={categoryId === null} onPress={() => setCategoryId(null)} />
        {categories.map((c) => (
          <Chip
            key={c.id}
            label={c.label}
            active={categoryId === c.id}
            onPress={() => setCategoryId(c.id)}
          />
        ))}
      </View>

      <SliderField
        label="Rayon de recherche"
        startValue={sliderValue}
        onValueChange={setSliderValue}
        onSlidingComplete={setRadius}
        min={1}
        max={50}
      />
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
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator style={styles.loader} color={colors.primary} />
          ) : (
            <Text style={styles.empty}>
              {error || "Aucun événement dans votre rayon de recherche."}
            </Text>
          )
        }
      />
    </SafeAreaView>
  );
}

function Chip({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  title: { fontSize: 28, fontWeight: "700", color: colors.text, marginBottom: 16 },
  searchBar: {
    flexDirection: "row", alignItems: "center", gap: 10,
    backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: colors.border,
    paddingHorizontal: 14, height: 48,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  chip: {
    paddingHorizontal: 16, height: 38, borderRadius: 19, backgroundColor: "#FFFFFF",
    borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center",
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 14, fontWeight: "600", color: colors.text },
  chipTextActive: { color: "#FFFFFF" },
  loader: { marginTop: 40 },
  empty: { textAlign: "center", color: colors.subtitle, marginTop: 40 },
});