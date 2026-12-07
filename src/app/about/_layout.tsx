import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

export default function AboutLayout() {
    const colorSheme = useColorScheme();
    return (
        <ThemeProvider value={colorSheme === "dark" ? DarkTheme : DefaultTheme}>
            <Stack screenOptions={{ headerBlurEffect: "regular" }} />
        </ThemeProvider>
    )
}