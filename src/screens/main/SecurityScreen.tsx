import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Platform,
  ScrollView,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { DrawerNavigationProp } from "@react-navigation/drawer";

import { colors, spacing, typography, borderRadius } from "../../theme";
import { MainDrawerParamList } from "../../navigation/types";

export function SecurityScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();
  const [isFaceIdEnabled, setIsFaceIdEnabled] = useState(true);

  const handleBack = () => {
    navigation.navigate("Settings");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onPress={handleBack}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Security</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <Text style={styles.sectionTitle}>Payment pin</Text>
        <View style={styles.card}>
          <SecurityItem
            label="Change Pin"
            onPress={() => console.log("Change Pin pressed")}
          />
          <View style={styles.divider} />
          <SecurityItem
            label="Forgot Pin"
            onPress={() => console.log("Forgot Pin pressed")}
          />
        </View>

        <Text style={styles.sectionTitle}>Biometrics</Text>
        <View style={styles.card}>
          <View style={styles.biometricItem}>
            <Text style={styles.itemLabel}>Face ID</Text>
            <Switch
              value={isFaceIdEnabled}
              onValueChange={setIsFaceIdEnabled}
              trackColor={{ false: "#D1D1D1", true: colors.brandGreen }}
              thumbColor={Platform.OS === "ios" ? undefined : "#FFFFFF"}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SecurityItem({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.item}>
      <Text style={styles.itemLabel}>{label}</Text>
      <Feather name="chevron-right" size={20} color="#B0B0B0" />
    </Pressable>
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
    paddingTop: spacing.md,
  },
  sectionTitle: {
    ...typography.bodyStrong,
    fontSize: 18,
    color: "#2A3C32",
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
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
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  biometricItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  itemLabel: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: "#2A3C32",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5EBE7",
  },
});
