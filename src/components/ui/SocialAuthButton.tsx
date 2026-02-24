import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { AntDesign, Ionicons } from '@expo/vector-icons';

import { borderRadius, colors, spacing } from '../../theme';

type SocialProvider = 'google' | 'apple';

type SocialAuthButtonProps = {
  provider: SocialProvider;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function SocialAuthButton({
  provider,
  onPress,
  loading = false,
  disabled = false,
}: SocialAuthButtonProps) {
  const isApple = provider === 'apple';
  const title = isApple ? 'Continue with Apple' : 'Continue with Google';
  const textColor = isApple ? '#FFFFFF' : colors.textPrimary;
  const iconColor = isApple ? '#FFFFFF' : '#4285F4';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isApple ? styles.apple : styles.google,
        pressed && styles.pressed,
        (disabled || loading) && styles.disabled,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={textColor} size="small" style={styles.loader} />
        ) : (
          <View style={styles.iconWrap}>
            {isApple ? (
              <Ionicons name="logo-apple" size={20} color={iconColor} />
            ) : (
              <AntDesign name="google" size={18} color={iconColor} />
            )}
          </View>
        )}
        <Text style={[styles.label, { color: textColor }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    borderRadius: borderRadius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  google: {
    backgroundColor: '#F4F4F4',
    borderWidth: 1,
    borderColor: '#B9B9B9',
  },
  apple: {
    backgroundColor: '#121616',
  },
  pressed: {
    opacity: 0.92,
  },
  disabled: {
    opacity: 0.65,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  label: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  loader: {
    marginRight: spacing.xs,
  },
});
