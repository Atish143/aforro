import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  amount: number;
  variant?: 'teal' | 'green';
  style?: ViewStyle;
}

export const SavingsBanner: React.FC<Props> = ({
  amount,
  variant = 'teal',
  style,
}) => (
  <View
    style={[
      styles.container,
      variant === 'green' ? styles.green : styles.teal,
      style,
    ]}
  >
    <Text style={[styles.text, variant === 'green' ? styles.greenText : styles.tealText]}>
      🎉 You are saving {formatPrice(amount)} with this order!
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
  },
  teal: { backgroundColor: COLORS.tealLight },
  green: { backgroundColor: COLORS.primaryLight },
  text: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    textAlign: 'center',
  },
  tealText: { color: COLORS.teal },
  greenText: { color: COLORS.primary },
});
