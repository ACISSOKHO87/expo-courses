import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { Link, useRouter } from "expo-router";
import { View } from "react-native";

export default function IndexScreen() {
    const router = useRouter();
    return (
        <View className="justify-center flex-1 p-4">
            <AppText center size="heading" bold>
                Index Screen
            </AppText>
            <Link href="/second" push asChild>
                <Button title="Push to /second" />
            </Link>
            <Link
                href={{ pathname: "/second", params: { name: "Kadi" } }}
                push
                asChild
            >
                <Button title="Greet Kadi on /second" theme="secondary" />
            </Link>
            <Button
                title="Greet Omar on /second"
                theme="secondary"
                onPress={() => {
                    router.push({
                        pathname: "/second",
                        params: { name: "Mary" },
                    });
                }}
            />
            <Link
                href={{ pathname: "/proverbs/[id]", params: { id: "2" } }}
                push
                asChild
            >
                <Button title="Push to /provers/2" theme="tertiary" />
            </Link>
        </View>
    );
}
