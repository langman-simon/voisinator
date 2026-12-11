import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";
import { imageUrl } from "../services/imageUrl";

const MONTHS = ["jan", "fév", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];

function formatShortDate(isoString) {
  const d = new Date(isoString);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} ${MONTHS[d.getMonth()]} • ${hh}h${mm}`;
}

export default function PublicationCard({ publication, onPress, children  }) {
  const coverUri = imageUrl(publication.cover_image);

  return (
    <Pressable onPress={onPress} style={styles.card}>
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.letter}>{publication.title.charAt(0).toUpperCase()}</Text>
        </View>
      )}
      <View style={styles.body}>
        <Text style={styles.category}>{publication.category_label}</Text>
        <Text style={styles.title} numberOfLines={2}>{publication.title}</Text>
        <Text style={styles.date}>{formatShortDate(publication.event_start_at)}</Text>
        {children}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF", borderRadius: 20, marginBottom: 16,
    borderWidth: 1, borderColor: colors.border, overflow: "hidden",
  },
  image: { width: "100%", height: 150 },
  placeholder: {
    height: 110, backgroundColor: colors.badgeBg,
    alignItems: "center", justifyContent: "center",
  },
  letter: { fontSize: 44, fontWeight: "700", color: colors.primary },
  body: { padding: 16 },
  category: { color: colors.primary, fontSize: 13, fontWeight: "600" },
  title: { fontSize: 19, fontWeight: "700", color: colors.text, marginTop: 4 },
  date: { fontSize: 14, color: colors.subtitle, marginTop: 14 },
});