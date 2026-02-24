import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { ScreenContainer } from "../../components/common/ScreenContainer";
import { Button } from "../../components/ui/Button";
import { SocialAuthButton } from "../../components/ui/SocialAuthButton";
import { AuthStackParamList, RootStackParamList } from "../../navigation/types";
import { mockSignIn } from "../../services/mock/auth";
import { borderRadius, colors, spacing, typography } from "../../theme";

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, "Login">;
type AuthAction = "google" | "apple" | "continue" | null;

export function LoginScreen({ navigation }: LoginScreenProps) {
  const rootNavigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [activeAction, setActiveAction] = useState<AuthAction>(null);

  const navigateToMain = (): void => {
    rootNavigation.navigate("MainApp");
  };

  const handleAuthAction = async (
    action: Exclude<AuthAction, null>,
  ): Promise<void> => {
    try {
      setActiveAction(action);
      await mockSignIn(action);
      navigateToMain();
    } finally {
      setActiveAction(null);
    }
  };

  const handleSkip = (): void => {
    navigateToMain();
  };

  const handleSignUpPress = (): void => {
    navigation.navigate("SignUp");
  };

  const isBusy = activeAction !== null;

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.panel}>
        <View style={styles.headerBlock}>
          <Text style={styles.title}>Welcome back!</Text>
          <Text style={styles.subtitle}>Sign in to unlock full AI powers.</Text>
        </View>

        <View style={styles.socialBlock}>
          <SocialAuthButton
            provider="google"
            onPress={() => handleAuthAction("google")}
            loading={activeAction === "google"}
            disabled={isBusy}
          />
          <SocialAuthButton
            provider="apple"
            onPress={() => handleAuthAction("apple")}
            loading={activeAction === "apple"}
            disabled={isBusy}
          />
        </View>

        <View style={styles.ctaBlock}>
          <Button
            title="Continue"
            onPress={() => handleAuthAction("continue")}
            loading={activeAction === "continue"}
            disabled={isBusy}
            style={styles.continueButton}
            labelStyle={styles.continueLabel}
          />

          <Pressable
            accessibilityRole="button"
            onPress={handleSkip}
            disabled={isBusy}
            style={styles.skipButton}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={handleSkip}
            disabled={isBusy}
            style={styles.arrowButton}
          >
            <Feather name="arrow-right" size={24} color={colors.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            onPress={handleSignUpPress}
            disabled={isBusy}
          >
            <Text style={styles.accountText}>
              Already have an account?{" "}
              <Text style={styles.signUpText}>Sign up</Text>
            </Text>
          </Pressable>
          <Text style={styles.termsText}>
            By continuing you agree to our{" "}
            <Text style={styles.linkText}>terms of services</Text> and{" "}
            <Text style={styles.linkText}>privacy policies</Text>
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.authBackground,
    paddingTop: spacing.sm,
  },
  panel: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: 88,
    paddingBottom: spacing.md,
    borderTopLeftRadius: borderRadius.card,
    borderTopRightRadius: borderRadius.card,
  },
  headerBlock: {
    marginBottom: spacing.xl,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 40,
    lineHeight: 44,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    fontSize: 16,
    lineHeight: 22,
  },
  socialBlock: {
    gap: spacing.md,
    marginBottom: 56,
  },
  ctaBlock: {
    alignItems: "center",
    marginBottom: "auto",
  },
  continueButton: {
    width: "100%",
    minHeight: 58,
    borderRadius: 12,
  },
  continueLabel: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "700",
  },
  skipButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.xs,
  },
  skipText: {
    color: colors.textPrimary,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600",
  },
  arrowButton: {
    marginTop: 64,
    padding: spacing.xs,
  },
  arrowText: {
    color: colors.textPrimary,
    fontSize: 26,
    lineHeight: 28,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    gap: spacing.sm,
  },
  accountText: {
    ...typography.body,
    fontSize: 16,
    lineHeight: 22,
  },
  signUpText: {
    ...typography.link,
    fontSize: 16,
    lineHeight: 22,
  },
  termsText: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 19,
    textAlign: "center",
  },
  linkText: {
    color: colors.brandGreen,
    fontWeight: "600",
  },
});
