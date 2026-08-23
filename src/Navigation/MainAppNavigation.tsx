import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabsNavigation from "./BottomTabsNavigation";
import ChosenCourse from "../Screens/ChosenCourse";
import ResetProgress from "../Screens/ResetProgress";

const Tabs = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="BottomTabs" component={BottomTabsNavigation} />
      <Tabs.Screen name="ChosenCourse" component={ChosenCourse} />
      <Tabs.Screen name="ResetProgress" component={ResetProgress} />
    </Tabs.Navigator>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
