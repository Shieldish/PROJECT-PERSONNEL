import PostCard from "@/components/PostCard";
import StoryReel from "@/components/StoryReel";
import { BorderRadius, FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { posts, stories } from "@/data/mockData";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function HomeScreen() {
  const { colors } = useTheme();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const renderHeader = () => (
    <View>
      {/* App Header */}
      <View style={[styles.appHeader, { backgroundColor: colors.background }]}>
        <Text style={[styles.logo, { color: colors.primary }]}>LEGEDE</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[
              styles.headerBtn,
              { backgroundColor: colors.surfaceElevated },
            ]}
          >
            <Ionicons name="heart-outline" size={22} color={colors.text} />
            <View
              style={[styles.notifDot, { backgroundColor: colors.secondary }]}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.headerBtn,
              { backgroundColor: colors.surfaceElevated },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={colors.text}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stories */}
      <StoryReel stories={stories} />

      {/* Post Type Filter */}
      <View style={styles.filterRow}>
        {["All", "📷 Still", "🎬 Animation", "📄 Contracte"].map(
          (filter, i) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterChip,
                {
                  backgroundColor:
                    i === 0 ? colors.primary : colors.surfaceElevated,
                  borderColor: i === 0 ? colors.primary : colors.border,
                },
              ]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: i === 0 ? "#fff" : colors.textSecondary },
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ),
        )}
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: 50,
    paddingBottom: Spacing.md,
  },
  logo: {
    fontSize: FontSize.xxl,
    fontWeight: "900",
    letterSpacing: 2,
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  filterText: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 100,
  },
});
