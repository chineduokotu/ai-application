import { useEffect, useRef, useState } from "react";
import {
  ActionSheetIOS,
  Image,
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
} from "react-native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";

import { BrandMark } from "../../components/common/BrandMark";
import { ScreenContainer } from "../../components/common/ScreenContainer";
import { ChatAttachment, MainDrawerParamList } from "../../navigation/types";
import { borderRadius, colors, spacing, typography } from "../../theme";
import { useUser } from "../../context/UserContext";

type ChatStage = "idle" | "awaitingConfirmation" | "awaitingPin";

type TransferDetails = {
  accountName: string;
  accountNumber: string;
  bank: string;
  amountNumber: number;
  amountLabel: string;
};

type ReceiptDetails = {
  name: string;
  accountNumber: string;
  bank: string;
  amount: string;
  reference: string;
};

type ChatMessage =
  | {
      id: string;
      kind: "user";
      text: string;
      attachments?: ChatAttachment[];
    }
  | {
      id: string;
      kind: "assistantText";
      text: string;
    }
  | {
      id: string;
      kind: "receipt";
      details: ReceiptDetails;
    };

const knownAccounts: Record<string, string> = {
  "0096542218": "Anita Okorie",
};

function buildId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatAmount(amountNumber: number): string {
  return amountNumber.toLocaleString("en-NG");
}

function parseTransferRequest(rawInput: string): TransferDetails | null {
  const input = rawInput.trim();
  if (!input) {
    return null;
  }

  const amountMatch = input.match(/(?:NGN|N|\u20A6)\s*([\d,]+(?:\.\d{1,2})?)/i);
  const accountMatch = input.match(/\b(\d{10})\b/);
  const bankMatch = input.match(/to\s+\d{10}\s+([a-z][a-z\s]*)$/i);

  if (!amountMatch || !accountMatch) {
    return null;
  }

  const parsedAmount = Number(amountMatch[1].replace(/,/g, ""));
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    return null;
  }

  const accountNumber = accountMatch[1];
  const bank = (bankMatch?.[1] ?? "UBA").trim().toUpperCase();

  return {
    accountName: knownAccounts[accountNumber] ?? "Recipient",
    accountNumber,
    bank,
    amountNumber: parsedAmount,
    amountLabel: `N${formatAmount(parsedAmount)}`,
  };
}

function buildReference(): string {
  const timestamp = Date.now().toString();
  const suffix = Math.random().toString(16).slice(2, 10).toUpperCase();
  return `TXN${timestamp}${suffix}`;
}

function buildTransferSummary(transfer: TransferDetails): string {
  return (
    `Alright, let me confirm the details.\n` +
    `Account Name: ${transfer.accountName}\n` +
    `Bank: ${transfer.bank}\n` +
    `Amount: ${transfer.amountLabel}\n\n` +
    `Do you want to continue?`
  );
}

function isAffirmative(input: string): boolean {
  return /^(yes|y|continue|proceed|ok)$/i.test(input.trim());
}

function isNegative(input: string): boolean {
  return /^(no|n|cancel|stop)$/i.test(input.trim());
}

function isPin(input: string): boolean {
  const cleaned = input.trim();
  return /^\d{4}$/.test(cleaned) || /^\*{4}$/.test(cleaned);
}

