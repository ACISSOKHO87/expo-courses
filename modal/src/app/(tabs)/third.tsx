import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function ThirdScreen() {
    const router = useRouter();
    return (
        <View className="justify-center flex-1 p-4">
            <AppText center size="heading" bold>
                Third screen
            </AppText>
            <Button
                title="Back"
                theme="secondary"
                onPress={() => router.back()}
            />
        </View>
    );
}
