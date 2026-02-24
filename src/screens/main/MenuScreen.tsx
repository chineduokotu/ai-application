import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';

import { BrandMark } from '../../components/common/BrandMark';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { MainDrawerParamList } from '../../navigation/types';
import { borderRadius, colors, spacing, typography } from '../../theme';

type MenuActionCard = {
  id: string;
  title: string;
  subtitle: string;
  route: 'Wallet' | 'Orders' | 'Contacts' | 'Settings';
  icon: ReactNode;
  featured?: boolean;
};

const actionCards: MenuActionCard[] = [
  {
    id: 'wallet',
    title: 'Wallet',
    subtitle: 'Manage your\nfunds',
    route: 'Wallet',
    icon: <Ionicons name="wallet-outline" size={18} color="#FFFFFF" />,
    featured: true,
  },
  {
    id: 'orders',
    title: 'Orders',
    subtitle: 'Order history',
    route: 'Orders',
    icon: <Feather name="shopping-bag" size={17} color="#FFFFFF" />,
  },
  {
    id: 'contacts',
    title: 'Contacts',
    subtitle: 'Saved\ncontacts',
    route: 'Contacts',
    icon: <Feather name="user-check" size={17} color="#FFFFFF" />,
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'Account settings',
    route: 'Settings',
    icon: <Ionicons name="settings-outline" size={17} color="#FFFFFF" />,
  },
];

export function MenuScreen() {
  const navigation = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();

  const goBackToHome = (): void => {
    navigation.navigate('Home');
  };

  const handleCardPress = (route: MenuActionCard['route']): void => {
    navigation.navigate(route);
  };

  return (
    <ScreenContainer style={styles.container}>
      <View pointerEvents="none" style={styles.glowLarge} />
      <View pointerEvents="none" style={styles.glowSmall} />

      <View style={styles.header}>
        <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={goBackToHome} style={styles.backButton}>
          <Feather name="arrow-left" size={22} color={colors.textPrimary} />
        </Pressable>

        <View style={styles.brandRow}>
          <BrandMark size={22} />
          <Text style={styles.brandText}>HelpMe Ai</Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.divider} />

      <View style={styles.grid}>
        {actionCards.map((card) => (
          <Pressable
            key={card.id}
            accessibilityRole="button"
            onPress={() => handleCardPress(card.route)}
            style={[styles.card, card.featured && styles.cardFeatured]}
          >
            <View style={styles.iconWrap}>{card.icon}</View>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.voiceCard}>
        <View style={styles.voiceIconWrap}>
          <MaterialIcons name="record-voice-over" size={18} color="#FFFFFF" />
        </View>
        <View>
          <Text style={styles.voiceTitle}>AI Voice Assistance</Text>
          <Text style={styles.voiceSubtitle}>(Coming soon)</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F3',
  },
  glowLarge: {
    position: 'absolute',
    bottom: 92,
    left: '18%',
    width: 280,
    height: 280,
    borderRadius: borderRadius.circle,
    backgroundColor: '#B9DFC8',
    opacity: 0.32,
  },
  glowSmall: {
    position: 'absolute',
    bottom: 144,
    right: 34,
    width: 140,
    height: 140,
    borderRadius: borderRadius.circle,
    backgroundColor: '#D4ECD9',
    opacity: 0.38,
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
  grid: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    width: '47.6%',
    minHeight: 202,
    backgroundColor: '#F9FAF9',
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: '#D2D8D4',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  cardFeatured: {
    borderColor: colors.brandGreen,
    borderWidth: 1.5,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  cardTitle: {
    color: '#262826',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    color: '#2F3130',
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
  },
  voiceCard: {
    marginTop: 'auto',
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    minHeight: 74,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#A9D8BC',
    backgroundColor: '#AFE2C7',
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  voiceIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.brandGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceTitle: {
    color: '#1E2320',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
  },
  voiceSubtitle: {
    color: '#2B2E2C',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    fontStyle: 'italic',
  },
});