export function ChatScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();
  const route = useRoute<RouteProp<MainDrawerParamList, "Chat">>();
  const insets = useSafeAreaInsets();
  const { avatarUri, fullName } = useUser();
  const scrollRef = useRef<ScrollView | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const processedRouteRequestRef = useRef<string | null>(null);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [stage, setStage] = useState<ChatStage>("idle");
  const [pendingTransfer, setPendingTransfer] =
    useState<TransferDetails | null>(null);
  const [pendingAttachments, setPendingAttachments] = useState<
    ChatAttachment[]
  >([]);
  const [assistantTyping, setAssistantTyping] = useState(false);
  const [attachmentPickerVisible, setAttachmentPickerVisible] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const showHero = messages.length === 0;
  const hasInput = input.trim().length > 0;
  const hasDraft = hasInput || pendingAttachments.length > 0;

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
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const openMenu = (): void => {
    navigation.navigate("Menu");
  };

  const openProfile = (): void => {
    navigation.navigate("Profile");
  };

  const appendMessage = (message: ChatMessage): void => {
    setMessages((prev) => [...prev, message]);
  };

  const addPendingAttachment = (attachment: ChatAttachment): void => {
    setPendingAttachments((prev) => [...prev, attachment]);
  };

  const removePendingAttachment = (id: string): void => {
    setPendingAttachments((prev) => prev.filter((item) => item.id !== id));
  };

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

  const handlePickImage = async (): Promise<void> => {
    closeAttachmentPicker();
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") {
      queueAssistantText("Media permission is required to attach images.");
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
      id: buildId(),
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
        queueAssistantText(
          "Unable to read selected document. Please try another file.",
        );
        return;
      }

      addPendingAttachment({
        id: buildId(),
        name: asset.name ?? "document",
        type: "document",
        uri: asset.uri,
      });
    } catch {
      queueAssistantText(
        "Unable to open document picker right now. Please try again.",
      );
    }
  };

  const queueAssistantText = (text: string): void => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }

    setAssistantTyping(true);
    replyTimerRef.current = setTimeout(() => {
      appendMessage({
        id: buildId(),
        kind: "assistantText",
        text,
      });
      setAssistantTyping(false);
    }, 450);
  };

  const queueReceipt = (details: ReceiptDetails): void => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
    }

    setAssistantTyping(true);
    replyTimerRef.current = setTimeout(() => {
      appendMessage({
        id: buildId(),
        kind: "receipt",
        details,
      });
      setAssistantTyping(false);
    }, 450);
  };

  const handleIdleMessage = (trimmed: string): void => {
    const parsedTransfer = parseTransferRequest(trimmed);

    if (parsedTransfer) {
      setPendingTransfer(parsedTransfer);
      setStage("awaitingConfirmation");
      queueAssistantText(buildTransferSummary(parsedTransfer));
      return;
    }

    if (/balance|wallet/i.test(trimmed)) {
      queueAssistantText(
        "Wallet balance checks will be connected to backend soon. For now, I can help simulate a transfer flow.",
      );
      return;
    }

    queueAssistantText(
      "I can help with transactions. Try: Send N5,000 to 0096542218 UBA",
    );
  };

  const handleConfirmationMessage = (trimmed: string): void => {
    if (!pendingTransfer) {
      setStage("idle");
      queueAssistantText(
        "Let us start again. Send a transfer like: Send N5,000 to 0096542218 UBA",
      );
      return;
    }

    if (isAffirmative(trimmed)) {
      setStage("awaitingPin");
      queueAssistantText(
        "Alright! Please confirm with your 4-digit transaction PIN.",
      );
      return;
    }

    if (isNegative(trimmed)) {
      setStage("idle");
      setPendingTransfer(null);
      queueAssistantText(
        "Transfer cancelled. You can start a new one anytime.",
      );
      return;
    }

    queueAssistantText("Please reply with Yes to continue or No to cancel.");
  };

  const handlePinMessage = (trimmed: string): void => {
    if (!pendingTransfer) {
      setStage("idle");
      queueAssistantText(
        "Session expired. Start again with: Send N5,000 to 0096542218 UBA",
      );
      return;
    }

    if (!isPin(trimmed)) {
      queueAssistantText("PIN should be 4 digits. Please try again.");
      return;
    }

    queueReceipt({
      name: pendingTransfer.accountName,
      accountNumber: pendingTransfer.accountNumber,
      bank: pendingTransfer.bank,
      amount: formatAmount(pendingTransfer.amountNumber),
      reference: buildReference(),
    });
    setStage("idle");
    setPendingTransfer(null);
  };

  const submitMessage = (
    messageText?: string,
    attachmentsOverride?: ChatAttachment[],
  ): void => {
    const sourceText = messageText ?? input;
    const trimmed = sourceText.trim();
    const selectedAttachments = attachmentsOverride ?? pendingAttachments;

    if (!trimmed && selectedAttachments.length === 0) {
      return;
    }

    appendMessage({
      id: buildId(),
      kind: "user",
      text: trimmed,
      attachments:
        selectedAttachments.length > 0 ? selectedAttachments : undefined,
    });
    setInput("");
    setPendingAttachments([]);

    if (stage === "awaitingConfirmation") {
      if (!trimmed) {
        queueAssistantText(
          "Please reply with Yes to continue or No to cancel.",
        );
        return;
      }
      handleConfirmationMessage(trimmed);
      return;
    }

    if (stage === "awaitingPin") {
      if (!trimmed) {
        queueAssistantText("Please enter your 4-digit transaction PIN.");
        return;
      }
      handlePinMessage(trimmed);
      return;
    }

    if (!trimmed && selectedAttachments.length > 0) {
      queueAssistantText(
        "Attachment received. Add a transfer instruction to continue.",
      );
      return;
    }

    handleIdleMessage(trimmed);
  };

  const handleInputButtonPress = (): void => {
    if (!hasDraft) {
      queueAssistantText(
        "Voice input will be enabled when backend voice APIs are connected.",
      );
      return;
    }

    submitMessage();
  };

  useEffect(() => {
    const requestId = route.params?.requestId;
    if (!requestId || processedRouteRequestRef.current === requestId) {
      return;
    }

    processedRouteRequestRef.current = requestId;
    const initialMessage = route.params?.initialMessage?.trim();
    const initialAttachments = route.params?.initialAttachments ?? [];

    if (route.params?.autoSend) {
      submitMessage(initialMessage, initialAttachments);
      return;
    }

    if (initialMessage) {
      setInput(initialMessage);
    }
    if (initialAttachments.length > 0) {
      setPendingAttachments(initialAttachments);
    }
  }, [route.params?.requestId]);

  const inputBottomSpace = keyboardVisible
    ? Math.max(spacing.lg, insets.bottom + spacing.sm)
    : Math.max(spacing.md, insets.bottom + spacing.xs);

  return (
    <ScreenContainer style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
        style={styles.flex}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            onPress={openMenu}
            style={styles.iconButton}
          >
            <Feather name="menu" size={22} color={colors.textPrimary} />
          </Pressable>

          <View style={styles.brandRow}>
            <BrandMark size={22} />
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

        <View style={styles.messagesArea}>
          {!showHero ? (
            <View pointerEvents="none" style={styles.watermarkWrap}>
              <BrandMark color="#C9DBD3" size={126} />
            </View>
          ) : null}

          <ScrollView
            ref={scrollRef}
            contentContainerStyle={styles.messagesContent}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={() =>
              scrollRef.current?.scrollToEnd({ animated: true })
            }
            showsVerticalScrollIndicator={false}
            style={styles.flex}
          >
            {showHero ? (
              <View style={styles.heroWrap}>
                <BrandMark color="#C9DBD3" size={136} />
                <Text style={styles.greeting}>Hi {fullName.split(" ")[0]}</Text>
                <Text style={styles.prompt}>
                  Where would you like to start?
                </Text>
              </View>
            ) : null}

            {messages.map((message) => {
              if (message.kind === "user") {
                return (
                  <View key={message.id} style={styles.userBubble}>
                    {message.text ? (
                      <Text style={styles.userBubbleText}>{message.text}</Text>
                    ) : null}
                    {message.attachments?.map((attachment) =>
                      attachment.type === "image" && attachment.uri ? (
                        <View
                          key={attachment.id}
                          style={styles.bubbleImageWrap}
                        >
                          <Image
                            source={{ uri: attachment.uri }}
                            style={styles.bubbleImage}
                          />
                        </View>
                      ) : (
                        <View
                          key={attachment.id}
                          style={styles.bubbleAttachment}
                        >
                          <Feather color="#FFFFFF" name="file-text" size={14} />
                          <Text
                            numberOfLines={1}
                            style={styles.bubbleAttachmentText}
                          >
                            {attachment.name}
                          </Text>
                        </View>
                      ),
                    )}
                  </View>
                );
              }

              if (message.kind === "assistantText") {
                return (
                  <Text key={message.id} style={styles.assistantText}>
                    {message.text}
                  </Text>
                );
              }

              return (
                <View key={message.id} style={styles.receiptWrap}>
                  <Text style={styles.receiptTitle}>
                    Transfer has been sent successfully!
                  </Text>
                  <Text style={styles.receiptBody}>
                    Name : {message.details.name}
                  </Text>
                  <Text style={styles.receiptBody}>
                    Account number: {message.details.accountNumber}
                  </Text>
                  <Text style={styles.receiptBody}>
                    Bank : {message.details.bank} bank
                  </Text>
                  <Text style={styles.receiptBody}>
                    Amount : {message.details.amount}
                  </Text>
                  <Text style={styles.receiptBody}>Reference:</Text>
                  <Text style={styles.receiptBody}>
                    {message.details.reference}
                  </Text>
                </View>
              );
            })}

            {assistantTyping ? (
              <Text style={styles.typingText}>HelpMe AI is typing...</Text>
            ) : null}
          </ScrollView>
        </View>

        <View style={[styles.inputRow, { paddingBottom: inputBottomSpace }]}>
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
              <Feather name="plus" size={20} color="#334B3E" />
            </Pressable>

            <View style={styles.inputShell}>
              <TextInput
                onChangeText={setInput}
                onSubmitEditing={() => submitMessage()}
                placeholder="Ask me anything..."
                placeholderTextColor="#9CA39F"
                returnKeyType="send"
                style={styles.input}
                value={input}
              />
            </View>

            <Pressable
              accessibilityLabel={hasDraft ? "Send message" : "Voice input"}
              accessibilityRole="button"
              onPress={handleInputButtonPress}
              style={styles.micButton}
            >
              <Feather
                name={hasDraft ? "send" : "mic"}
                size={20}
                color="#FFFFFF"
              />
            </Pressable>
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
    backgroundColor: "#F1F3F2",
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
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
    fontSize: 16,
    lineHeight: 22,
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
    color: "#FFFFFF",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#D7DDDA",
  },
  messagesArea: {
    flex: 1,
    position: "relative",
  },
  watermarkWrap: {
    position: "absolute",
    top: 84,
    left: 0,
    right: 0,
    alignItems: "center",
    opacity: 0.7,
  },
  messagesContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    gap: spacing.md,
  },
  heroWrap: {
    alignItems: "flex-start",
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  greeting: {
    marginTop: spacing.xl,
    color: "#2A2B2B",
    fontSize: 17,
    lineHeight: 25,
    fontWeight: "600",
  },
  prompt: {
    color: "#2A2B2B",
    fontSize: 26,
    lineHeight: 35,
    fontWeight: "700",
  },
  userBubble: {
    alignSelf: "flex-end",
    maxWidth: "85%",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.brandGreen,
    borderRadius: 18,
  },
  userBubbleText: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },
  bubbleAttachment: {
    marginTop: spacing.xs,
    minHeight: 28,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    paddingHorizontal: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bubbleImageWrap: {
    marginTop: spacing.xs,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  bubbleImage: {
    width: 170,
    height: 170,
  },
  bubbleAttachmentText: {
    color: "#FFFFFF",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "500",
    maxWidth: 180,
  },
  assistantText: {
    color: "#232524",
    fontSize: 17,
    lineHeight: 20,
    fontWeight: "500",
  },
  typingText: {
    color: "#6D7470",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500",
  },
  receiptWrap: {
    gap: 2,
    marginBottom: spacing.xs,
  },
  receiptTitle: {
    color: "#202121",
    fontSize: 17,
    lineHeight: 25,
    fontWeight: "700",
  },
  receiptBody: {
    color: "#212322",
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500",
  },
  inputRow: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    gap: spacing.xs,
  },
  attachmentsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    marginBottom: 2,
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
    backgroundColor: "#CDE1D6",
    alignItems: "center",
    justifyContent: "center",
  },
  inputShell: {
    flex: 1,
    minHeight: 52,
    borderRadius: borderRadius.circle,
    borderWidth: 1,
    borderColor: "#D0D8D3",
    backgroundColor: "#F8F9F8",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "600",
    paddingVertical: 0,
  },
  micButton: {
    width: 52,
    height: 52,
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
