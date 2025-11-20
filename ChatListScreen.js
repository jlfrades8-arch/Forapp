import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  RefreshControl,
  TextInput,
  Image,
} from "react-native";
import { getChatUsers, getUnreadCount } from "./database";

const ChatListScreen = ({ currentUser, onSelectUser, onBack }) => {
  const [users, setUsers] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadUsers();
    loadUnreadCount();
  }, []);

  const loadUsers = async () => {
    const userList = await getChatUsers(currentUser.id);
    setUsers(userList);
  };

  const loadUnreadCount = async () => {
    const count = await getUnreadCount(currentUser.id);
    setUnreadCount(count);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    await loadUnreadCount();
    setRefreshing(false);
  };

  const renderUser = ({ item }) => (
    <TouchableOpacity style={styles.userCard} onPress={() => onSelectUser(item)} activeOpacity={0.8}>
      <Image
        source={{
          uri:
            item.profilePic ||
            `https://picsum.photos/seed/${item.id}/60/60`,
        }}
        style={styles.avatar}
      />
      <View style={styles.userInfo}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.email}>{item.email}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chats</Text>
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput placeholder="Search chats..." placeholderTextColor="#999" style={styles.searchInput} />
      </View>

      {/* Users */}
      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No users available to chat</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F7FB" },
  header: { flexDirection: "row", alignItems: "center", padding: 15, backgroundColor: "#4F46E5", borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  backText: { fontSize: 36, color: "#E0E7FF", fontWeight: "700", marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#E0E7FF", flex: 1 },
  badge: { backgroundColor: "#FF3B30", borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2, minWidth: 24, alignItems: "center" },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  searchContainer: { backgroundColor: "#fff", margin: 10, borderRadius: 10, paddingHorizontal: 15 },
  searchInput: { height: 40, fontSize: 15, color: "#333" },
  listContent: { paddingHorizontal: 10, paddingBottom: 20 },
  userCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 15, marginBottom: 10, borderRadius: 14, elevation: 2 },
  avatar: { width: 55, height: 55, borderRadius: 27.5, marginRight: 15 },
  userInfo: { flex: 1 },
  username: { fontSize: 17, fontWeight: "600", color: "#222" },
  email: { fontSize: 14, color: "#777", marginTop: 2 },
  arrow: { fontSize: 26, color: "#ccc" },
  emptyContainer: { alignItems: "center", justifyContent: "center", paddingTop: 60 },
  emptyText: { fontSize: 16, color: "#999" },
});

export default ChatListScreen;