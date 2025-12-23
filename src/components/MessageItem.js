import { View, Text } from "react-native";

export default function MessageItem({ message }) {
  return (
    <View style={{ padding: 10 }}>
      <Text style={{ fontWeight: "bold" }}>{message.user}</Text>
      <Text>{message.text}</Text>
    </View>
  );
}
