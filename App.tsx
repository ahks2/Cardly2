import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Home from "./src/Screens/Home";
import AppSafeView from "./src/Components/AppSafeView";
import { NavigationContainer } from "@react-navigation/native";
import MainAppNavigation from "./src/Navigation/MainAppNavigation";
import { AuthProvider } from "./src/Context/AuthContext";
export default function App() {
  return (
    <AppSafeView>
      <AuthProvider>
        <NavigationContainer>
          <MainAppNavigation />
        </NavigationContainer>
      </AuthProvider>
    </AppSafeView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
