import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link, useRouter } from "expo-router";
import { View } from "react-native";

export default function IndexScreen() {
    const router = useRouter();
    return (
        <View className="justify-center flex-1 p-4">
            <AppText center size="heading" bold>
                Index screen
            </AppText>
            <Link href="/second" push asChild>
                <Button title="Push to /second" />
            </Link>
            <Link href="/third" push asChild>
                <Button title="Push to /third" />
            </Link>
            <Link href="/fifth/sixth" push asChild>
                <Button title="Push to /fifth/sixth" />
            </Link>
        </View>
    );
}
