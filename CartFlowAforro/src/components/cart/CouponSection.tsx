import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { COLORS, FONTS, BORDER_RADIUS, SPACING } from '../../constants/theme';
import { Coupon } from '../../types';
import { useCoupons } from '../../hooks/useCoupons';
import { useAppSelector } from '../../hooks/useAppSelector';
import { formatPrice } from '../../utils/priceUtils';
import { SectionHeader } from '../common/SectionHeader';

interface CouponCardProps {
  coupon: Coupon;
  onApply: () => void;
  onRemove: () => void;
  orderTotal: number;
}

const CouponCard: React.FC<CouponCardProps> = ({
  coupon,
  onApply,
  onRemove,
  orderTotal,
}) => {
  const isEligible = orderTotal >= coupon.minOrderAmount;

  return (
    <View style={[styles.card, coupon.isApplied && styles.cardApplied]}>
      <View style={styles.discountBadge}>
        <Text style={styles.discountAmount}>
          {formatPrice(coupon.discountAmount)}
        </Text>
        <Text style={styles.discountOff}>OFF</Text>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {coupon.description}
      </Text>
      <Text style={styles.code}>{coupon.code}</Text>
      <TouchableOpacity
        style={[
          styles.applyBtn,
          coupon.isApplied && styles.applyBtnApplied,
          !isEligible && styles.applyBtnDisabled,
        ]}
        onPress={coupon.isApplied ? onRemove : onApply}
        disabled={!isEligible && !coupon.isApplied}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.applyText,
            coupon.isApplied && styles.applyTextApplied,
            !isEligible && !coupon.isApplied && styles.applyTextDisabled,
          ]}
        >
          {coupon.isApplied ? '✓ Applied' : 'Apply'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const CouponSection: React.FC = () => {
  const { available, appliedCoupon, handleApply, handleRemove } = useCoupons();
  const cartItems = useAppSelector(s => s.cart.items);
  const orderTotal = cartItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );

  return (
    <View>
      <SectionHeader title="Top coupons for you" showInfo />
      <FlatList
        data={available}
        horizontal
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CouponCard
            coupon={item}
            orderTotal={orderTotal}
            onApply={() => handleApply(item.id)}
            onRemove={handleRemove}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ width: SPACING.sm }} />}
      />
      {appliedCoupon && (
        <View style={styles.savingRow}>
          <Text style={styles.savingText}>
            🎊 You are saving{' '}
            <Text style={styles.savingAmount}>
              {formatPrice(appliedCoupon.discountAmount)}
            </Text>{' '}
            with this coupon
          </Text>
        </View>
      )}
      <TouchableOpacity style={styles.viewMore}>
        <Text style={styles.viewMoreText}>View more coupons and offers</Text>
        <Text style={styles.chevron}>›</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xs,
  },
  card: {
    width: 120,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.sm,
    gap: SPACING.xs,
    alignItems: 'center',
  },
  cardApplied: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  discountBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.tealLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountAmount: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.teal,
    lineHeight: 14,
  },
  discountOff: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    color: COLORS.teal,
    lineHeight: 12,
  },
  description: {
    fontSize: 9,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 13,
  },
  code: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  applyBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginTop: SPACING.xs,
  },
  applyBtnApplied: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  applyBtnDisabled: {
    borderColor: COLORS.border,
  },
  applyText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.primary,
  },
  applyTextApplied: { color: COLORS.textWhite },
  applyTextDisabled: { color: COLORS.textHint },
  savingRow: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.xs,
  },
  savingText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  savingAmount: {
    fontWeight: '700',
    color: COLORS.primary,
  },
  viewMore: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  viewMoreText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  chevron: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
  },
});
