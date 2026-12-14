import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { Ionicons } from "@expo/vector-icons";
import CategoryCard from "../components/CategoryCard";
import { getCategories } from "../services/categoryService";
import ScreenHeader from "../components/ScreenHeader";
import { useDraft } from "../context/PublicationDraftContext";

export default function CategoryPage({navigation}) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { updateDraft } = useDraft();

  function handleCategoryPress(category) {
  updateDraft({
    categoryId: category.id,
    categoryLabel: category.label,
  });

  navigation.navigate("CreatePublicationPage1");
}

  async function fetchCategories() {
  try {
    const data = await getCategories();
    setCategories(data);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
}
  useEffect(() => {
    fetchCategories();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Erreur : {error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}
                  edges={["top","left","right"]}
    >
      <View style={styles.inner}>
        <ScreenHeader
          title="Que voulez-vous publier ?"
          onBack={() => navigation.goBack()}
        />
        <FlatList
          data={categories}
          showsVerticalScrollIndicator={false}
          persistentScrollbar={false}
          contentContainerStyle={styles.list}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.label}
              description={item.description}
              icon={
                <Ionicons name={item.icon} size={24} color={item.icon_color} />
              }
              iconBackground={item.icon_background}
              onPress={() => handleCategoryPress(item)}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// IA genertaed but with selection of icon and color by our self

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  list: {
    paddingBottom: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});
