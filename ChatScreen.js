import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { getMessages, sendMessage, markMessagesAsRead } from "./database";

const ChatScreen = ({ currentUser, selectedUser, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const flatListRef = useRef(null);

  useEffect(() => {
    loadMessages();
    markAsRead();

    const interval = setInterval(loadMessages, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadMessages = async () => {
    const msgs = await getMessages(currentUser.id, selectedUser.id);
    setMessages(Array.isArray(msgs) ? msgs : []);
  };

  const markAsRead = async () => {
    if (selectedUser?.id && currentUser?.id) {
      await markMessagesAsRead(selectedUser.id, currentUser.id);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim()) return;

    const result = await sendMessage(
      currentUser.id,
      selectedUser.id,
      newMessage.trim()
    );

    if (result?.success) {
      setNewMessage("");
      await loadMessages();
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  const renderMessage = ({ item }) => {
    const isMyMessage = item.sender_id === currentUser.id;
    return (
      <View style={[styles.messageContainer, isMyMessage ? styles.myMessage : styles.theirMessage]}>
        <View style={[styles.messageBubble, isMyMessage ? styles.myBubble : styles.theirBubble]}>
          <Text style={[styles.messageText, isMyMessage ? styles.myText : styles.theirText]}>
            {item.message}
          </Text>
          <Text style={[styles.timeText, isMyMessage ? styles.myTimeText : styles.theirTimeText]}>
            {new Date(item.created_at || Date.now()).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
          {selectedUser?.profilePic ? (
            <Image source={{ uri: selectedUser.profilePic }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: "#D1D5DB", justifyContent: "center", alignItems: "center" }]}>
              <Text style={{ color: "#fff", fontWeight: "700" }}>
                {selectedUser?.username?.charAt(0)?.toUpperCase() || "U"}
              </Text>
            </View>
          )}
          <Text style={styles.headerTitle}>{selectedUser?.username || "Unknown"}</Text>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item, index) => (item.id?.toString() || index.toString())}
          contentContainerStyle={styles.messagesContainer}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No messages yet. Start the conversation!</Text>
            </View>
          }
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!newMessage.trim()}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F7FB" },
  header: { flexDirection: "row", alignItems: "center", padding: 15, backgroundColor: "#4F46E5", borderBottomLeftRadius: 20, borderBottomRightRadius: 20, elevation: 4 },
  backButton: { marginRight: 12 },
  backText: { fontSize: 36, color: "#E0E7FF", fontWeight: "700" }, // bigger
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#E0E7FF" },
  messagesContainer: { padding: 15, flexGrow: 1 },
  messageContainer: { marginBottom: 15, maxWidth: "80%" },
  myMessage: { alignSelf: "flex-end" },
  theirMessage: { alignSelf: "flex-start" },
  messageBubble: { padding: 12, borderRadius: 15 },
  myBubble: { backgroundColor: "#4F46E5", borderBottomRightRadius: 5 },
  theirBubble: { backgroundColor: "#fff", borderBottomLeftRadius: 5 },
  messageText: { fontSize: 16, lineHeight: 20 },
  myText: { color: "#fff" },
  theirText: { color: "#1F2937" },
  timeText: { fontSize: 11, marginTop: 5 },
  myTimeText: { color: "rgba(255, 255, 255, 0.7)", textAlign: "right" },
  theirTimeText: { color: "#999" },
  emptyContainer: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 100 },
  emptyText: { fontSize: 16, color: "#888", textAlign: "center" },
  inputContainer: { flexDirection: "row", padding: 10, backgroundColor: "#fff", borderTopWidth: 1, borderTopColor: "#e0e0e0", alignItems: "center" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, marginRight: 10, maxHeight: 100, fontSize: 16, backgroundColor: "#F9FAFB" },
  sendButton: { backgroundColor: "#4F46E5", borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10 },
  sendButtonDisabled: { backgroundColor: "#ccc" },
  sendButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});

export default ChatScreen;