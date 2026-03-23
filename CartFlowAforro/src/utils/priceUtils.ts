import { CartItem, Coupon, OrderSummaryData } from '../types';

export const formatPrice = (amount: number): string => `₹${amount}`;

export const formatStrikePrice = (amount: number): string => `₹${amount}`;

export const calculateOrderSummary = (
  items: CartItem[],
  appliedCoupon: Coupon | null,
  cashbackAmount?: number,
): OrderSummaryData => {
  const originalItemTotal = items.reduce(
    (sum, item) => sum + item.product.originalPrice * item.quantity,
    0,
  );
  const itemTotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const deliveryFee = itemTotal >= 500 ? 0 : 40;
  const productDiscount = originalItemTotal - itemTotal;
  const couponDiscount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const platformFee = 5;
  const totalPayable = itemTotal + deliveryFee - couponDiscount + platformFee;
  const totalSavings = productDiscount + couponDiscount;

  return {
    itemTotal,
    originalItemTotal,
    deliveryFee,
    discount: -(productDiscount),
    couponDiscount,
    platformFee,
    totalPayable,
    totalSavings,
    cashbackAmount,
  };
};

export const getDiscountPercent = (price: number, originalPrice: number): number => {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const getItemCount = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};
