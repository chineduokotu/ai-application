import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { PatternBackground } from '../../components/common/PatternBackground';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { Button } from '../../components/ui/Button';
import { AuthStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../theme';

type GetStartedScreenProps = NativeStackScreenProps<AuthStackParamList, 'GetStarted'>;

export function GetStartedScreen({ navigation }: GetStartedScreenProps) {
  const goToLogin = (): void => {
    navigation.navigate('Login');
  };

  return (
    <ScreenContainer style={styles.container}>
      <PatternBackground opacity={0.95} />

      <View style={styles.content}>
        <View style={styles.centerBlock}>
          <Text style={styles.subheading}>Your All-in-one Ai Assistant</Text>
          <Button title="Ask me anything" onPress={goToLogin} style={styles.ctaButton} />
        </View>

        <Pressable accessibilityRole="button" onPress={goToLogin} style={styles.loginRow}>
          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginLink}>Log in</Text>
          </Text>
        </Pressable>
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
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  centerBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subheading: {
    ...typography.bodyStrong,
    marginBottom: spacing.md,
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 24,
  },
  ctaButton: {
    width: '100%',
    minHeight: 56,
    borderRadius: 8,
  },
  loginRow: {
    alignItems: 'center',
    paddingBottom: spacing.md,
  },
  loginText: {
    ...typography.bodyStrong,
    fontSize: 17,
    lineHeight: 24,
  },
  loginLink: {
    ...typography.link,
    fontSize: 17,
    lineHeight: 24,
  },
});

