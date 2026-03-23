import { Coupon } from '../types';

export const isCouponValid = (coupon: Coupon, orderTotal: number): boolean => {
  return orderTotal >= coupon.minOrderAmount;
};

export const getCouponError = (coupon: Coupon, orderTotal: number): string | null => {
  if (orderTotal < coupon.minOrderAmount) {
    return `Add items worth ₹${coupon.minOrderAmount - orderTotal} more to use this coupon`;
  }
  return null;
};
