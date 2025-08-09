// RootLayout.tsx (or .js)
import "./global.css";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { useFonts } from "expo-font";
import { SplashScreen } from "expo-router";
import { useEffect } from "react";

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        'Quicksand-Regular': require('@/assets/fonts/Quicksand-Regular.ttf'),
        'Quicksand-Bold': require('@/assets/fonts/Quicksand-Bold.ttf'),
        'Quicksand-SemiBold': require('@/assets/fonts/Quicksand-SemiBold.ttf'),
        'Quicksand-Medium': require('@/assets/fonts/Quicksand-Medium.ttf'),
        'Quicksand-Light': require('@/assets/fonts/Quicksand-Light.ttf'),
    });

    useEffect(() => {
        if (fontsLoaded) SplashScreen.hideAsync();
    }, [fontsLoaded]);

    if (!fontsLoaded) {
        return null; // or a loading spinner
    }

    return (
        <>
            <StatusBar hidden={true} />
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
        </>
    );
}
