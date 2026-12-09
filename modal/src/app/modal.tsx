import { AppText } from "@/components/AppText";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function ModalScreen() {
    const router = useRouter();
    return (
        <View className="justify-center flex-1 p-4">
            <AppText center size="heading" bold>
                Modal screen
            </AppText>
        </View>
    );
}
