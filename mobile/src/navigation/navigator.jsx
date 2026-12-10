import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useSelector } from "react-redux";
import LoginPage from "../screens/LoginPage";
import CreateAccount from "../screens/CreateAccount";
import Root from "../screens/Root";
const Stack = createNativeStackNavigator();
export default function AppNavigator() {
  const { token, user } = useSelector(state => state.user);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token && user ? (
          <Stack.Screen name="Root" component={Root} />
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
