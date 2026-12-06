import { Host, ScrollView, Text } from "@expo/ui";
import { Platform } from "expo";
import { Image } from "expo-image";
import { Stack, useTheme } from "expo-router";
import { fetch } from "expo/fetch";
import { Fragment, useEffect, useState } from "react";
import { PixelRatio } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStyles } from '../../styles/styles';

interface ConferenceList {
    acronym: string
    title: string
    images_url: string
    logo_url: string
}
export default function Index() {
    const mystyle = useStyles();
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const [conferences, setConferences] = useState<ConferenceList[]>([]);
    async function getConferences() {
        try {
            const url = "https://api.media.ccc.de/public/conferences";
            const response = await fetch(url);
            const data = await response.json()
            setConferences(data.conferences)
        }
        catch (e) {
            console.log(e)
        }
    }
    useEffect(() => { getConferences() }, []);
    console.log(Platform.OS, PixelRatio.getFontScale())

    return (
        <>
            <Stack.Title large>Chaos +</Stack.Title>
            <Host style={{ flex: 1 }}>
                <ScrollView>
                    {conferences.map((conference) => (
                        <Fragment key={conference.acronym}>
                            <Text
                                textStyle={mystyle.heading}
                            >
                                {conference.title}
                            </Text>
                            <Image
                                source={{ uri: conference.logo_url }}
                                style={{
                                    width: 250,
                                    height: 130,
                                    borderRadius: 20
                                }}
                            />
                        </Fragment>
                    ))}
                </ScrollView>
            </Host>
        </>
    );
}
