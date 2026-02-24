import type { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../theme';

type ScreenVariant = 'default' | 'splash';

type ScreenContainerProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: ScreenVariant;
};

export function ScreenContainer({
  children,
  style,
  variant = 'default',
}: ScreenContainerProps) {
  const safeAreaStyle = variant === 'splash' ? styles.safeAreaSplash : styles.safeAreaDefault;

  return (
    <SafeAreaView style={safeAreaStyle}>
      <View style={[styles.content, style]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaDefault: {
    flex: 1,
    backgroundColor: colors.backgroundBase,
  },
  safeAreaSplash: {
    flex: 1,
    backgroundColor: colors.backgroundSplash,
  },
  content: {
    flex: 1,
  },
});

