import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import CategoryPage from "./CategoryPage";
import ProfilPage from "./ProfilPage";
import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator();
const icons = {
  Publish: "add-circle-outline",
  Profile: "person-outline",
};

export default function Root() {
  return (
    <Tab.Navigator
      initialRouteName="Publish"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={icons[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Publish" component={CategoryPage} options={{ title: "Catégories" }} />
      <Tab.Screen name="Profile" component={ProfilPage} options={{ title: "Profil" }} />
    </Tab.Navigator>
  );
}
