import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '../theme/colors';
import { imageUrl } from '../services/imageUrl';

//Made by AI
export default function PhotoPicker({ label, photos, onChange, max = 1 }) {
  function addPhoto(uri) {
    const next = max === 1 ? [uri] : [...photos, uri].slice(0, max);
    onChange(next);
  }

  async function pickFromGallery() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (result.canceled) return;
    addPhoto(result.assets[0].uri);
  }

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Autorisation refusée',
        "Active l'accès à l'appareil photo dans les réglages du téléphone."
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (result.canceled) return;
    addPhoto(result.assets[0].uri);
  }

  function askSource() {
    Alert.alert('Ajouter une photo', "D'où vient la photo ?", [
      { text: 'Galerie', onPress: pickFromGallery },
      { text: 'Appareil photo', onPress: takePhoto },
      { text: 'Annuler', style: 'cancel' },
    ]);
  }

  function removePhoto(uri) {
    onChange(photos.filter((photoUri) => photoUri !== uri));
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {photos.map((uri) => (
          <View key={uri} style={styles.tile}>
            <Image source={{ uri: imageUrl(uri) }} style={styles.image} />
            <Pressable style={styles.remove} onPress={() => removePhoto(uri)} hitSlop={8}>
              <Ionicons name="close-circle" size={22} color={colors.primary} />
            </Pressable>
          </View>
        ))}

        {photos.length < max && (
          <Pressable style={[styles.tile, styles.addTile]} onPress={askSource}>
            <Ionicons name="camera-outline" size={24} color={colors.text} />
            <Text style={styles.addText}>Ajouter</Text>
          </Pressable>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 4 },
  row: { flexDirection: 'row', gap: 12, paddingTop: 8, paddingRight: 8 },
  tile: { width: 80, height: 80 },
  image: { width: 80, height: 80, borderRadius: 16 },
  addTile: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addText: { fontSize: 12, color: colors.subtitle },
  remove: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 11,
  },
});