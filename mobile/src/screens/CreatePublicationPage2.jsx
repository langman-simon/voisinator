import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import StepProgress from '../components/StepProgress';
import PhotoPicker from '../components/PhotoPicker';
import InputField from '../components/InputField';
import RedButton from '../components/RedButton';
import { colors } from '../theme/colors';
import { useDraft } from '../context/PublicationDraftContext';

//Made by AI

export default function CreatePublicationPage2({ navigation }) {
  const { draft, updateDraft } = useDraft();
  console.log("DRAFT PAGE 2 :", draft);
  const [photos, setPhotos] = useState(draft.photos ?? []);
  const [address, setAddress] = useState(draft.address ?? '');
  const [maxParticipants, setMaxParticipants] = useState(draft.maxParticipants ?? '');
  const [errors, setErrors] = useState({});

  function clearError(field) {
    setErrors((prev) => ({ ...prev, [field]: null }));
  }

  function validate() {
    const newErrors = {};

    if (!address.trim()) {
      newErrors.address = 'Obligatoire';
    } else if (address.trim().length > 255) {
      newErrors.address = '255 caractères maximum';
    }

    if (!maxParticipants) {
      newErrors.maxParticipants = 'Obligatoire';
    } else if (Number(maxParticipants) <= 0) {
      newErrors.maxParticipants = 'Doit être supérieure à 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handlePreview() {
    if (!validate()) return;
    updateDraft({
        photos,
        address: address.trim(),
        maxParticipants,
    });
    navigation.navigate('PublicationPreview');
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ScreenHeader
          title="Détails pratiques"
          onBack={() => navigation.goBack()}
          onMenu={() => {}}
        />
        <StepProgress step={2} total={3} />

        <PhotoPicker
          label="Ajouter des photos (optionnel)"
          photos={photos}
          onChange={setPhotos}
        />

        <InputField
          label={
            errors.address ? (
              <Text style={styles.error}>Adresse / Lieu · {errors.address}</Text>
            ) : (
              'Adresse / Lieu'
            )
          }
          value={address}
          onChangeText={(text) => {
            setAddress(text);
            clearError('address');
          }}
          placeholder="Saisissez une adresse"
          error={errors.address}
        />

        <InputField
          label={
            errors.maxParticipants ? (
              <Text style={styles.error}>Capacité max. · {errors.maxParticipants}</Text>
            ) : (
              'Capacité max.'
            )
          }
          value={maxParticipants}
          onChangeText={(text) => {
            setMaxParticipants(text.replace(/[^0-9]/g, ''));
            clearError('maxParticipants');
          }}
          placeholder="Nombre de personnes"
          keyboardType="number-pad"
          error={errors.maxParticipants}
        />

        <RedButton title="Prévisualiser" onPress={handlePreview} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32 },
  error: { color: colors.error },
  categoriesState: { marginBottom: 16 },
});