import { BorderRadius, Colors, FontSize, Spacing } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { currentUser, posts } from "@/data/mockData";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const menuItems = [
  {
    id: "1",
    icon: "bookmark-outline" as const,
    label: "Saved Posts",
    count: 12,
  },
  {
    id: "2",
    icon: "settings-outline" as const,
    label: "Settings",
    count: null,
  },
  {
    id: "3",
    icon: "shield-checkmark-outline" as const,
    label: "Privacy",
    count: null,
  },
  {
    id: "4",
    icon: "help-circle-outline" as const,
    label: "Help & Support",
    count: null,
  },
  {
    id: "5",
    icon: "information-circle-outline" as const,
    label: "About LEGEDE",
    count: null,
  },
];

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { signOut } = useAuth();
  const router = useRouter();
  const userPosts = posts.slice(0, 4);

  async function handleLogout() {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: signOut,
      },
    ]);
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push("/settings")}
        >
          <Ionicons name="settings-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View
        style={[
          styles.profileCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        {/* Banner */}
        <View style={[styles.banner, { backgroundColor: colors.primary }]}>
          <View style={styles.bannerPattern}>
            {[...Array(6)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.bannerCircle,
                  { opacity: 0.1, left: i * 60, top: (i % 2) * 20 },
                ]}
              />
            ))}
          </View>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatarRing, { borderColor: colors.card }]}>
            <Image
              source={{ uri: currentUser.avatar }}
              style={styles.avatar}
              contentFit="cover"
            />
            <View
              style={[
                styles.onlineIndicator,
                { backgroundColor: colors.online, borderColor: colors.card },
              ]}
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoSection}>
          <Text style={[styles.name, { color: colors.text }]}>
            {currentUser.name}
          </Text>
          <Text style={[styles.username, { color: colors.textMuted }]}>
            {currentUser.username}
          </Text>
          <Text style={[styles.bio, { color: colors.textSecondary }]}>
            {currentUser.bio}
          </Text>

          {/* Stats */}
          <View
            style={[styles.statsRow, { borderTopColor: colors.borderLight }]}
          >
            <TouchableOpacity style={styles.statItem} activeOpacity={0.6}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {currentUser.posts}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                Posts
              </Text>
            </TouchableOpacity>
            <View
              style={[
                styles.statDivider,
                { backgroundColor: colors.borderLight },
              ]}
            />
            <TouchableOpacity style={styles.statItem} activeOpacity={0.6}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {currentUser.followers.toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                Followers
              </Text>
            </TouchableOpacity>
            <View
              style={[
                styles.statDivider,
                { backgroundColor: colors.borderLight },
              ]}
            />
            <TouchableOpacity style={styles.statItem} activeOpacity={0.6}>
              <Text style={[styles.statNumber, { color: colors.text }]}>
                {currentUser.following}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                Following
              </Text>
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={[styles.editBtn, { backgroundColor: colors.primary }]}
              activeOpacity={0.7}
            >
              <Ionicons name="pencil" size={16} color="#fff" />
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.shareBtn,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="share-outline" size={18} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* My Posts Grid */}
      <View style={styles.postsSection}>
        <View style={styles.postsSectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            My Posts
          </Text>
          <TouchableOpacity>
            <Text style={[styles.seeAll, { color: colors.primary }]}>
              See All
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.postsGrid}>
          {userPosts.map((post) => (
            <TouchableOpacity
              key={post.id}
              style={styles.postGridItem}
              activeOpacity={0.8}
            >
              {post.image ? (
                <Image
                  source={{ uri: post.image }}
                  style={styles.postGridImage}
                  contentFit="cover"
                />
              ) : (
                <View
                  style={[
                    styles.postGridText,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.postGridContent, { color: colors.text }]}
                    numberOfLines={4}
                  >
                    {post.content}
                  </Text>
                </View>
              )}
              <View style={styles.postGridOverlay}>
                <View style={styles.postGridStat}>
                  <Ionicons name="heart" size={12} color="#fff" />
                  <Text style={styles.postGridStatText}>{post.likes}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Menu */}
      <View style={styles.menuSection}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuItem, { borderBottomColor: colors.borderLight }]}
            activeOpacity={0.6}
            onPress={() => {
              if (item.label === "Settings") router.push("/settings");
            }}
          >
            <Ionicons name={item.icon} size={22} color={colors.textSecondary} />
            <Text style={[styles.menuLabel, { color: colors.text }]}>
              {item.label}
            </Text>
            <View style={styles.menuRight}>
              {item.count && (
                <View
                  style={[
                    styles.menuBadge,
                    { backgroundColor: colors.primary + "20" },
                  ]}
                >
                  <Text
                    style={[styles.menuBadgeText, { color: colors.primary }]}
                  >
                    {item.count}
                  </Text>
                </View>
              )}
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textMuted}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        activeOpacity={0.6}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={22} color={Colors.dark.danger} />
        <Text style={[styles.logoutText, { color: Colors.dark.danger }]}>
          Log Out
        </Text>
      </TouchableOpacity>

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: 55,
    paddingBottom: Spacing.md,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: "800",
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  banner: {
    height: 100,
    overflow: "hidden",
  },
  bannerPattern: {
    flex: 1,
    position: "relative",
  },
  bannerCircle: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
  },
  avatarSection: {
    alignItems: "center",
    marginTop: -40,
  },
  avatarRing: {
    borderWidth: 4,
    borderRadius: 44,
    position: "relative",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 3,
  },
  infoSection: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: "800",
    marginTop: Spacing.sm,
  },
  username: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  bio: {
    fontSize: FontSize.md,
    textAlign: "center",
    marginTop: Spacing.sm,
    lineHeight: 21,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    width: "100%",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: FontSize.lg,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: FontSize.xs,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
  },
  actionRow: {
    flexDirection: "row",
    marginTop: Spacing.lg,
    gap: Spacing.sm,
    width: "100%",
  },
  editBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  editBtnText: {
    color: "#fff",
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  shareBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  postsSection: {
    paddingTop: Spacing.xl,
  },
  postsSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700",
  },
  seeAll: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  postsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: Spacing.lg,
    gap: 6,
  },
  postGridItem: {
    width: "48%",
    height: 160,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    position: "relative",
  },
  postGridImage: {
    width: "100%",
    height: "100%",
  },
  postGridText: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  postGridContent: {
    fontSize: FontSize.sm,
    lineHeight: 18,
  },
  postGridOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  postGridStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  postGridStatText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  menuSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    gap: Spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: "500",
  },
  menuRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  menuBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  menuBadgeText: {
    fontSize: FontSize.xs,
    fontWeight: "700",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  logoutText: {
    fontSize: FontSize.md,
    fontWeight: "600",
  },
});
