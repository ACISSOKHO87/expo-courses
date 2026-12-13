import { AuthContext } from "@/authContext";
import { Redirect, Stack } from "expo-router";
import { useContext } from "react";

export const unstable_settings = {
    anchor: "(tabs)", // anchor
};

export default function ProtectedLayout() {
    const authState = useContext(AuthContext);

    if (!authState.isReady) {
        return null;
    }

    if (!authState.isLoggedIn) {
        return <Redirect href="/login" />;
    }
    return (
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
    );
}
