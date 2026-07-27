import { Text, View } from "react-native";

export default function HeaderComponent({ title }: { title: string }) {
    return (
        <View>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{title}</Text>
        </View>
    )
}