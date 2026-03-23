import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS } from '../../constants/theme';

interface Props {
  percent: number;
  style?: ViewStyle;
  size?: 'sm' | 'md';
}

export const BadgeTag: React.FC<Props> = ({ percent, style, size = 'md' }) => {
  const isSmall = size === 'sm';
  return (
    <View style={[styles.badge, isSmall && styles.badgeSm, style]}>
      <Text style={[styles.percent, isSmall && styles.percentSm]}>
        {percent}%
      </Text>
      <Text style={[styles.off, isSmall && styles.offSm]}>OFF</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: COLORS.discountbg,
    borderRadius: BORDER_RADIUS.xs,
    paddingHorizontal: 4,
    paddingVertical: 2,
    alignItems: 'center',
    minWidth: 36,
  },
  badgeSm: {
    minWidth: 28,
    paddingHorizontal: 3,
  },
  percent: {
    color: COLORS.textWhite,
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    lineHeight: 13,
  },
  percentSm: {
    fontSize: 9,
    lineHeight: 11,
  },
  off: {
    color: COLORS.textWhite,
    fontSize: 8,
    fontWeight: '600',
    lineHeight: 10,
  },
  offSm: {
    fontSize: 7,
    lineHeight: 9,
  },
});
