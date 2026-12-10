import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { View, StyleSheet } from "react-native";

import CategoryPage from "./CategoryPage";
import ProfilPage from "./ProfilPage";
import Avatar from "../components/Avatar";
import { colors } from "../theme/colors";

const Tab = createBottomTabNavigator();

const icons = {
  Explorer: "search-outline",
  Publish: "add-circle-outline",
  Creations: "newspaper-outline",
};

function DefaultPage() {
  return <View style={styles.container} />;
}

export default function Root() {
  const user = useSelector((state) => state.user.user);

  return (
    <Tab.Navigator
      initialRouteName="Explorer"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarHideOnKeyboard: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,

        tabBarIcon: ({ color, size }) => {
          if (route.name === "Profile") {
            return <Avatar name={user?.pseudo || "?"} size={36} />;
          }

          return (
            <Ionicons name={icons[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen
        name="Explorer"
        component={DefaultPage}
        options={{ title: "Explorer" }}
      />

      <Tab.Screen
        name="Publish"
        component={CategoryPage}
        options={{ title: "Publier" }}
      />

      <Tab.Screen
        name="Creations"
        component={DefaultPage}
        options={{ title: "Créations" }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfilPage}
        options={{
          title: "Profil",
          tabBarShowLabel: false,
          tabBarAccessibilityLabel: "Mon profil",
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
});
