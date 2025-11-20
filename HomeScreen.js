import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from "react-native";

const HomeScreen = ({ user, onLogout, onOpenChat }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          {/* Sample Avatar Image */}
          <Image
            source={require("./assets/myphoto.jpg")}
            style={styles.avatarContainer}
          />

          <Text style={styles.welcomeText}>Welcome!</Text>
          <Text style={styles.usernameText}>{user.username}</Text>
        </View>

        {/* Account Info */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Username:</Text>
            <Text style={styles.value}>{user.username}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>User ID:</Text>
            <Text style={styles.value}>{user.id}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.chatButton} onPress={onOpenChat}>
          <Text style={styles.chatButtonText}>💬 Open Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E0F7FA" },
  content: { flex: 1, padding: 20, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 40 },
  backButton: { alignSelf: "flex-start", marginBottom: 15 },
  backText: { fontSize: 36, color: "#007AFF", fontWeight: "600" },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    resizeMode: "cover",
  },
  welcomeText: { fontSize: 28, fontWeight: "700", color: "#007AFF", marginBottom: 8 },
  usernameText: { fontSize: 22, color: "#007AFF", fontWeight: "600" },
  infoContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
  },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  label: { fontSize: 16, color: "#666", fontWeight: "500" },
  value: { fontSize: 16, color: "#333", fontWeight: "600" },
  chatButton: { backgroundColor: "#007AFF", padding: 15, borderRadius: 10, alignItems: "center", marginBottom: 15 },
  chatButtonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
  logoutButton: { backgroundColor: "#FF3B30", padding: 15, borderRadius: 10, alignItems: "center" },
  logoutButtonText: { color: "#fff", fontSize: 17, fontWeight: "600" },
});

export default HomeScreen;