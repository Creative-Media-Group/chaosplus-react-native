import { Image } from "expo-image";
import { Text, TouchableOpacity } from "react-native";

interface CardProbs {
    onPress?: () => void;
    img_src: string,
    text: string
}
export default function Card({ img_src, text, onPress }: CardProbs) {
    return (
        <TouchableOpacity
            style={{
                width: 16 * 15,
                height: 9 * 15,
                backgroundColor: "red",
                borderRadius: 20
            }}
            onPress={onPress}
        >
            <Image source={img_src.toString()} />
            <Text>{text}</Text>
        </TouchableOpacity>
    )
}