import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  Platform,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";

import { MainDrawerParamList } from "../../navigation/types";
import { borderRadius, colors, spacing, typography } from "../../theme";

type ProfileRow = {
  id: string;
  label: string;
  value?: string;
  icon: React.ReactNode;
};

const profileRows: ProfileRow[] = [
  {
    id: "email",
    label: "Email",
    value: "Chika@gmail.com",
    icon: <Feather name="mail" size={20} color={colors.brandGreen} />,
  },
  {
    id: "beneficiaries",
    label: "Saved Beneficiaries (5)",
    icon: (
      <MaterialCommunityIcons
        name="clipboard-account-outline"
        size={20}
        color={colors.brandGreen}
      />
    ),
  },
  {
    id: "languages",
    label: "Languages",
    icon: <Feather name="globe" size={20} color={colors.brandGreen} />,
  },
  {
    id: "personalization",
    label: "Personalization",
    icon: <Feather name="user-check" size={20} color={colors.brandGreen} />,
  },
];

import { useUser } from "../../context/UserContext";

export function ProfileScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();

  const { avatarUri, setAvatarUri, username, setUsername, fullName } =
    useUser();
  const [isPickingImage, setIsPickingImage] = useState(false);
  const [isEditingUsername, setIsEditingUsername] = useState(false);

  const goBackToMenu = (): void => {
    navigation.navigate("Menu");
  };

  const handlePickImage = async () => {
    try {
      setIsPickingImage(true);
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permission.status !== "granted") {
        alert("Permission to access the camera roll is required!");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setAvatarUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Error picking image:", error);
    } finally {
      setIsPickingImage(false);
    }
  };

  const handleToggleEditUsername = () => {
    setIsEditingUsername(!isEditingUsername);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onPress={goBackToMenu}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color={colors.textPrimary} />
        </Pressable>

        <Text style={styles.headerTitle}>Profile</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <View style={styles.avatarContainer}>
          <Pressable onPress={handlePickImage} style={styles.avatarPressable}>
            <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            <View style={styles.editAvatarOverlay}>
              {isPickingImage ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Feather name="camera" size={24} color="#FFFFFF" />
              )}
            </View>
          </Pressable>
          <View style={styles.tierBadge}>
            <Text style={styles.tierBadgeText}>Tier 1</Text>
          </View>
        </View>

        <Text style={styles.fullName}>{fullName}</Text>

        <View style={styles.usernameRow}>
          {isEditingUsername ? (
            <TextInput
              style={styles.usernameInput}
              value={username}
              onChangeText={setUsername}
              autoFocus
              onBlur={handleToggleEditUsername}
              onSubmitEditing={handleToggleEditUsername}
              returnKeyType="done"
            />
          ) : (
            <Text style={styles.username}>{username}</Text>
          )}
          <Pressable
            accessibilityLabel="Edit username"
            accessibilityRole="button"
            onPress={handleToggleEditUsername}
            style={styles.editButton}
          >
            <Feather
              name={isEditingUsername ? "check" : "edit-2"}
              size={16}
              color={colors.brandGreen}
            />
          </Pressable>
        </View>

        <View style={styles.card}>
          {profileRows.map((row, index) => (
            <View key={row.id}>
              <Pressable
                accessibilityRole="button"
                style={styles.cardRow}
                onPress={() => {
                  if (row.id === "personalization") {
                    navigation.navigate("Personalization");
                  }
                }}
              >
                <View style={styles.rowLeft}>
                  {row.icon}
                  <Text style={styles.rowLabel}>{row.label}</Text>
                </View>
                <View style={styles.rowRight}>
                  {row.value ? (
                    <Text style={styles.rowValue}>{row.value}</Text>
                  ) : null}
                  {row.id !== "email" && (
                    <Feather name="chevron-right" size={20} color="#B0B0B0" />
                  )}
                </View>
              </Pressable>
              {index < profileRows.length - 1 ? (
                <View style={styles.rowDivider} />
              ) : null}
            </View>
          ))}
        </View>
      </ScrollView>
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
  headerSpacer: {
    width: 44,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl || 40,
    alignItems: "center",
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: spacing.md,
  },
  avatarPressable: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: "hidden",
    position: "relative",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#6F8378",
  },
  editAvatarOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  tierBadge: {
    backgroundColor: colors.brandGreen,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: borderRadius.pill,
    position: "absolute",
    bottom: -10,
    zIndex: 10,
  },
  tierBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  fullName: {
    color: "#2A3C32",
    ...typography.bodyStrong,
    fontSize: 18,
    marginTop: spacing.sm,
    marginBottom: 2,
  },
  usernameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: spacing.xxl,
    minHeight: 32,
  },
  username: {
    color: "#2A3C32",
    fontSize: 16,
    fontWeight: "500",
  },
  usernameInput: {
    color: "#2A3C32",
    fontSize: 16,
    fontWeight: "500",
    borderBottomWidth: 1,
    borderBottomColor: colors.brandGreen,
    minWidth: 80,
    textAlign: "center",
    padding: 0,
    margin: 0,
  },
  editButton: {
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  card: {
    width: "100%",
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
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  rowLabel: {
    color: "#2A3C32",
    ...typography.bodyStrong,
    fontSize: 16,
  },
  rowRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  rowValue: {
    color: "#8D9390",
    fontSize: 15,
    fontWeight: "500",
  },
  rowDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5EBE7",
  },
});
