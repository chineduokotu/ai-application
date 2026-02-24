import { StyleSheet, Text, View } from 'react-native';

import { borderRadius, colors } from '../../theme';

type AvatarProps = {
  initials: string;
};

export function Avatar({ initials }: AvatarProps) {
  return (
    <View style={styles.avatar}>
      <Text style={styles.initials}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandGreen,
    borderRadius: borderRadius.circle,
  },
  initials: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

