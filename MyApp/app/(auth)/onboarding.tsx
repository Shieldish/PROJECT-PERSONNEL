import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
    ViewToken,
} from "react-native";
import OnboardingSlide from "../../components/OnboardingSlide";
import PaginationDots from "../../components/PaginationDots";
import PrimaryButton from "../../components/PrimaryButton";
import SettingsBottomSheet from "../../components/SettingsBottomSheet";
import { ONBOARDING_SLIDES } from "../../constants/onboardingSlides";
import { useTheme } from "../../context/ThemeContext";

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const flatListRef = useRef<FlatList>(null);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === ONBOARDING_SLIDES.length - 1;

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const goToNext = () => {
    if (!isLast) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const goToPrev = () => {
    if (!isFirst) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    }
  };

  const navigateToRegister = () => {
    router.push("/(auth)/register" as any);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header row: Skip (left) + Settings (right) */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={navigateToRegister}
          style={styles.skipButton}
          accessibilityLabel="Skip onboarding"
        >
          <Text style={[styles.skipText, { color: colors.primary }]}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSettingsVisible(true)}
          style={styles.settingsButton}
          accessibilityLabel="Open settings"
        >
          <Text style={[styles.settingsIcon, { color: colors.icon }]}>⚙</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OnboardingSlide slide={item} width={width} />
        )}
        horizontal
        pagingEnabled
        scrollEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        style={styles.flatList}
      />

      {/* Pagination dots */}
      <PaginationDots
        count={ONBOARDING_SLIDES.length}
        activeIndex={currentIndex}
      />

      {/* Navigation buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          onPress={goToPrev}
          style={[styles.backButton, isFirst && styles.hidden]}
          disabled={isFirst}
          accessibilityLabel="Go back"
        >
          <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
        </TouchableOpacity>

        <View style={styles.nextContainer}>
          {isLast ? (
            <PrimaryButton title="Get Started" onPress={navigateToRegister} />
          ) : (
            <PrimaryButton title="Next" onPress={goToNext} />
          )}
        </View>
      </View>

      <SettingsBottomSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
      />
    </SafeAreaView>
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
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  skipButton: {
    padding: 8,
  },
  skipText: {
    fontSize: 16,
    fontWeight: "500",
  },
  settingsButton: {
    padding: 8,
  },
  settingsIcon: {
    fontSize: 24,
  },
  flatList: {
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 20,
    gap: 12,
  },
  backButton: {
    height: 52,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
  nextContainer: {
    flex: 1,
  },
});
