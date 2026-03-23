import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  amount: number;
}

export const CashbackBanner: React.FC<Props> = ({ amount }) => (
  <View style={styles.container}>
    <View style={styles.iconWrapper}>
      <Text style={styles.icon}>🪙</Text>
    </View>
    <View style={styles.textWrapper}>
      <Text style={styles.title}>
        Yay! You've received a cashback of {formatPrice(amount)}
      </Text>
      <Text style={styles.sub}>
        The cashback will be added in your Aforro wallet
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { fontSize: 18 },
  textWrapper: { flex: 1 },
  title: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.primary,
    lineHeight: 18,
  },
  sub: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 3,
    lineHeight: 16,
  },
});
