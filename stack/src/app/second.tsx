import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
export default function SecondScreen() {
    const params = useLocalSearchParams<{ name: string }>();
    return (
        <View className="justify-center flex-1 p-4 bg-blue-200">
            <AppText center size="heading" bold>
                Second Screen
            </AppText>
            {params.name ? <AppText>{params.name}</AppText> : null}
            <Link href="/third" push asChild>
                <Button title="Push to /third" />
            </Link>
        </View>
    );
}
