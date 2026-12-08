import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import StepProgress from '../components/StepProgress';
import RedButton from '../components/RedButton';
import { useDraft } from '../context/PublicationDraftContext';
import { addPublication } from '../services/publicationService';
import { formatDateTime } from '../services/dateService';
import { colors } from '../theme/colors';

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function PublicationPreviewPage({ navigation }) {
  const { draft, resetDraft } = useDraft();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handlePublish() {
    setError(null);
    setLoading(true);
    try {
      await addPublication(draft);
      Alert.alert('Événement publié !');
      resetDraft();
      navigation.reset({ index: 0, routes: [{ name: 'CreatePublicationPage1' }] });
    } catch (e) {
      console.log("STATUT :", e.response?.status);
    console.log("RÉPONSE :", JSON.stringify(e.response?.data));
    console.log("MESSAGE :", e.message);

    if (e.response?.status === 404) {
      setError("Adresse introuvable, vérifie-la.");
    } else {
      setError(e.response?.data?.message || e.response?.data?.error || e.message);
    }
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Aperçu" onBack={() => navigation.goBack()} />
        <StepProgress step={3} total={3} />

        {draft.photos[0] && (
          <Image source={{ uri: draft.photos[0] }} style={styles.cover} />
        )}

        <Text style={styles.title}>{draft.title}</Text>
        {draft.description ? (
          <Text style={styles.description}>{draft.description}</Text>
        ) : null}

        <Row label="Catégorie" value={draft.categoryLabel} />
        <Row label="Début" value={formatDateTime(draft.startDate)} />
        <Row label="Fin" value={formatDateTime(draft.endDate)} />
        <Row label="Lieu" value={draft.address} />
        <Row label="Capacité max." value={`${draft.maxParticipants} personnes`} />

        {error && <Text style={styles.error}>{error}</Text>}

        <RedButton title="Publier" onPress={handlePublish} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32 },
  cover: { width: '100%', height: 200, borderRadius: 16, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 8 },
  description: { fontSize: 15, color: colors.subtitle, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  rowLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  rowValue: { fontSize: 14, color: colors.subtitle, flexShrink: 1, textAlign: 'right' },
  error: { color: colors.error, marginTop: 12 },
});