import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

import { borderRadius, colors, spacing } from '../../theme';

type InputProps = TextInputProps;

export function Input(props: InputProps) {
  return (
    <View style={styles.wrapper}>
      <TextInput placeholderTextColor={colors.textMuted} style={styles.input} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderColor: colors.border,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
  },
  input: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    color: colors.textPrimary,
    fontSize: 16,
  },
});

