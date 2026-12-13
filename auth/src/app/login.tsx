import { AuthContext } from "@/authContext";
import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { useContext } from "react";
import { View } from "react-native";

export default function FourthScreen() {
    const authContext = useContext(AuthContext);
    return (
        <View className="justify-center flex-1 p-4">
            <AppText center size="heading" bold>
                Login screen
            </AppText>
            <Button title="Log in!" onPress={authContext.logIn} />
        </View>
    );
}
