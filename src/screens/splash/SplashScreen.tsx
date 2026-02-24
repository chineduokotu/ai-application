import { StyleSheet, Text, View } from 'react-native';

import { BrandMark } from '../../components/common/BrandMark';
import { PatternBackground } from '../../components/common/PatternBackground';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { useSplashNavigation } from '../../hooks/useSplashNavigation';
import { colors, spacing, typography } from '../../theme';

export function SplashScreen() {
  useSplashNavigation();

  return (
    <ScreenContainer style={styles.container}>
      <PatternBackground opacity={0.9} />
      <View style={styles.content}>
        <View style={styles.brandRow}>
          <BrandMark size={76} />
          <Text style={styles.brandTitle}>HelpMe Ai</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  brandTitle: {
    ...typography.brandTitle,
    textAlign: 'center',
    fontSize: 26,
    lineHeight: 30,
  },
});

