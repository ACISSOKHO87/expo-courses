import AsyncStorage from "@react-native-async-storage/async-storage";
import { SplashScreen, useRouter } from "expo-router";
import { createContext, PropsWithChildren, useEffect, useState } from "react";
const authStorageKey = "auth-key";

SplashScreen.preventAutoHideAsync();

type AuthState = {
    isLoggedIn: boolean;
    isReady: boolean;
    logIn: () => void;
    logOut: () => void;
};

const storageAuthState = async (newState: { isLoggedIn: boolean }) => {
    try {
        const jsonValue = JSON.stringify(newState);
        await AsyncStorage.setItem(authStorageKey, jsonValue);
    } catch (error) {
        console.log("Error: saving", error);
    }
};

export const AuthContext = createContext<AuthState>({
    isLoggedIn: false,
    isReady: false,
    logIn: () => {},
    logOut: () => {},
});

export function AuthProvider({ children }: PropsWithChildren) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isReady, setIsReady] = useState(false);

    const router = useRouter();
    const logIn = () => {
        setIsLoggedIn(true);
        storageAuthState({ isLoggedIn: true });
        router.replace("/");
    };
    const logOut = () => {
        setIsLoggedIn(false);
        storageAuthState({ isLoggedIn: false });
        router.replace("/login");
    };

    useEffect(() => {
        const getAuthFromStorage = async () => {
            // simulate a delay, e.g. for an API request
            await new Promise((res) => setTimeout(() => res(null), 1000));
            try {
                const value = await AsyncStorage.getItem(authStorageKey);
                if (value !== null) {
                    const auth = JSON.parse(value);
                    setIsLoggedIn(auth.isLoggedIn);
                }
            } catch (error) {
                console.log("Error fetching from storage", error);
            } finally {
                setIsReady(true);
            }
        };

        getAuthFromStorage();
    }, []);

    useEffect(() => {
        if (isReady) {
            SplashScreen.hideAsync();
        }
    }, [isReady]);

    return (
        <AuthContext.Provider value={{ isLoggedIn, isReady, logIn, logOut }}>
            {children}
        </AuthContext.Provider>
    );
}
