import { useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import KeyboardAwareScreen from "../components/KeyboardAwareScreen";
import InputField from "../components/InputField";
import RedButton from "../components/RedButton";
import LinkButton from "../components/LinkButton";
import UserRadiusField from "../components/UserRadiusField";
import { register } from "../services/userService";
import { locateAddress } from "../services/locationService";
import { colors } from "../theme/colors";

export default function CreateAccount({ navigation }) {
  const [form, setForm] = useState({ pseudo: "", first_name: "", name: "", email: "", password: "", password_confirmation: "", user_address: "", search_radius_km: 10 });
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  function change(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
    if (key === "user_address") setCoords(null);
  }
  async function locate() {
    if (locating || loading) return;
    setLocating(true); setError("");
    try {
      const result = await locateAddress();
      setForm(prev => ({ ...prev, user_address: result.user_address }));
      setCoords({ latitude: result.latitude, longitude: result.longitude });
    } catch (e) { setError(e.message); } finally { setLocating(false); }
  }
  async function submit() {
    if (loading || locating) return;
    Keyboard.dismiss(); setError("");
    if (["pseudo", "first_name", "name", "email", "password", "user_address"].some(key => !form[key].trim())) return setError("Complétez tous les champs.");
    if (form.password !== form.password_confirmation) return setError("Les mots de passe ne correspondent pas.");
    setLoading(true);
    try {
      await register({ ...form, email: form.email.trim(), ...coords });
      navigation.reset({ index: 0, routes: [{ name: "LoginPage", params: { registered: true } }] });
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  }
  return (
    <KeyboardAwareScreen style={styles.container} contentContainerStyle={styles.inner}>
      <Text style={styles.title}>Créer un compte</Text>
      <InputField label="Pseudo" value={form.pseudo} onChangeText={v => change("pseudo", v)} maxLength={50} />
      <InputField label="Prénom" value={form.first_name} onChangeText={v => change("first_name", v)} maxLength={50} />
      <InputField label="Nom" value={form.name} onChangeText={v => change("name", v)} maxLength={50} />
      <InputField label="E-mail" value={form.email} onChangeText={v => change("email", v)} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
      <InputField label="Mot de passe" value={form.password} onChangeText={v => change("password", v)} secureTextEntry maxLength={18} autoCapitalize="none" />
      <InputField label="Confirmer le mot de passe" value={form.password_confirmation} onChangeText={v => change("password_confirmation", v)} secureTextEntry maxLength={18} />
      <InputField label="Adresse complète" value={form.user_address} onChangeText={v => change("user_address", v)} maxLength={255} />
      <LinkButton title={locating ? "Localisation…" : "Utiliser ma position"} onPress={locate} />
      <View style={{ marginTop: 24 }}><UserRadiusField label="Rayon de recherche" startValue={form.search_radius_km} onValueChange={v => change("search_radius_km", v)} min={1} max={30} /></View>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <RedButton title="Créer un compte" onPress={submit} loading={loading} />
      <LinkButton title="Retour à la connexion" onPress={() => navigation.goBack()} />
    </KeyboardAwareScreen>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { padding: 24, paddingTop: 40 },
  title: { fontSize: 28, fontWeight: "700", color: colors.text, marginBottom: 24 },
  error: { color: colors.error, marginVertical: 8 },
});
