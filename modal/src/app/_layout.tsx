import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "../../global.css";

export const unstable_settings = {
    initialRouteName: "(tabs)", // anchor
};
export default function RootLayout() {
    return (
        <React.Fragment>
            <StatusBar style="auto" />
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="modal"
                    options={{ presentation: "modal", title: "Modal" }}
                />
                <Stack.Screen
                    name="modal-with-stack"
                    options={{ presentation: "modal", headerShown: false }}
                />
            </Stack>
        </React.Fragment>
    );
}
