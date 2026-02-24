import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

import { BrandMark } from '../../components/common/BrandMark';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { MainDrawerParamList } from '../../navigation/types';
import { borderRadius, colors, spacing, typography } from '../../theme';

const orderItems = Array.from({ length: 9 }, () => 'Orders');

export function OrdersScreen() {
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
        {orderItems.map((item, index) => (
          <Text key={`order-${index + 1}`} style={styles.orderText}>
            {item}
          </Text>
        ))}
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
    paddingTop: 34,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  orderText: {
    color: '#2C2D2D',
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '500',
  },
});
