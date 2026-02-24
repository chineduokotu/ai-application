import { useNavigation } from "@react-navigation/native";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

import { colors, spacing, typography } from "../../theme";

import { DrawerNavigationProp } from "@react-navigation/drawer";
import { MainDrawerParamList } from "../../navigation/types";

export function SettingsScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();

  const handleBack = () => {
    navigation.navigate("Menu");
  };
  const handleSecurity = () => {
    navigation.navigate("Security");
  };

  const handleLogout = () => {
    // Navigate back to the AuthStack (Login)
    navigation.navigate("AuthStack" as any);
  };
  /* const handleAccountTier = () => {
    navigation.navigate("AccountTier");
  };
  const handleNotification = () => {
    navigation.navigate("Notification");
  };
  const handleAbout = () => {
    navigation.navigate("About");
  }; */
  const handleHelpFAQ = () => {
    navigation.navigate("HelpFAQ");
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
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <View style={styles.card}>
          <SettingItem
            icon={
              <MaterialCommunityIcons
                name="shield-outline"
                size={22}
                color={colors.brandGreen}
              />
            }
            label="Security/PIN"
            onPress={handleSecurity}
          />
          <View style={styles.divider} />
          <SettingItem
            icon={
              <MaterialCommunityIcons
                name="ribbon"
                size={22}
                color={colors.brandGreen}
              />
            }
            label="Account Tier"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingItem
            icon={<Feather name="bell" size={22} color={colors.brandGreen} />}
            label="Notification"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingItem
            icon={<Feather name="info" size={22} color={colors.brandGreen} />}
            label="About"
            onPress={() => {}}
          />
          <View style={styles.divider} />
          <SettingItem
            icon={
              <Feather name="help-circle" size={22} color={colors.brandGreen} />
            }
            label="Help/FAQ"
            onPress={handleHelpFAQ}
          />
          <View style={styles.divider} />
          <SettingItem
            icon={<Feather name="log-out" size={22} color="#E74C3C" />}
            label="Log out"
            onPress={handleLogout}
            isLogout
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingItem({
  icon,
  label,
  onPress,
  isLogout = false,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  isLogout?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.settingItem}
    >
      <View style={styles.settingItemLeft}>
        <View style={styles.iconContainer}>{icon}</View>
        <Text
          style={[
            styles.settingItemLabel,
            isLogout && styles.settingItemLabelLogout,
          ]}
        >
          {label}
        </Text>
      </View>
      {!isLogout && <Feather name="chevron-right" size={20} color="#B0B0B0" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E8F1EC", // Soft green background shown in the image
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
    color: "#2A3C32", // Darker text color matching the image for the header
  },
  headerRight: {
    width: 44,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl || 40,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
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
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  settingItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  iconContainer: {
    width: 24,
    alignItems: "center",
  },
  settingItemLabel: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: "#2A3C32", // Matching the text color from image
  },
  settingItemLabelLogout: {
    color: "#E74C3C",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5EBE7", // Subtle green-grey divider
    marginLeft: 40, // Start after the icon width + gap (24 + 16 = 40)
  },
});
