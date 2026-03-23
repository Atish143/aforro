import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';

type AlertType = 'warning' | 'error' | 'info' | 'success';

interface Props {
  message: string;
  subMessage?: string;
  type?: AlertType;
  icon?: string;
  style?: ViewStyle;
}

const BG: Record<AlertType, string> = {
  warning: COLORS.warningLight,
  error: COLORS.dangerLight,
  info: COLORS.infoLight,
  success: COLORS.primaryLight,
};

const TEXT_COLOR: Record<AlertType, string> = {
  warning: COLORS.warning,
  error: COLORS.danger,
  info: COLORS.info,
  success: COLORS.primary,
};

const DEFAULT_ICON: Record<AlertType, string> = {
  warning: '⚠️',
  error: '❌',
  info: 'ℹ️',
  success: '✅',
};

export const AlertBanner: React.FC<Props> = ({
  message,
  subMessage,
  type = 'warning',
  icon,
  style,
}) => (
  <View style={[styles.container, { backgroundColor: BG[type] }, style]}>
    <Text style={styles.icon}>{icon ?? DEFAULT_ICON[type]}</Text>
    <View style={styles.textWrapper}>
      <Text style={[styles.message, { color: TEXT_COLOR[type] }]}>
        {message}
      </Text>
      {subMessage ? (
        <Text style={[styles.subMessage, { color: TEXT_COLOR[type] }]}>
          {subMessage}
        </Text>
      ) : null}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.md,
    borderWidth: 1,
     borderColor: COLORS.accent,
  
  },
  icon: { fontSize: 13, marginTop: 1 },
  textWrapper: { flex: 1 },
  message: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '500',
    lineHeight: 18,
  },
  subMessage: {
    fontSize: FONTS.sizes.sm,
    lineHeight: 18,
    marginTop: 1,
  },
});
