import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "../../global.css";

export default function RootLayout() {
    return (
        <React.Fragment>
            <StatusBar style="auto" />
            <Tabs
                screenOptions={{ tabBarActiveTintColor: "teal" }}
                backBehavior="order"
            >
                <Tabs.Screen
                    name="(home)"
                    options={{
                        title: "Home",
                        headerShown: false,
                        tabBarIcon: ({ color, size }) => (
                            <MaterialCommunityIcons
                                name="numeric-1-box-outline"
                                size={size}
                                color={color as string}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="second"
                    options={{
                        title: "Second",
                        headerShown: false,
                        popToTopOnBlur: true,
                        tabBarIcon: ({ color, size }) => (
                            <MaterialCommunityIcons
                                name="numeric-2-box-outline"
                                size={size}
                                color={color as string}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="third"
                    options={{
                        title: "Third",
                        tabBarIcon: ({ color, size }) => (
                            <MaterialCommunityIcons
                                name="numeric-3-box-outline"
                                size={size}
                                color={color as string}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="fourth"
                    options={{
                        tabBarBadge: 2,
                        tabBarBadgeStyle: {
                            backgroundColor: "tomato",
                            color: "white",
                        },
                        //href: null, // permet de masquer l'écran
                        title: "Fourth",
                        tabBarIcon: ({ color, size }) => (
                            <MaterialCommunityIcons
                                name="numeric-4-box-outline"
                                size={size}
                                color={color as string}
                            />
                        ),
                    }}
                />
            </Tabs>
        </React.Fragment>
    );
}
