import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';

interface Props {
  minutes?: string;
  type?: 'instant' | 'slot';
  style?: ViewStyle;
}

export const DeliveryBadge: React.FC<Props> = ({
  minutes = '30–60',
  type = 'instant',
  style,
}) => (
  <View style={[styles.badge, style]}>
    <Text style={styles.icon}>{type === 'instant' ? '⚡' : '🕐'}</Text>
    <Text style={styles.text}>
      {type === 'instant' ? `Deliver in ${minutes} mins` : 'Scheduled delivery'}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.round,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    gap: 3,
    alignSelf: 'flex-start',
  },
  icon: { fontSize: 11 },
  text: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
