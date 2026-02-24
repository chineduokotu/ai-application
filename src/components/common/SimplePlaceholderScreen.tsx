import { StyleSheet, Text } from 'react-native';

import { ScreenContainer } from './ScreenContainer';
import { colors, spacing } from '../../theme';

type SimplePlaceholderScreenProps = {
  title: string;
};

export function SimplePlaceholderScreen({ title }: SimplePlaceholderScreenProps) {
  return (
    <ScreenContainer>
      <Text style={styles.title}>{title}</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.xxl,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

