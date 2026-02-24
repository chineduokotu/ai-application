import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

import { colors, spacing, typography } from "../../theme";
import { Button } from "../../components/ui/Button";
import {
  MainDrawerParamList,
  RootStackParamList,
} from "../../navigation/types";

type PersonalizationScreenProps = NativeStackScreenProps<
  MainDrawerParamList,
  "Personalization"
>;

type CommunicationStyle = "professional" | "friendly" | "balanced" | "creative";

export function PersonalizationScreen({
  navigation,
}: PersonalizationScreenProps) {
  const rootNavigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [nickname, setNickname] = useState("");
  const [selectedStyle, setSelectedStyle] =
    useState<CommunicationStyle>("professional");

  const handleBack = () => {
    navigation.goBack();
  };

  const handleContinue = () => {
    // Save personalization details
    navigation.goBack();
  };

  const stylesOptions = [
    {
      id: "professional" as CommunicationStyle,
      label: "Professional",
      icon: <Feather name="briefcase" size={20} color="#0052CC" />,
    },
    {
      id: "friendly" as CommunicationStyle,
      label: "Friendly",
      icon: <Feather name="smile" size={20} color="#F5A623" />,
    },
    {
      id: "balanced" as CommunicationStyle,
      label: "Balanced",
      icon: (
        <MaterialCommunityIcons
          name="scale-balance"
          size={20}
          color="#00A3BF"
        />
      ),
    },
    {
      id: "creative" as CommunicationStyle,
      label: "Creative",
      icon: (
        <MaterialCommunityIcons
          name="palette-swatch-outline"
          size={20}
          color="#036B3A"
        />
      ),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={handleBack}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Personalization</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        {/* Nickname Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="user" size={20} color={colors.textPrimary} />
            <Text style={styles.sectionTitle}>What should we call you?</Text>
          </View>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter a nickname"
              placeholderTextColor="#A0A0A0"
              value={nickname}
              onChangeText={setNickname}
            />
          </View>
        </View>

        {/* Communication Style Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="message-text-outline"
              size={20}
              color={colors.textPrimary}
            />
            <Text style={styles.sectionTitle}>Communication Style</Text>
          </View>

          <View style={styles.gridContainer}>
            {stylesOptions.map((option) => (
              <Pressable
                key={option.id}
                style={[
                  styles.gridItem,
                  selectedStyle === option.id && styles.gridItemSelected,
                ]}
                onPress={() => setSelectedStyle(option.id)}
              >
                <View style={styles.iconWrapper}>{option.icon}</View>
                <Text style={styles.gridItemLabel}>{option.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Ready Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconContainer}>
              <Feather name="zap" size={16} color="#036B3A" />
            </View>
            <Text style={styles.cardTitle}>Your AI is ready to:</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.bulletItem}>
              • Adapt to your communication style.
            </Text>
            <Text style={styles.bulletItem}>
              • Learn for your interactions.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          style={styles.continueButton}
          labelStyle={styles.continueLabel}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E8F1EC", // Soft green background
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    ...typography.bodyStrong,
    fontSize: 18,
    color: "#2A3C32",
  },
  headerRight: {
    width: 44,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: 100, // Space for bottom button
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: "#2A3C32",
    marginLeft: spacing.sm,
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    height: 56,
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#036B3A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  input: {
    flex: 1,
    ...typography.body,
    fontSize: 16,
    color: "#2A3C32",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  gridItem: {
    width: "48%",
    backgroundColor: "#F7FCF9", // Slightly off-white for unselected
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: "#D8E5DF",
    alignItems: "flex-start",
  },
  gridItemSelected: {
    backgroundColor: "#E8F4EE", // Highlight background
    borderColor: "#036B3A", // Brand green border
  },
  iconWrapper: {
    marginBottom: spacing.sm,
  },
  gridItemLabel: {
    ...typography.bodyStrong,
    fontSize: 14,
    color: "#2A3C32",
  },
  card: {
    backgroundColor: "#DDEFDF", // Match the light card background shown in screenshot
    borderRadius: 16,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: "#C3DFCC",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  cardIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
  },
  cardTitle: {
    ...typography.bodyStrong,
    fontSize: 14,
    color: "#2A3C32",
  },
  cardContent: {
    paddingLeft: 32, // Indent bullets under title
  },
  bulletItem: {
    ...typography.body,
    fontSize: 14,
    color: "#2A3C32",
    lineHeight: 20,
  },
  bottomContainer: {
    position: "absolute",
    bottom: spacing.xxl,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  continueButton: {
    width: "100%",
    minHeight: 56,
    borderRadius: 30,
    backgroundColor: "#036B3A",
  },
  continueLabel: {
    fontSize: 16,
    fontWeight: "700",
  },
});
