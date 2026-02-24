import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  ActionSheetIOS,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import {
  Feather,
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";

import { BrandMark } from "../../components/common/BrandMark";
import { ScreenContainer } from "../../components/common/ScreenContainer";
import { ChatAttachment, MainDrawerParamList } from "../../navigation/types";
import { borderRadius, colors, spacing, typography } from "../../theme";
import { useUser } from "../../context/UserContext";

type QuickAction = {
  id: string;
  label: string;
  prompt: string;
  icon: ReactNode;
};

type ValueItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
};

const quickActions: QuickAction[] = [
  {
    id: "send-money",
    label: "Send money",
    prompt: "Send N5,000 to 0096542218 UBA",
    icon: <FontAwesome6 name="sack-dollar" size={14} color="#D4A200" />,
  },
  {
    id: "order-service",
    label: "Order a service",
    prompt: "I need help ordering a service",
    icon: <Feather name="tool" size={15} color={colors.brandGreen} />,
  },
  {
    id: "order-food",
    label: "Order Food",
    prompt: "I want to order food",
    icon: (
      <MaterialCommunityIcons
        name="silverware-fork-knife"
        size={15}
        color="#5F95B3"
      />
    ),
  },
  {
    id: "order-dispatch",
    label: "Order Dispatch",
    prompt: "I want to order dispatch",
    icon: <MaterialCommunityIcons name="bike-fast" size={16} color="#C05A66" />,
  },
];

const valueItems: ValueItem[] = [
  {
    id: "fast",
    title: "Fast",
    subtitle: "Instant\nresponses",
    icon: <Ionicons name="flash" size={18} color={colors.brandGreen} />,
  },
  {
    id: "secure",
    title: "Secure",
    subtitle: "Private\nchats",
    icon: <MaterialIcons name="security" size={18} color={colors.brandGreen} />,
  },
  {
    id: "smart",
    title: "Smart",
    subtitle: "AI-powered",
    icon: (
      <MaterialCommunityIcons
        name="star-four-points-circle"
        size={18}
        color={colors.brandGreen}
      />
    ),
  },
];

