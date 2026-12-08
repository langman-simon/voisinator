import { StyleSheet, Text, View, FlatList } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import { Ionicons } from "@expo/vector-icons";
import CategoryCard from "../components/CategoryCard";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchCategories() {
    try {
      const response = await fetch(`${API_URL}/category`);

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des catégories");
      }
      const data = await response.json();
      setCategories(data);
      console.log(data);
    } catch (error) {
      console.log("Erreur api :", error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Que voulez-vous publier ?</Text>
        <FlatList
          data={categories}
          showsVerticalScrollIndicator={false}
          persistentScrollbar={false}
          contentContainerStyle={styles.list}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconBackground={item.iconBackground}
              onPress={() => {
                console.log(item.title);
              }}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// IA genertaed but with selection of icon and color by our self

const categoryDesigns = [
  {
    id: 1,
    title: "Événement",
    description: "Fête des voisins, vide-grenier, ruelle festive",
    icon: <Ionicons name="people-outline" size={22} color="#D16255" />,
    iconBackground: "#FBECE9",
  },
  {
    id: 2,
    title: "Activité",
    description: "Cours de yoga, club lecture, atelier pain",
    icon: <Ionicons name="book-outline" size={22} color="#DCA43C" />,
    iconBackground: "#FCF5E7",
  },
  {
    id: 3,
    title: "Service",
    description: "Aide au jardinage, garde d'animaux, courses",
    icon: <Ionicons name="briefcase-outline" size={22} color="#43836A" />,
    iconBackground: "#E8F3ED",
  },
  {
    id: 4,
    title: "Entraide",
    description: "Perte d'objet, besoin d'un outil en urgence",
    icon: (
      <Ionicons name="information-circle-outline" size={22} color="#508FCC" />
    ),
    iconBackground: "#EAF2FC",
  },
  {
    id: 5,
    title: "Soirée jeux",
    description: "Jeux de société, cartes, rires partagés",
    icon: <Ionicons name="game-controller-outline" size={22} color="#9552B2" />,
    iconBackground: "#F3EAF8",
  },
  {
    id: 6,
    title: "Moment festif",
    description: "Apéro improvisé, barbecue de quartier",
    icon: <Ionicons name="sparkles-outline" size={22} color="#D16255" />,
    iconBackground: "#FBECE9",
  },
  {
    id: 7,
    title: "Objet à donner",
    description: "Donnez une seconde vie à vos affaires",
    icon: <Ionicons name="gift-outline" size={22} color="#DCA43C" />,
    iconBackground: "#FCF5E7",
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 16,
  },
});
