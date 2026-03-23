import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';

interface Props {
  title: string;
  showInfo?: boolean;
  onInfoPress?: () => void;
}

export const SectionHeader: React.FC<Props> = ({
  title,
  showInfo = false,
  onInfoPress,
}) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {showInfo && (
      <TouchableOpacity
        onPress={onInfoPress}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <View style={styles.infoCircle}>
          <Text style={styles.infoText}>i</Text>
        </View>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  title: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  infoCircle: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 9,
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontStyle: 'italic',
  },
});
