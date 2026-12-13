import { useEffect } from "react";
import { BackHandler, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import RedButton from "../components/RedButton";
import SecondaryButton from "../components/SecondaryButton";
import { useDraft } from "../context/PublicationDraftContext";
import { colors } from "../theme/colors";
import { imageUrl } from "../services/imageUrl";

export default function PublicationSuccessPage({ navigation, route  }) {
  const { draft, resetDraft } = useDraft();
  const photoUri = imageUrl(draft.photos?.[0]);

  function handleFinish() {
    navigation.reset({ index: 0, routes: [{ name: "Root", params: { screen: "Explorer" } }]});
    resetDraft();
  }

  // Le bouton retour d'Android fait la même chose que « Terminer »
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      handleFinish();
      return true;
    });
    return () => sub.remove();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.checkBox}>
          <Ionicons name="checkmark" size={44} color={colors.success} />
        </View>

        <Text style={styles.title}>Publication en ligne !</Text>
        <Text style={styles.subtitle}>
          Votre événement « {draft.title} » a bien été publié ! 🎉
        </Text>

        {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}

        <View style={styles.buttons}>
          <RedButton title="Terminer !" onPress={handleFinish} />
          <SecondaryButton
            title="Voir ma publication"
            onPress={() => {
              navigation.navigate("PublicationDetail", { publicationId: route.params.publicationId });
            }}
            style={styles.secondary}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, paddingHorizontal: 24, alignItems: "center", paddingTop: 40 },
  checkBox: {
    width: 80, height: 80, borderRadius: 24, backgroundColor: colors.successBg,
    alignItems: "center", justifyContent: "center", marginBottom: 24,
  },
  title: { fontSize: 26, fontWeight: "700", color: colors.text, textAlign: "center" },
  subtitle: { fontSize: 15, color: colors.subtitle, textAlign: "center", marginTop: 8 },
  photo: { width: "100%", height: 190, borderRadius: 24, marginTop: 28 },
  buttons: { width: "100%", marginTop: "auto", paddingBottom: 24 },
  secondary: { marginTop: 12 },
});