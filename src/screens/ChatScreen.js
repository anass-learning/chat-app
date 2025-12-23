import { useEffect, useState } from "react";
import { View, FlatList, TextInput, Button } from "react-native";
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";
import { db, auth } from "../firebase";
import MessageItem from "../components/MessageItem";

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt", "asc"));
    const unsub = onSnapshot(q, snapshot => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, []);

  const sendMessage = async () => {
    await addDoc(collection(db, "messages"), {
      text,
      user: auth.currentUser.email,
      createdAt: new Date()
    });
    setText("");
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={messages}
        renderItem={({ item }) => <MessageItem message={item} />}
        keyExtractor={item => item.id}
      />

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message..."
      />
      <Button title="Send" onPress={sendMessage} />
    </View>
  );
}
