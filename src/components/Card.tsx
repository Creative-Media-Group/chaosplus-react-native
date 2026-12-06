import { Image } from "expo-image";
import { Text, TouchableOpacity } from "react-native";

interface CardProps {
    onPress?: () => void;
    img_src: string,
    text: string
}
export default function Card({ img_src, text, onPress }: CardProps) {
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
            <Image
                source={img_src}
                style={{
                    width: 250,
                    height: 130,
                    borderRadius: 20
                }}
            />
            <Text>{text}</Text>
        </TouchableOpacity>
    )
}