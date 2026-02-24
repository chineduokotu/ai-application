import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

import { BrandMark } from '../../components/common/BrandMark';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { MainDrawerParamList } from '../../navigation/types';
import { borderRadius, colors, spacing, typography } from '../../theme';

const savedContacts = Array.from({ length: 10 }, () => 'Contact Saved');

export function ContactsScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();

  const goBackToMenu = (): void => {
    navigation.navigate('Menu');
  };

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={goBackToMenu} style={styles.backButton}>
          <Feather name="arrow-left" size={22} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.brandRow}>
          <BrandMark size={22} />
          <Text style={styles.brandText}>HelpMe Ai</Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.divider} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable accessibilityRole="button" style={styles.addButton}>
          <Feather name="plus" size={18} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add contact</Text>
        </Pressable>

        <View style={styles.contactList}>
          {savedContacts.map((item, index) => (
            <Text key={`contact-${index + 1}`} style={styles.contactText}>
              {item}
            </Text>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F3F2',
  },
  header: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: borderRadius.circle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  brandText: {
    ...typography.bodyStrong,
    fontSize: 15,
    lineHeight: 20,
  },
  headerSpacer: {
    width: 34,
    height: 34,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#D8DEDA',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  addButton: {
    minHeight: 56,
    borderRadius: borderRadius.pill,
    backgroundColor: colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  contactList: {
    gap: spacing.md,
  },
  contactText: {
    color: '#2C2D2D',
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '500',
  },
});

