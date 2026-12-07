import { StyleSheet, Text, View, Flatlist } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import CategoryCard from "../components/CategoryCard";

export default function CategoryPage() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Que voulez-vous publier ?</Text>
        <Flatlist
          data={categories}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CategoryCard
              title={item.title}
              description={item.description}
              icon={<Text>{item.icon}</Text>}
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

const categories = [
  {
    id: 1,
    title: "Evenement",
    description: "Fête des voisins, vide grenier, concert, etc.",
    icon: <Text>🎉</Text>,
    iconBackground: "#D16255",
  },
  {
    id: 2,
    title: "Activité",
    description: "Cours de sport, atelier créatif, club de lecture, etc.",
    icon: <Text>📚</Text>,
    iconBackground: "#4A90E2",
  },
  {
    id: 3,
    title: "Service",
    description: "Aide pour les courses, le jardinage, le bricolage, etc.",
    icon: <Text>🤝</Text>,
    iconBackground: "#F5A623",
  },
  {
    id: 4,
    title: "Objet",
    description: "Vente ou don d'objets, troc, etc.",
    icon: <Text>📦</Text>,
    iconBackground: "#7ED321",
  },
  {
    id: 5,
    title: "Soirée jeux",
    description: "Jeux de société, jeux vidéo, etc.",
    icon: <Text>🎲</Text>,
    iconBackground: "#BD10E0",
  },
  {
    id: 6,
    title: "Autre",
    description: "Autres types d'offres ou demandes.",
    icon: <Text>❓</Text>,
    iconBackground: "#A0A0A0",
  },
];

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
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 24,
  },
});
