import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabsNavigation from "./BottomTabsNavigation";
import ChosenCourse from "../Screens/ChosenCourse";
import ResetProgress from "../Screens/ResetProgress";
import CreateDeckScreen from "../Screens/FlashCardDescription";
import DeckCardsScreen from "../Screens/FlashCardsCreation";
import FlashCardDescription from "../Screens/FlashCardDescription";
import FlashCardsCreation from "../Screens/FlashCardsCreation";
import CardFront from "../Screens/CardFront";
import CardBack from "../Screens/CardBack";
import StudySessionController from "../Screens/StudySessionController";

const Tabs = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="BottomTabs" component={BottomTabsNavigation} />
      <Tabs.Screen name="ChosenCourse" component={ChosenCourse} />
      <Tabs.Screen name="ResetProgress" component={ResetProgress} />
      <Tabs.Screen
        name="FlashCardDescription"
        component={FlashCardDescription}
      />
      <Tabs.Screen name="FlashCardsCreation" component={FlashCardsCreation} />
      <Tabs.Screen name="CardFront" component={CardFront} />

      <Tabs.Screen name="CardBack" component={CardBack} />
      <Tabs.Screen
        name="StudySessionController"
        component={StudySessionController}
      />
    </Tabs.Navigator>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
