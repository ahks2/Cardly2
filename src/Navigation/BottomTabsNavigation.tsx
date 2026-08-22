import React from "react";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { moderateScale, verticalScale } from "react-native-size-matters";

import Home from "../Screens/Home";
import Review from "../Screens/Review";
import Cources from "../Screens/Cources";
import Profile from "../Screens/Profile";
import { AppColors } from "../Constant/Colors";

const Tabs = createBottomTabNavigator();

const BottomTabsNavigation = () => {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: "#9B9BAA",

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.tabBarLabel,

        tabBarItemStyle: styles.tabBarItem,

        tabBarIcon: ({ color, focused, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home-outline";

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          }

          if (route.name === "Review") {
            iconName = focused ? "albums" : "albums-outline";
          }

          if (route.name === "Cources") {
            iconName = focused ? "book" : "book-outline";
          }

          if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={focused ? moderateScale(24) : moderateScale(23)}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: "Home",
        }}
      />

      <Tabs.Screen
        name="Review"
        component={Review}
        options={{
          tabBarLabel: "Review",
        }}
      />

      <Tabs.Screen
        name="Cources"
        component={Cources}
        options={{
          // Keeps your existing route name but displays the correct word.
          tabBarLabel: "Courses",
        }}
      />

      <Tabs.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: "Profile",
        }}
      />
    </Tabs.Navigator>
  );
};

export default BottomTabsNavigation;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: AppColors.surface,
    borderTopWidth: 0,

    // Soft shadow like the design image
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -verticalScale(3),
    },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(10),
    elevation: 12,

    paddingTop: verticalScale(9),
    height: verticalScale(72),
  },

  tabBarItem: {
    paddingTop: verticalScale(2),
  },

  tabBarLabel: {
    fontSize: moderateScale(11),
    fontWeight: "700",
    marginTop: verticalScale(2),
  },
});
