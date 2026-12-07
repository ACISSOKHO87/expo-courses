import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link } from "expo-router";
import { View } from "react-native";
export default function ThirdScreen() {
    return (
        <View className="justify-center flex-1 p-4 bg-teal-200">
            <AppText center size="heading" bold>
                Third Screen
            </AppText>
            <Link href="/" push asChild>
                <Button title="Push to /" />
            </Link>
            <Link href="/second" replace asChild>
                <Button title="Replace to /second" />
            </Link>
        </View>
    );
}
