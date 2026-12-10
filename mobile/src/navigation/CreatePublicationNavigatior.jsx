import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DraftProvider } from '../context/PublicationDraftContext';
import CreatePublicationPage1 from '../screens/CreatePublicationPage1';
import CreatePublicationPage2 from '../screens/CreatePublicationPage2';
import PublicationPreviewPage from '../screens/PublicationPreviewPage';
import PublicationSuccessPage from "../screens/PublicationSuccessPage";
import PublicationDetailPage from "../screens/PublicationDetailPage";

//Made by AI
const Stack = createNativeStackNavigator();

export default function CreatePublicationNavigator() {
  return (
    <DraftProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="CreatePublicationPage1" component={CreatePublicationPage1} />
        <Stack.Screen name="CreatePublicationPage2" component={CreatePublicationPage2} />
        <Stack.Screen name="PublicationPreview" component={PublicationPreviewPage} />
        <Stack.Screen name="PublicationSuccess" component={PublicationSuccessPage}/>
        <Stack.Screen name="PublicationDetail" component={PublicationDetailPage} />
      </Stack.Navigator>
    </DraftProvider>
  );
}