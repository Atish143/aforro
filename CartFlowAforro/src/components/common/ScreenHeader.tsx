import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

interface Props {
  title: string;
  onBack: () => void;
  rightIcon?: React.ReactNode;
}

const ScreenHeader: React.FC<Props> = ({ title, onBack, rightIcon }) => (
  <View style={styles.header}>
    {/* Back arrow — fixed width slot */}
    <TouchableOpacity
      onPress={onBack}
      style={styles.backBtn}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      activeOpacity={0.7}
    >
      <Text style={styles.backIcon}>‹</Text>
    </TouchableOpacity>

    {/* Title — centered between two equal-width slots */}
    <Text style={styles.title} numberOfLines={1}>
      {title}
    </Text>

    {/* Right slot — same width as backBtn to balance centering */}
    <View style={styles.rightSlot}>
      {rightIcon ?? null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.background,

    // ✅ Rounded bottom corners — exactly like Figma
    borderBottomLeftRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: BORDER_RADIUS.xl,

    // Shadow so it lifts off the gray scrollable background
    ...SHADOWS.sm,
  },
  backBtn: {
    width: 46,
    height: 46,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    fontSize: 32,
    lineHeight: 42,
    color: COLORS.textPrimary,
    fontWeight: '300',
  },
  // flex:1 + textAlign center = truly centered between two 36px slots
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  // Must match backBtn width exactly
  rightSlot: {
    width: 36,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

export default ScreenHeader;