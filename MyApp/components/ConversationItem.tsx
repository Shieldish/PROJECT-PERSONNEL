import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Colors, Spacing, BorderRadius, FontSize } from '@/constants/theme';
import { Conversation } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ConversationItemProps {
  conversation: Conversation;
  onPress?: (conversation: Conversation) => void;
}

export default function ConversationItem({ conversation, onPress }: ConversationItemProps) {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const hasUnread = conversation.unreadCount > 0;

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: hasUnread ? colors.primary + '08' : 'transparent' }]}
      onPress={() => onPress?.(conversation)}
      activeOpacity={0.6}
    >
      <View style={styles.avatarContainer}>
        <Image source={{ uri: conversation.user.avatar }} style={styles.avatar} contentFit="cover" />
        {conversation.user.isOnline && (
          <View style={[styles.onlineDot, { backgroundColor: colors.online, borderColor: colors.background }]} />
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {conversation.user.name}
          </Text>
          <Text style={[styles.time, { color: hasUnread ? colors.primary : colors.textMuted }]}>
            {conversation.lastMessageTime}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <Text
            style={[
              styles.lastMessage,
              { color: hasUnread ? colors.text : colors.textMuted },
              hasUnread && styles.unreadMessage,
            ]}
            numberOfLines={1}
          >
            {conversation.lastMessage}
          </Text>
          {hasUnread && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]}>
              <Text style={styles.badgeText}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2.5,
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: '700',
    flex: 1,
  },
  time: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    marginLeft: Spacing.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: FontSize.sm,
    flex: 1,
  },
  unreadMessage: {
    fontWeight: '600',
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: Spacing.sm,
  },
  badgeText: {
    color: '#fff',
    fontSize: FontSize.xs,
    fontWeight: '700',
  },
});
