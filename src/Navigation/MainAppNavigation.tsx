import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabsNavigation from "./BottomTabsNavigation";

const Tabs = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="BottomTabs" component={BottomTabsNavigation} />
    </Tabs.Navigator>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
