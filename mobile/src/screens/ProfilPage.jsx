import { useState, useCallback } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";
import KeyboardAwareScreen from "../components/KeyboardAwareScreen";
import Avatar from "../components/Avatar";
import InputField from "../components/InputField";
import UserRadiusField from "../components/UserRadiusField";
import LinkButton from "../components/LinkButton";
import RedButton from "../components/RedButton";
import { getMe, updateUser, deleteUser } from "../services/userService";
import { locateAddress } from "../services/locationService";
import { updateProfile, clearCredentials } from "../store/slices/userSlice";
import { colors } from "../theme/colors";
function fields(user) {
  return { pseudo: user?.pseudo ?? "", first_name: user?.first_name ?? "", name: user?.name ?? "", user_address: user?.user_address ?? "", search_radius_km: Math.min(30, Math.max(1, user?.search_radius_km ?? 10)), password: "", password_confirmation: "" };
}
export default function ProfilPage() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.user.user);
  const [form, setForm] = useState(() => fields(user));
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  useFocusEffect(useCallback(() => {
    let active = true;
    getMe().then(data => { if (active) { dispatch(updateProfile(data)); setForm(fields(data)); setCoords(null); } }).catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, [dispatch]));
  function change(key, value) {
    setForm(prev => ({ ...prev, [key]: value }));
    if (key === "user_address") setCoords(null);
  }
  async function locate() {
    if (loading || locating) return;
    setLocating(true); setError(""); setMessage("");
    try {
      const result = await locateAddress();
      setForm(prev => ({ ...prev, user_address: result.user_address }));
      setCoords({ latitude: result.latitude, longitude: result.longitude });
    } catch (e) { setError(e.message); } finally { setLocating(false); }
  }
  async function submit() {
    if (loading || locating) return;
    Keyboard.dismiss(); setError(""); setMessage("");
    if (["pseudo", "first_name", "name", "user_address"].some(key => !form[key].trim())) return setError("Complétez tous les champs.");
    if (form.password !== form.password_confirmation) return setError("Les mots de passe ne correspondent pas.");
    const { password, password_confirmation, ...data } = form;
    setLoading(true);
    try {
      await updateUser(user.id, { ...data, ...coords, ...(password ? { password, password_confirmation } : {}) });
      const updated = await getMe();
      dispatch(updateProfile(updated)); setForm(fields(updated)); setCoords(null); setMessage("Profil mis à jour.");
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  }
  async function remove() {
    if (loading) return;
    setLoading(true); setError("");
    try { await deleteUser(user.id); dispatch(clearCredentials()); }
    catch (e) { setError(e.message); } finally { setLoading(false); setConfirmDelete(false); }
  }
  if (!user) return null;
  return (
    <KeyboardAwareScreen style={styles.container} contentContainerStyle={styles.inner}>
      <Text style={styles.title}>Mon profil</Text>
      <View style={styles.row}><Avatar name={user.pseudo} /><View style={{ marginLeft: 16 }}><Text style={styles.name}>{user.pseudo}</Text><Text>{user.email}</Text></View></View>
      <InputField label="Pseudo" value={form.pseudo} onChangeText={v => change("pseudo", v)} maxLength={50} />
      <InputField label="Prénom" value={form.first_name} onChangeText={v => change("first_name", v)} maxLength={50} />
      <InputField label="Nom" value={form.name} onChangeText={v => change("name", v)} maxLength={50} />
      <InputField label="E-mail (non modifiable)" value={user.email} editable={false} />
      <InputField label="Nouveau mot de passe (facultatif)" value={form.password} onChangeText={v => change("password", v)} secureTextEntry maxLength={18} />
      <InputField label="Confirmer le nouveau mot de passe" value={form.password_confirmation} onChangeText={v => change("password_confirmation", v)} secureTextEntry maxLength={18} />
      <InputField label="Adresse complète" value={form.user_address} onChangeText={v => change("user_address", v)} maxLength={255} />
      <LinkButton title={locating ? "Localisation…" : "Utiliser ma position"} onPress={locate} />
      <View style={{ marginTop: 24 }}><UserRadiusField label="Rayon de recherche" startValue={form.search_radius_km} onValueChange={v => change("search_radius_km", v)} min={1} max={30} /></View>
      {!!error && <Text style={{ color: colors.error }}>{error}</Text>}
      {!!message && <Text style={{ color: colors.success }}>{message}</Text>}
      <RedButton title="Enregistrer les modifications" onPress={submit} loading={loading} />
      <LinkButton title="Se déconnecter" onPress={() => { if (!loading) dispatch(clearCredentials()); }} />
      <LinkButton title="Supprimer mon compte" onPress={() => setConfirmDelete(true)} />
      {confirmDelete && <View style={{ marginTop: 16 }}><Text>La suppression du compte, de vos publications et de vos participations est définitive.</Text><RedButton title="Confirmer la suppression" onPress={remove} loading={loading} /><LinkButton title="Annuler" onPress={() => setConfirmDelete(false)} /></View>}
    </KeyboardAwareScreen>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  inner: { padding: 24, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: "700", color: colors.text, marginBottom: 24 },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  name: { fontSize: 18, fontWeight: "700", color: colors.text },
});
