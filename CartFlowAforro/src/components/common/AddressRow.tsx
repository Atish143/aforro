import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { Address } from '../../types';

interface Props {
  address: Address;
  onChangePress: () => void;
  showDeliveryTime?: boolean;
}

export const AddressRow: React.FC<Props> = ({
  address,
  onChangePress,
  showDeliveryTime = false,
}) => (
  <View style={styles.container}>
    <Text style={styles.pin}>📍</Text>
    <View style={styles.info}>
      {showDeliveryTime && address.deliveryType === 'instant' ? (
        <Text style={styles.deliveryLine}>
          Deliver in{' '}
          <Text style={styles.deliveryBold}>
            {address.estimatedMinutes} mins
          </Text>
        </Text>
      ) : (
        <Text style={styles.label}>Deliver to {address.label}</Text>
      )}
      <Text style={styles.addressText} numberOfLines={1}>
        {address.plotNo}, {address.locality}
      </Text>
    </View>
    <TouchableOpacity onPress={onChangePress} activeOpacity={0.7}>
      <Text style={styles.change}>Change</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    gap: SPACING.xs,
  },
  pin: { fontSize: 14 },
  info: { flex: 1 },
  label: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  deliveryLine: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textPrimary,
  },
  deliveryBold: {
    fontWeight: '700',
    color: COLORS.primary,
  },
  addressText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  change: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
