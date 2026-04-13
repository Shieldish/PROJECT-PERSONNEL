import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { OnboardingSlide as OnboardingSlideType } from "../constants/onboardingSlides";
import { useTheme } from "../context/ThemeContext";

interface Props {
  slide: OnboardingSlideType;
  width: number;
}

export default function OnboardingSlide({ slide, width }: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { width }]}>
      <Image
        source={slide.illustration}
        style={styles.illustration}
        resizeMode="contain"
      />
      <Text style={[styles.headline, { color: colors.text }]}>
        {slide.headline}
      </Text>
      <Text style={[styles.body, { color: colors.textSecondary }]}>
        {slide.body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  illustration: {
    width: 240,
    height: 240,
    marginBottom: 40,
  },
  headline: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  body: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
});
