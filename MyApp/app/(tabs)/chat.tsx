import ConversationItem from "@/components/ConversationItem";
import { BorderRadius, FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { conversations } from "@/data/mockData";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ChatScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter((c) =>
    c.user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
            {totalUnread > 0 && (
              <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                {totalUnread} unread message{totalUnread > 1 ? "s" : ""}
              </Text>
            )}
          </View>
          <TouchableOpacity
            style={[styles.newChatBtn, { backgroundColor: colors.primary }]}
            activeOpacity={0.7}
          >
            <Ionicons name="create-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.inputBackground },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search conversations..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Online Now */}
      <View style={styles.onlineSection}>
        <Text style={[styles.onlineTitle, { color: colors.textSecondary }]}>
          Online Now
        </Text>
        <FlatList
          horizontal
          data={conversations.filter((c) => c.user.isOnline)}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.onlineList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.onlineItem}
              onPress={() =>
                router.push({ pathname: "/chat-room", params: { id: item.id } })
              }
              activeOpacity={0.7}
            >
              <View style={styles.onlineAvatarContainer}>
                <View
                  style={[styles.onlineAvatar, { borderColor: colors.primary }]}
                >
                  <Text style={styles.onlineEmoji}>
                    {item.user.name.charAt(0)}
                  </Text>
                </View>
                <View
                  style={[
                    styles.onlineDot,
                    {
                      backgroundColor: colors.online,
                      borderColor: colors.background,
                    },
                  ]}
                />
              </View>
              <Text
                style={[styles.onlineName, { color: colors.textSecondary }]}
                numberOfLines={1}
              >
                {item.user.name.split(" ")[0]}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Conversations */}
      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationItem
            conversation={item}
            onPress={(c) =>
              router.push({ pathname: "/chat-room", params: { id: c.id } })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="chatbubbles-outline"
              size={48}
              color={colors.textMuted}
            />
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              No conversations found
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 55,
    paddingBottom: Spacing.sm,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  newChatBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    height: 42,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.md,
    height: "100%",
  },
  onlineSection: {
    paddingVertical: Spacing.md,
  },
  onlineTitle: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    letterSpacing: 1,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
    textTransform: "uppercase",
  },
  onlineList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },
  onlineItem: {
    alignItems: "center",
    width: 56,
  },
  onlineAvatarContainer: {
    position: "relative",
  },
  onlineAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0FA95820",
  },
  onlineEmoji: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0FA958",
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
  },
  onlineName: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: "500",
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: FontSize.md,
  },
});
