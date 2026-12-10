import * as Location from "expo-location";
import { Platform } from "react-native";
export async function locateAddress() {
  if (Platform.OS === "web") throw new Error("Saisissez votre adresse complète dans le formulaire web.");
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) throw new Error("Autorisation de localisation refusée.");
  const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  const [place] = await Location.reverseGeocodeAsync(coords);
  if (!place) throw new Error("Adresse introuvable. Saisissez-la manuellement.");
  const address = [[place.street, place.streetNumber].filter(Boolean).join(" "), [place.postalCode, place.city].filter(Boolean).join(" "), place.country].filter(Boolean).join(", ");
  if (!address) throw new Error("Adresse introuvable.");
  return { user_address: address, latitude: coords.latitude, longitude: coords.longitude };
}
