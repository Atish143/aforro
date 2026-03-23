import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { OrderSummaryData } from '../../types';
import { formatPrice } from '../../utils/priceUtils';

interface Props {
  summary: OrderSummaryData;
  amountNeededForFreeDelivery?: number;
}

interface RowProps {
  label: string;
  value: string;
  valueStyle?: object;
  labelStyle?: object;
  subLabel?: string;
}

const SummaryRow: React.FC<RowProps> = ({
  label,
  value,
  valueStyle,
  labelStyle,
  subLabel,
}) => (
  <View style={styles.row}>
    <View style={styles.labelWrapper}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>
      {subLabel ? <Text style={styles.strikeSubLabel}>{subLabel}</Text> : null}
    </View>
    <Text style={[styles.value, valueStyle]}>{value}</Text>
  </View>
);

export const OrderSummary: React.FC<Props> = ({
  summary,
  amountNeededForFreeDelivery,
}) => {
  const {
    itemTotal,
    originalItemTotal,
    deliveryFee,
    discount,
    couponDiscount,
    platformFee,
    totalPayable,
    totalSavings,
  } = summary;

  return (
    <View style={styles.card}>
      {/* Item total */}
      <SummaryRow
        label="Item total"
        value={formatPrice(itemTotal)}
        subLabel={originalItemTotal > itemTotal ? formatPrice(originalItemTotal) : undefined}
      />
      <View style={styles.divider} />

      {/* Delivery fee */}
      <View style={styles.row}>
        <View style={styles.labelWrapper}>
          <Text style={styles.label}>Delivery fee</Text>
          {amountNeededForFreeDelivery && amountNeededForFreeDelivery > 0 ? (
            <Text style={styles.freeDeliveryHint}>
              Add items worth {formatPrice(amountNeededForFreeDelivery)} to get free delivery
            </Text>
          ) : null}
        </View>
        <Text style={[styles.value, deliveryFee === 0 && styles.freeText]}>
          {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
        </Text>
      </View>
      <View style={styles.divider} />

      {/* Discount */}
      {discount < 0 && (
        <>
          <SummaryRow
            label="Discount"
            value={formatPrice(discount)}
            valueStyle={styles.savingValue}
          />
          <View style={styles.divider} />
        </>
      )}

      {/* Coupon discount */}
      {couponDiscount > 0 && (
        <>
          <SummaryRow
            label="Coupon discount"
            value={`-${formatPrice(couponDiscount)}`}
            valueStyle={styles.savingValue}
          />
          <View style={styles.divider} />
        </>
      )}

      {/* Platform fee */}
      <SummaryRow
        label="Platform fee"
        value={formatPrice(platformFee)}
      />

      {/* Bold total divider */}
      <View style={styles.totalDivider} />

      {/* Total payable */}
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Total payable amount</Text>
        <Text style={styles.totalValue}>{formatPrice(totalPayable)}</Text>
      </View>

      {/* Savings pill inside card */}
      {totalSavings > 0 && (
        <View style={styles.savingsPill}>
          <Text style={styles.savingsPillText}>
            🎉 You are saving {formatPrice(totalSavings)} with this order!
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    paddingVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  labelWrapper: { flex: 1, gap: 3 },
  label: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary },
  strikeSubLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textHint,
    textDecorationLine: 'line-through',
  },
  value: { fontSize: FONTS.sizes.sm, fontWeight: '500', color: COLORS.textPrimary },
  freeText: { color: COLORS.primary, fontWeight: '700' },
  freeDeliveryHint: { fontSize: FONTS.sizes.xs, color: COLORS.primary },
  savingValue: { color: COLORS.savingGreen, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.divider, marginHorizontal: SPACING.md },
  totalDivider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
  },
  totalLabel: { fontSize: FONTS.sizes.base, fontWeight: '700', color: COLORS.textPrimary },
  totalValue: { fontSize: FONTS.sizes.base, fontWeight: '700', color: COLORS.textPrimary },
  savingsPill: {
    backgroundColor: COLORS.tealLight,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  savingsPillText: { fontSize: FONTS.sizes.sm, fontWeight: '600', color: COLORS.teal },
});
