import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '@/constants/theme';
import { Post } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface PostCardProps {
  post: Post;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
  onShare?: (id: string) => void;
  onProfile?: (userId: string) => void;
}

export default function PostCard({ post, onLike, onComment, onShare, onProfile }: PostCardProps) {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const [liked, setLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [bookmarked, setBookmarked] = useState(post.isBookmarked);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    onLike?.(post.id);
  };

  const typeLabel = post.type === 'still' ? '📷 Still' : post.type === 'animation' ? '🎬 Animation' : '📄 Contracte';

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Header */}
      <TouchableOpacity style={styles.header} onPress={() => onProfile?.(post.user.id)} activeOpacity={0.7}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} contentFit="cover" />
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.text }]}>{post.user.name}</Text>
            {post.user.isOnline && <View style={[styles.onlineDot, { backgroundColor: colors.online }]} />}
          </View>
          <View style={styles.metaRow}>
            <Text style={[styles.username, { color: colors.textMuted }]}>{post.user.username}</Text>
            <Text style={[styles.dot, { color: colors.textMuted }]}>·</Text>
            <Text style={[styles.timeAgo, { color: colors.textMuted }]}>{post.timeAgo}</Text>
          </View>
        </View>
        <View style={[styles.typeBadge, { backgroundColor: colors.primary + '18' }]}>
          <Text style={[styles.typeText, { color: colors.primary }]}>{typeLabel}</Text>
        </View>
      </TouchableOpacity>

      {/* Content */}
      <Text style={[styles.content, { color: colors.text }]}>{post.content}</Text>

      {/* Image */}
      {post.image && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: post.image }}
            style={styles.postImage}
            contentFit="cover"
            transition={300}
          />
        </View>
      )}

      {/* Stats */}
      <View style={[styles.stats, { borderTopColor: colors.borderLight, borderBottomColor: colors.borderLight }]}>
        <Text style={[styles.statText, { color: colors.textMuted }]}>
          {liked ? '💛' : '❤️'} {likeCount.toLocaleString()} likes
        </Text>
        <Text style={[styles.statText, { color: colors.textMuted }]}>
          {post.comments} comments · {post.shares} shares
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike} activeOpacity={0.6}>
          <Ionicons
            name={liked ? 'heart' : 'heart-outline'}
            size={22}
            color={liked ? colors.secondary : colors.textMuted}
          />
          <Text style={[styles.actionText, { color: liked ? colors.secondary : colors.textMuted }]}>
            Like
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => onComment?.(post.id)} activeOpacity={0.6}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.textMuted} />
          <Text style={[styles.actionText, { color: colors.textMuted }]}>Comment</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => onShare?.(post.id)} activeOpacity={0.6}>
          <Ionicons name="share-social-outline" size={22} color={colors.textMuted} />
          <Text style={[styles.actionText, { color: colors.textMuted }]}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => setBookmarked(!bookmarked)} activeOpacity={0.6}>
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={bookmarked ? colors.primary : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  headerInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  username: {
    fontSize: FontSize.sm,
  },
  dot: {
    marginHorizontal: 4,
    fontSize: FontSize.sm,
  },
  timeAgo: {
    fontSize: FontSize.sm,
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  typeText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  content: {
    fontSize: FontSize.md,
    lineHeight: 22,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  imageContainer: {
    width: '100%',
  },
  postImage: {
    width: '100%',
    height: 280,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  statText: {
    fontSize: FontSize.sm,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    gap: 6,
  },
  actionText: {
    fontSize: FontSize.sm,
    fontWeight: '500',
  },
});
