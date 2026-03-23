import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';

interface Props {
  onDelete: () => void;
}

export const OutOfStockTag: React.FC<Props> = ({ onDelete }) => (
  <View style={styles.container}>
    <View style={styles.tagRow}>
      <View style={styles.dot} />
      <Text style={styles.tagText}>This item is out of stock</Text>
    </View>
    <TouchableOpacity onPress={onDelete} activeOpacity={0.7} style={styles.deleteBtn}>
      <Text style={styles.deleteText}>Delete</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.dangerLight,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.xs,
  },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.danger,
  },
  tagText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.danger,
    fontWeight: '500',
  },
  deleteBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: BORDER_RADIUS.xs,
  },
  deleteText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.danger,
    fontWeight: '600',
  },
});
