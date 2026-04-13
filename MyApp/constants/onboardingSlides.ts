import { ImageSourcePropType } from "react-native";

export interface OnboardingSlide {
  id: string;
  illustration: ImageSourcePropType;
  headline: string;
  body: string;
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: "1",
    illustration: require("../assets/images/splash-icon.png"),
    headline: "Connect with Your Community",
    body: "Join conversations, share moments, and stay close to the people who matter most.",
  },
  {
    id: "2",
    illustration: require("../assets/images/splash-icon.png"),
    headline: "Express Yourself Freely",
    body: "Create posts, share stories, and let your voice be heard in a safe, welcoming space.",
  },
  {
    id: "3",
    illustration: require("../assets/images/splash-icon.png"),
    headline: "Discover What Matters",
    body: "Explore trending topics, find new friends, and stay up to date with everything you care about.",
  },
  {
    id: "4",
    illustration: require("../assets/images/splash-icon.png"),
    headline: "Chat in Real Time",
    body: "Send messages, react to posts, and have meaningful conversations — all in one place.",
  },
];
