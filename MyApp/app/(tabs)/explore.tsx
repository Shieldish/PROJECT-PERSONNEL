import { BorderRadius, FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { posts, users } from "@/data/mockData";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const trendingTopics = [
  { id: "1", tag: "#LegedeArt", posts: "12.5K posts" },
  { id: "2", tag: "#TechAfrica", posts: "8.2K posts" },
  { id: "3", tag: "#CreativeMinds", posts: "6.7K posts" },
  { id: "4", tag: "#MusicVibes", posts: "15.1K posts" },
  { id: "5", tag: "#FashionForward", posts: "9.3K posts" },
];

export default function ExploreScreen() {
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Explore</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.inputBackground },
          ]}
        >
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search people, posts, tags..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons
                name="close-circle"
                size={20}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={[1]}
        keyExtractor={() => "explore"}
        showsVerticalScrollIndicator={false}
        renderItem={() => (
          <View>
            {/* Suggested People */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Suggested for you
              </Text>
              <FlatList
                horizontal
                data={users}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.peopleList}
                renderItem={({ item }) => (
                  <View
                    style={[
                      styles.personCard,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.personAvatar}
                      contentFit="cover"
                    />
                    <Text
                      style={[styles.personName, { color: colors.text }]}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Text
                      style={[
                        styles.personUsername,
                        { color: colors.textMuted },
                      ]}
                      numberOfLines={1}
                    >
                      {item.username}
                    </Text>
                    <Text
                      style={[
                        styles.personFollowers,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {item.followers.toLocaleString()} followers
                    </Text>
                    <TouchableOpacity
                      style={[
                        styles.followBtn,
                        { backgroundColor: colors.primary },
                      ]}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.followBtnText}>Follow</Text>
                    </TouchableOpacity>
                  </View>
                )}
              />
            </View>

            {/* Trending Topics */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Trending 🔥
              </Text>
              {trendingTopics.map((topic) => (
                <TouchableOpacity
                  key={topic.id}
                  style={[
                    styles.topicItem,
                    { borderBottomColor: colors.borderLight },
                  ]}
                  activeOpacity={0.6}
                >
                  <View>
                    <Text style={[styles.topicTag, { color: colors.primary }]}>
                      {topic.tag}
                    </Text>
                    <Text
                      style={[styles.topicPosts, { color: colors.textMuted }]}
                    >
                      {topic.posts}
                    </Text>
                  </View>
                  <Ionicons
                    name="trending-up"
                    size={20}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              ))}
            </View>

            {/* Discover Grid */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Discover
              </Text>
              <View style={styles.grid}>
                {posts
                  .filter((p) => p.image)
                  .map((post, i) => (
                    <TouchableOpacity
                      key={post.id}
                      style={styles.gridItem}
                      activeOpacity={0.8}
                    >
                      <Image
                        source={{ uri: post.image }}
                        style={[
                          styles.gridImage,
                          i === 0 && styles.gridImageLarge,
                        ]}
                        contentFit="cover"
                        transition={300}
                      />
                      <View style={styles.gridOverlay}>
                        <View style={styles.gridStats}>
                          <Ionicons name="heart" size={14} color="#fff" />
                          <Text style={styles.gridStatText}>{post.likes}</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  ))}
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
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
  title: {
    fontSize: FontSize.xxl,
    fontWeight: "800",
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    height: 44,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.md,
    height: "100%",
  },
  section: {
    paddingTop: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  peopleList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  personCard: {
    width: 150,
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  personAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: Spacing.sm,
  },
  personName: {
    fontSize: FontSize.sm,
    fontWeight: "700",
    textAlign: "center",
  },
  personUsername: {
    fontSize: FontSize.xs,
    marginTop: 2,
  },
  personFollowers: {
    fontSize: FontSize.xs,
    marginTop: 4,
  },
  followBtn: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
  },
  followBtnText: {
    color: "#fff",
    fontSize: FontSize.sm,
    fontWeight: "700",
  },
  topicItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  topicTag: {
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  topicPosts: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: Spacing.lg,
    gap: 4,
  },
  gridItem: {
    position: "relative",
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
  },
  gridImage: {
    width: 120,
    height: 120,
  },
  gridImageLarge: {
    width: 180,
    height: 244,
  },
  gridOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  gridStats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  gridStatText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 100,
  },
});
