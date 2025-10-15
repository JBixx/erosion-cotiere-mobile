import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInUp } from "react-native-reanimated";
import Ionicons from "react-native-vector-icons/Ionicons";

const COLORS = {
  primary: "#0B3D91",
  secondary: "#4D91FF",
  accent: "#FFD700",
  background: "#F5F7FA",
  cardBackground: "#FFFFFF",
  textPrimary: "#1A202C",
  textSecondary: "#4A5568",
  border: "#E2E8F0",
  userBubble: "#E0F2F7",
  botBubble: "#FFFFFF",
  inputBackground: "#FFFFFF",
};

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Bonjour 👋 Comment puis-je vous aider ?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // ⚡ Mets ici l'IP de ton backend FastAPI si tu testes depuis ton téléphone
      const response = await fetch("http://192.168.1.68:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      if (!response.ok) throw new Error("Erreur backend");

      const data = await response.json();

      const botMessage = {
        id: Date.now().toString(),
        text: data.response || "⚠️ Pas de réponse de l'IA",
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: "❌ Impossible de contacter l'IA.",
          sender: "bot",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }) => (
    <Animated.View
      entering={FadeInUp.springify().stiffness(80)}
      style={[
        styles.messageContainer,
        item.sender === "user" ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.sender === "user" && { color: COLORS.textPrimary },
        ]}
      >
        {item.text}
      </Text>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <Text style={styles.title}>Assistance Chat</Text>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === "ios" ? 95 : 0}
      >
        {/* Zone messages */}
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatArea}
          keyboardShouldPersistTaps="handled"
        />

        {/* Loader pendant la réponse */}
        {loading && (
          <ActivityIndicator
            size="small"
            color={COLORS.primary}
            style={{ marginBottom: 10 }}
          />
        )}

        {/* Zone input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Écrivez un message..."
            placeholderTextColor={COLORS.textSecondary}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={24} color={COLORS.cardBackground} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: COLORS.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  chatArea: {
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  messageContainer: {
    maxWidth: "75%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  userMessage: {
    backgroundColor: COLORS.userBubble,
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },
  botMessage: {
    backgroundColor: COLORS.botBubble,
    alignSelf: "flex-start",
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 15,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
    alignItems: "center",
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.inputBackground,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 25,
    marginRight: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  sendText: {
    color: COLORS.cardBackground,
    fontWeight: "bold",
    fontSize: 16,
  },
});
