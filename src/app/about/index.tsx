import { FieldGroup, Host, Text } from "@expo/ui";
import { Image } from "expo-image";
import { Stack } from "expo-router";
import * as Webbrowser from "expo-web-browser";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useStyles } from "../../styles/styles";

export default function MediaInfoPage() {
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  return (
    <>
      <Stack.Title large>Hello</Stack.Title>
      <Host style={{ flex: 1 }}>
        <FieldGroup>
          <FieldGroup.Section>
            <Text>Repository:</Text>
            <Text
              onPress={() => { Webbrowser.openBrowserAsync("https://github.com/Creative-Media-Group/chaosplus-react-native") }}
              textStyle={styles.link}
            >
              Chaos+
            </Text>
          </FieldGroup.Section>
        </FieldGroup>
        <Image source={{uri: require("@/assets/images/icon.png")}} />
      </Host>
    </>
  )
}
