import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize } from '@/constants/theme';
import { Story } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface StoryReelProps {
  stories: Story[];
  onStoryPress?: (story: Story) => void;
  onAddStory?: () => void;
}

export default function StoryReel({ stories, onStoryPress, onAddStory }: StoryReelProps) {
  const colorScheme = useColorScheme() ?? 'dark';
  const colors = Colors[colorScheme];

  return (
    <View style={[styles.container, { borderBottomColor: colors.border }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {stories.map((story, index) => {
          const isCurrentUser = index === 0;
          return (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              onPress={() => isCurrentUser ? onAddStory?.() : onStoryPress?.(story)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.avatarRing,
                  {
                    borderColor: story.hasNew
                      ? colors.primary
                      : isCurrentUser
                      ? 'transparent'
                      : colors.border,
                  },
                ]}
              >
                <Image
                  source={{ uri: story.user.avatar }}
                  style={styles.avatar}
                  contentFit="cover"
                />
                {isCurrentUser && (
                  <View style={[styles.addButton, { backgroundColor: colors.primary }]}>
                    <Ionicons name="add" size={14} color="#fff" />
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.name,
                  { color: story.hasNew ? colors.text : colors.textMuted },
                ]}
                numberOfLines={1}
              >
                {isCurrentUser ? 'Your story' : story.user.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.lg,
  },
  storyItem: {
    alignItems: 'center',
    width: 72,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2.5,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1E1E2F',
  },
  name: {
    fontSize: FontSize.xs,
    marginTop: 4,
    fontWeight: '500',
    textAlign: 'center',
  },
});
