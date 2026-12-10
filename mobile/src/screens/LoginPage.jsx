import { useDispatch } from "react-redux";
import { setCredentials } from "../store/slices/userSlice";
import KeyboardAwareScreen from "../components/KeyboardAwareScreen";
import { login, getMe } from "../services/userService";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Keyboard,
} from "react-native";
import RedButton from "../components/RedButton";
import InputField from "../components/InputField";
import LinkButton from "../components/LinkButton";
import { colors } from "../theme/colors";

export default function LoginPage({ navigation, route }) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleLogin() {
    if (loading) return;
    Keyboard.dismiss();
    setError(null);
    setLoading(true);

    try {
      const { token } = await login({ email: email.trim(), password });
      const user = await getMe(token);
      dispatch(setCredentials({ token, user }));
    } catch (e) {
      if (e.status === 401) {
        setError("E-mail ou mot de passe incorrect");
      } else {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAwareScreen style={styles.container} contentContainerStyle={styles.inner}>
          <View style={styles.header}>
            <Text style={styles.title}>Voisinator</Text>
            <Text style={styles.subtitle}>Connectez-vous à votre quartier</Text>
          </View>

          <InputField
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            placeholder="vous@exemple.be"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <InputField
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />

          {route.params?.registered && !error && <Text style={{ color: colors.success }}>Compte créé. Connectez-vous.</Text>}
          {error && <Text style={styles.error}>{error}</Text>}

          <RedButton
            title="Se connecter"
            onPress={handleLogin}
            loading={loading}
          />

          <LinkButton title="Créer un compte" onPress={() => navigation.navigate("CreateAccount")} />
</KeyboardAwareScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.subtitle,
    marginTop: 4,
  },
  error: {
    color: colors.primary,
    marginBottom: 8,
  },
});
