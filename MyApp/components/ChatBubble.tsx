import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '@/constants/theme';
import { Message } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ChatBubbleProps {
  message: Message;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];
  const isMe = message.sender === 'me';

  return (
    <View style={[styles.container, isMe ? styles.myContainer : styles.otherContainer]}>
      <View
        style={[
          styles.bubble,
          isMe
            ? [styles.myBubble, { backgroundColor: colors.primary }]
            : [styles.otherBubble, { backgroundColor: colors.surfaceElevated }],
        ]}
      >
        <Text style={[styles.text, { color: isMe ? '#fff' : colors.text }]}>
          {message.text}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.time, { color: isMe ? 'rgba(255,255,255,0.7)' : colors.textMuted }]}>
            {message.timestamp}
          </Text>
          {isMe && (
            <Text style={[styles.readStatus, { color: message.read ? '#B0FFD0' : 'rgba(255,255,255,0.5)' }]}>
              {message.read ? '✓✓' : '✓'}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    marginVertical: 3,
  },
  myContainer: {
    alignItems: 'flex-end',
  },
  otherContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: 6,
  },
  myBubble: {
    borderRadius: BorderRadius.lg,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    borderRadius: BorderRadius.lg,
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: FontSize.md,
    lineHeight: 21,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
    gap: 4,
  },
  time: {
    fontSize: 10,
  },
  readStatus: {
    fontSize: 10,
    fontWeight: '700',
  },
});
