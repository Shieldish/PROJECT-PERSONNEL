import { BorderRadius, FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const postTypes = [
  {
    id: "still",
    icon: "camera" as const,
    label: "Still",
    description: "Share a photo or text post",
    color: "#0FA958",
  },
  {
    id: "animation",
    icon: "videocam" as const,
    label: "Animation",
    description: "Share a video or animated content",
    color: "#F4C430",
  },
  {
    id: "contracte",
    icon: "document-text" as const,
    label: "Contracte",
    description: "Share a contract or document",
    color: "#6C63FF",
  },
];

export default function CreateScreen() {
  const { colors } = useTheme();
  const [selectedType, setSelectedType] = useState("still");
  const [content, setContent] = useState("");

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
          <Text style={[styles.title, { color: colors.text }]}>Create</Text>
          <TouchableOpacity
            style={[
              styles.publishBtn,
              {
                backgroundColor:
                  content.length > 0 ? colors.primary : colors.primary + "40",
              },
            ]}
            activeOpacity={0.7}
            disabled={content.length === 0}
          >
            <Text style={styles.publishText}>Publish</Text>
          </TouchableOpacity>
        </View>

        {/* Post Type Selection */}
        <View style={styles.typeSection}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            POST TYPE
          </Text>
          <View style={styles.typeRow}>
            {postTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeCard,
                  {
                    backgroundColor:
                      selectedType === type.id
                        ? type.color + "15"
                        : colors.card,
                    borderColor:
                      selectedType === type.id ? type.color : colors.border,
                  },
                ]}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.typeIconContainer,
                    { backgroundColor: type.color + "20" },
                  ]}
                >
                  <Ionicons name={type.icon} size={24} color={type.color} />
                </View>
                <Text style={[styles.typeLabel, { color: colors.text }]}>
                  {type.label}
                </Text>
                <Text style={[styles.typeDesc, { color: colors.textMuted }]}>
                  {type.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Content Input */}
        <View style={styles.inputSection}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            CONTENT
          </Text>
          <View
            style={[
              styles.inputContainer,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <TextInput
              style={[styles.textInput, { color: colors.text }]}
              placeholder="What's on your mind? Share your thoughts..."
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              value={content}
              onChangeText={setContent}
            />
            <View
              style={[
                styles.inputFooter,
                { borderTopColor: colors.borderLight },
              ]}
            >
              <Text style={[styles.charCount, { color: colors.textMuted }]}>
                {content.length}/500
              </Text>
            </View>
          </View>
        </View>

        {/* Media Attachments */}
        <View style={styles.mediaSection}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            ATTACHMENTS
          </Text>
          <View style={styles.mediaRow}>
            <TouchableOpacity
              style={[
                styles.mediaBtn,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="image-outline" size={28} color={colors.primary} />
              <Text
                style={[styles.mediaBtnText, { color: colors.textSecondary }]}
              >
                Photo
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.mediaBtn,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons
                name="videocam-outline"
                size={28}
                color={colors.secondary}
              />
              <Text
                style={[styles.mediaBtnText, { color: colors.textSecondary }]}
              >
                Video
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.mediaBtn,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="document-outline" size={28} color="#6C63FF" />
              <Text
                style={[styles.mediaBtnText, { color: colors.textSecondary }]}
              >
                File
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.mediaBtn,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="location-outline" size={28} color="#EF4444" />
              <Text
                style={[styles.mediaBtnText, { color: colors.textSecondary }]}
              >
                Location
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Audience */}
        <View style={styles.audienceSection}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            AUDIENCE
          </Text>
          <TouchableOpacity
            style={[
              styles.audienceBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            activeOpacity={0.7}
          >
            <Ionicons name="globe-outline" size={22} color={colors.primary} />
            <View style={styles.audienceInfo}>
              <Text style={[styles.audienceTitle, { color: colors.text }]}>
                Public
              </Text>
              <Text style={[styles.audienceDesc, { color: colors.textMuted }]}>
                Anyone can see this post
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  publishBtn: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  publishText: {
    color: "#fff",
    fontSize: FontSize.md,
    fontWeight: "700",
  },
  typeSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  sectionLabel: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: Spacing.md,
  },
  typeRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  typeCard: {
    flex: 1,
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
  },
  typeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  typeLabel: {
    fontSize: FontSize.sm,
    fontWeight: "700",
    marginBottom: 2,
  },
  typeDesc: {
    fontSize: 10,
    textAlign: "center",
    lineHeight: 14,
  },
  inputSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  inputContainer: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  textInput: {
    padding: Spacing.lg,
    fontSize: FontSize.md,
    minHeight: 140,
    lineHeight: 22,
  },
  inputFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: Spacing.sm,
    borderTopWidth: 1,
  },
  charCount: {
    fontSize: FontSize.xs,
  },
  mediaSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  mediaRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  mediaBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: 6,
  },
  mediaBtnText: {
    fontSize: FontSize.xs,
    fontWeight: "600",
  },
  audienceSection: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: 120,
  },
  audienceBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  audienceInfo: {
    flex: 1,
  },
  audienceTitle: {
    fontSize: FontSize.md,
    fontWeight: "600",
  },
  audienceDesc: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
});
