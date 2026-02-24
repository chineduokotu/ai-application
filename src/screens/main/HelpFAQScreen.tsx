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
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { MainDrawerParamList } from "../../navigation/types";
import { colors, spacing, typography } from "../../theme";

const POPULAR_QUESTIONS = [
  "How do I send money using AI?",
  "Why was my transaction declined?",
  "How do I save to my beneficiary?",
  "How do I cancel Pending Transfer?",
  "How does the AI Assistant work?",
];

export function HelpFAQScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSupport = () => {
    // Escalate to human support
  };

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
        <Text style={styles.headerTitle}>Help/FAQ</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <Text style={styles.greetingText}>How can we help you?</Text>

        <View style={styles.searchContainer}>
          <Feather
            name="search"
            size={20}
            color="#A0A0A0"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search help topics"
            placeholderTextColor="#A0A0A0"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.sectionHeaderContainer}>
          <Text style={styles.sectionHeader}>POPULAR QUESTIONS</Text>
          <View style={styles.sectionLine} />
        </View>

        <View style={styles.card}>
          {POPULAR_QUESTIONS.map((question, index) => (
            <React.Fragment key={index}>
              <Pressable
                style={styles.questionItem}
                onPress={() => {}}
                accessibilityRole="button"
              >
                <Text style={styles.questionText}>{question}</Text>
                <Feather name="chevron-right" size={20} color="#B0B0B0" />
              </Pressable>
              {index < POPULAR_QUESTIONS.length - 1 && (
                <View style={styles.divider} />
              )}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Pressable style={styles.supportButton} onPress={handleSupport}>
          <MaterialCommunityIcons
            name="message-text-outline"
            size={20}
            color="#FFFFFF"
          />
          <Text style={styles.supportButtonText}>
            Escalate to human support
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E8F1EC",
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
  greetingText: {
    ...typography.bodyStrong,
    fontSize: 18,
    color: "#2A3C32",
    marginBottom: spacing.md,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: spacing.md,
    height: 56,
    marginBottom: spacing.xl,
    ...Platform.select({
      ios: {
        shadowColor: "#036B3A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.02,
        shadowRadius: 12,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    fontSize: 16,
    color: "#2A3C32",
  },
  sectionHeaderContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  sectionHeader: {
    ...typography.bodyStrong,
    fontSize: 14,
    color: "#808A84",
    marginRight: spacing.sm,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#D0D9D4",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    ...Platform.select({
      ios: {
        shadowColor: "#036B3A",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.04,
        shadowRadius: 24,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  questionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  questionText: {
    ...typography.bodyMedium,
    fontSize: 15,
    color: "#2A3C32",
  },
  divider: {
    height: 1,
    backgroundColor: "#F0F4F2",
  },
  bottomContainer: {
    position: "absolute",
    bottom: spacing.xxl,
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  supportButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#036B3A",
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 24,
    width: "100%",
    ...Platform.select({
      ios: {
        shadowColor: "#036B3A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  supportButtonText: {
    ...typography.bodyStrong,
    color: "#FFFFFF",
    fontSize: 16,
    marginLeft: spacing.sm,
  },
});
