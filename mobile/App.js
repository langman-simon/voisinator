import { Provider } from "react-redux";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { store } from "./src/store";
import AppNavigator from "./src/navigation/navigator";
import { DraftProvider } from "./src/context/PublicationDraftContext";

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <DraftProvider>
          <AppNavigator />
        </DraftProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