export function HomeScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();
  const insets = useSafeAreaInsets();
  const { avatarUri, fullName } = useUser();
  const [homePrompt, setHomePrompt] = useState("");
  const [pendingAttachments, setPendingAttachments] = useState<
    ChatAttachment[]
  >([]);
  const [attachmentPickerVisible, setAttachmentPickerVisible] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const openMenu = (): void => {
    navigation.navigate("Menu");
  };

  const openProfile = (): void => {
    navigation.navigate("Profile");
  };

  const openChat = (
    initialMessage?: string,
    autoSend = false,
    initialAttachments: ChatAttachment[] = [],
  ): void => {
    const trimmed = initialMessage?.trim();
    if (!trimmed && initialAttachments.length === 0) {
      navigation.navigate("Chat");
      return;
    }

    navigation.navigate("Chat", {
      initialMessage: trimmed,
      initialAttachments,
      autoSend,
      requestId: `${Date.now()}`,
    });
  };

  const handleQuickActionPress = (prompt: string): void => {
    openChat(prompt, true);
  };

  const handleHomeSubmit = (): void => {
    const trimmed = homePrompt.trim();
    if (!trimmed && pendingAttachments.length === 0) {
      openChat();
      return;
    }

    setHomePrompt("");
    setPendingAttachments([]);
    openChat(trimmed, true, pendingAttachments);
  };

  const hasHomePrompt =
    homePrompt.trim().length > 0 || pendingAttachments.length > 0;

  const closeAttachmentPicker = (): void => {
    setAttachmentPickerVisible(false);
  };

  const openAttachmentPicker = (): void => {
    Keyboard.dismiss();
    if (Platform.OS === "ios") {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ["Cancel", "Image", "Document"],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) {
            void handlePickImage();
          }
          if (buttonIndex === 2) {
            void handlePickDocument();
          }
        },
      );
      return;
    }

    setAttachmentPickerVisible(true);
  };

  const addPendingAttachment = (attachment: ChatAttachment): void => {
    setPendingAttachments((prev) => [...prev, attachment]);
  };

  const removePendingAttachment = (id: string): void => {
    setPendingAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePickImage = async (): Promise<void> => {
    closeAttachmentPicker();
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: false,
    });

    if (result.canceled || result.assets.length === 0) {
      return;
    }

    const asset = result.assets[0];
    addPendingAttachment({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: asset.fileName ?? "selected-image.jpg",
      type: "image",
      uri: asset.uri,
    });
  };

  const handlePickDocument = async (): Promise<void> => {
    closeAttachmentPicker();
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: false,
        copyToCacheDirectory: true,
        type: "*/*",
      });

      const anyResult = result as any;
      if (result.canceled) {
        return;
      }

      const asset =
        result.assets?.[0] ??
        (anyResult.uri
          ? {
              uri: anyResult.uri as string,
              name: (anyResult.name as string | undefined) ?? "document",
            }
          : null);

      if (!asset?.uri) {
        return;
      }

      addPendingAttachment({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: asset.name ?? "document",
        type: "document",
        uri: asset.uri,
      });
    } catch {
      return;
    }
  };
  const inputBottomSpace = keyboardVisible
    ? Math.max(spacing.lg, insets.bottom + spacing.sm)
    : Math.max(spacing.md, insets.bottom + spacing.xs);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <ScreenContainer style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
        style={styles.flex}
      >
        <View style={styles.panel}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              onPress={openMenu}
              style={styles.iconButton}
            >
              <Feather name="menu" size={21} color={colors.textPrimary} />
            </Pressable>

            <View style={styles.brandRow}>
              <BrandMark size={32} />
              <Text style={styles.brandText}>HelpMe Ai</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={openProfile}
              style={styles.avatar}
            >
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            </Pressable>
          </View>

          <View style={styles.divider} />

          <ScrollView
            contentContainerStyle={styles.mainContent}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.mainScroll}
          >
            <View style={styles.hero}>
              <BrandMark size={132} color="#C8D8D1" />
            </View>

            <View style={styles.copyBlock}>
              <Text style={styles.greeting}>Hi {fullName.split(" ")[0]}</Text>
              <Text style={styles.heading}>Where would you like to start?</Text>
            </View>

            <View style={styles.quickActionGrid}>
              {quickActions.map((action) => (
                <Pressable
                  key={action.id}
                  accessibilityRole="button"
                  onPress={() => handleQuickActionPress(action.prompt)}
                  style={styles.quickActionButton}
                >
                  {action.icon}
                  <Text style={styles.quickActionLabel}>{action.label}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.valueRow}>
              {valueItems.map((item) => (
                <View key={item.id} style={styles.valueCard}>
                  <View style={styles.valueIconWrap}>{item.icon}</View>
                  <Text style={styles.valueTitle}>{item.title}</Text>
                  <Text style={styles.valueSubtitle}>{item.subtitle}</Text>
                </View>
              ))}
            </View>
          </ScrollView>

          <View style={[styles.promptRow, { paddingBottom: inputBottomSpace }]}>
            {pendingAttachments.length > 0 ? (
              <View style={styles.attachmentsRow}>
                {pendingAttachments.map((attachment) => (
                  <View key={attachment.id} style={styles.attachmentChip}>
                    <Feather
                      color="#2E4A3D"
                      name={attachment.type === "image" ? "image" : "file-text"}
                      size={14}
                    />
                    <Text numberOfLines={1} style={styles.attachmentChipText}>
                      {attachment.name}
                    </Text>
                    <Pressable
                      accessibilityLabel={`Remove ${attachment.name}`}
                      accessibilityRole="button"
                      onPress={() => removePendingAttachment(attachment.id)}
                      style={styles.attachmentChipClose}
                    >
                      <Feather color="#2E4A3D" name="x" size={14} />
                    </Pressable>
                  </View>
                ))}
              </View>
            ) : null}

            <View style={styles.composerRow}>
              <Pressable
                accessibilityLabel="Add attachment"
                accessibilityRole="button"
                onPress={openAttachmentPicker}
                style={styles.attachButton}
              >
                <Feather name="plus" size={20} color="#344C3F" />
              </Pressable>

              <View style={styles.inputShell}>
                <TextInput
                  onChangeText={setHomePrompt}
                  onSubmitEditing={handleHomeSubmit}
                  placeholder="Ask me anything..."
                  placeholderTextColor="#A0A7A2"
                  style={styles.input}
                  returnKeyType="send"
                  value={homePrompt}
                />
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={handleHomeSubmit}
                style={styles.micButton}
              >
                <Feather
                  name={hasHomePrompt ? "send" : "mic"}
                  size={20}
                  color="#FFFFFF"
                />
              </Pressable>
            </View>
          </View>
        </View>

        <Modal
          animationType="fade"
          onRequestClose={closeAttachmentPicker}
          transparent
          visible={attachmentPickerVisible}
        >
          <Pressable
            onPress={closeAttachmentPicker}
            style={styles.pickerBackdrop}
          >
            <View style={styles.pickerSheet}>
              <Text style={styles.pickerTitle}>Attach</Text>

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  void handlePickImage();
                }}
                style={styles.pickerOption}
              >
                <Feather color={colors.textPrimary} name="image" size={18} />
                <Text style={styles.pickerOptionText}>Image</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  void handlePickDocument();
                }}
                style={styles.pickerOption}
              >
                <Feather
                  color={colors.textPrimary}
                  name="file-text"
                  size={18}
                />
                <Text style={styles.pickerOptionText}>Document</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundBase,
  },
  flex: {
    flex: 1,
  },
  panel: {
    flex: 1,
    backgroundColor: "#F5F6F5",
    borderRadius: 0,
  },
  mainScroll: {
    flex: 1,
  },
  mainContent: {
    paddingBottom: spacing.md,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  iconButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  brandText: {
    ...typography.bodyStrong,
    fontSize: 15,
    lineHeight: 20,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.circle,
    backgroundColor: "#D4B39C",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#DCE0DD",
  },
  hero: {
    alignItems: "center",
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  copyBlock: {
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  greeting: {
    ...typography.bodyStrong,
    fontSize: 17,
    lineHeight: 24,
    marginBottom: spacing.xs,
  },
  heading: {
    color: "#2B2D2C",
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "700",
  },
  quickActionGrid: {
    paddingHorizontal: spacing.sm,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  quickActionButton: {
    width: "48.2%",
    borderColor: "#D1D7D3",
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    backgroundColor: "#F8F9F8",
  },
  quickActionLabel: {
    color: "#202221",
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "600",
  },
  valueRow: {
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.lg,
  },
  valueCard: {
    flex: 1,
    minHeight: 116,
    borderWidth: 1,
    borderColor: "#D1D7D3",
    borderRadius: borderRadius.pill,
    backgroundColor: "#F8F9F8",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xs,
  },
  valueIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#D1E3D8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  valueTitle: {
    color: "#1E1F1F",
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "700",
    marginBottom: 2,
  },
  valueSubtitle: {
    color: "#666C68",
    fontSize: 11,
    lineHeight: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  promptRow: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs,
    gap: spacing.xs,
    backgroundColor: "#F5F6F5",
  },
  attachmentsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  attachmentChip: {
    maxWidth: "100%",
    minHeight: 32,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: "#B9CEC2",
    backgroundColor: "#E2ECE7",
    paddingLeft: spacing.xs,
    paddingRight: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  attachmentChipText: {
    color: "#2E4A3D",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
    maxWidth: 168,
  },
  attachmentChipClose: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.circle,
    alignItems: "center",
    justifyContent: "center",
  },
  composerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  attachButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.circle,
    backgroundColor: "#CFE2D7",
    alignItems: "center",
    justifyContent: "center",
  },
  inputShell: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#CDD5CF",
    borderRadius: borderRadius.circle,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
    backgroundColor: "#F8F9F8",
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "600",
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.circle,
    backgroundColor: colors.brandGreen,
    alignItems: "center",
    justifyContent: "center",
  },
  pickerBackdrop: {
    flex: 1,
    backgroundColor: "rgba(14, 18, 15, 0.28)",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  pickerSheet: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.xs,
  },
  pickerTitle: {
    color: "#2A2D2B",
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },
  pickerOption: {
    minHeight: 44,
    borderRadius: 10,
    paddingHorizontal: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  pickerOptionText: {
    color: "#2A2D2B",
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "600",
  },
});
