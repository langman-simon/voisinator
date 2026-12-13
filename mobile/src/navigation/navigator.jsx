import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { View, StyleSheet } from "react-native";

import CreatePublicationPage1 from "../screens/CreatePublicationPage1";
import CreatePublicationPage2 from "../screens/CreatePublicationPage2";
import PublicationPreviewPage from "../screens/PublicationPreviewPage";
import PublicationSuccessPage from "../screens/PublicationSuccessPage";
import ExplorerPage from "../screens/ExplorerPage";
import PublicationDetailPage from "../screens/PublicationDetailPage";
import CreationsPage from "../screens/CreationsPage";
import LoginPage from "../screens/LoginPage";
import CreateAccount from "../screens/CreateAccount";
import Root from "../screens/Root";
import CategoryPage from "../screens/CategoryPage";
import ProfilPage from "../screens/ProfilPage";
import Avatar from "../components/Avatar";
import { colors } from "../theme/colors";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const icons = {
  Explorer: {
    active: "search",
    inactive: "search-outline",
  },
  Publish: {
    active: "add-circle",
    inactive: "add-circle-outline",
  },
  Creations: {
    active: "newspaper",
    inactive: "newspaper-outline",
  },
};

function AuthenticatedTabs() {
  const user = useSelector((state) => state.user.user);

  return (
    <Tab.Navigator
      initialRouteName="Explorer"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.placeholder,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,

        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === "Profile") {
            return (
              <View
                style={[styles.avatarContainer, focused && styles.avatarActive]}
              >
                <Avatar name={user?.pseudo || "?"} size={36} />
              </View>
            );
          }

          return (
            <Ionicons
              name={
                focused ? icons[route.name].active : icons[route.name].inactive
              }
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Explorer"
        component={ExplorerPage}
        options={{ title: "Explorer" }}
      />

      <Tab.Screen
        name="Publish"
        component={CategoryPage}
        options={{ title: "Publier" }}
      />

      <Tab.Screen
        name="Creations"
        component={CreationsPage}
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

export default function AppNavigator() {
  const { token, user } = useSelector((state) => state.user);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token && user ? (
          <>
            <Stack.Screen name="Root" component={AuthenticatedTabs} />
            <Stack.Screen name="PublicationDetail" component={PublicationDetailPage} />
            <Stack.Screen name="CreatePublicationPage1" component={CreatePublicationPage1} />
            <Stack.Screen name="CreatePublicationPage2" component={CreatePublicationPage2} />
            <Stack.Screen name="PublicationPreview" component={PublicationPreviewPage} />
            <Stack.Screen name="PublicationSuccess" component={PublicationSuccessPage} />
          </>
        ) : (
          <>
            <Stack.Screen name="LoginPage" component={LoginPage} />

            <Stack.Screen name="CreateAccount" component={CreateAccount} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    paddingTop: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: "500",
  },
  avatarContainer: {
    padding: 2,
    borderWidth: 2,
    borderRadius: 22,
    borderColor: "transparent",
  },
  avatarActive: {
    borderColor: colors.primary,
  },
});
