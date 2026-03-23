import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coupon } from '../types';
import { DUMMY_COUPONS } from '../data/dummyData';

interface CouponState {
  available: Coupon[];
  appliedCoupon: Coupon | null;
}

const initialState: CouponState = {
  available: DUMMY_COUPONS,
  appliedCoupon: null,
};

const couponSlice = createSlice({
  name: 'coupons',
  initialState,
  reducers: {
    applyCoupon(state, action: PayloadAction<string>) {
      const coupon = state.available.find(c => c.id === action.payload);
      if (coupon) {
        state.appliedCoupon = { ...coupon, isApplied: true };
        state.available = state.available.map(c =>
          c.id === action.payload ? { ...c, isApplied: true } : { ...c, isApplied: false },
        );
      }
    },
    removeCoupon(state) {
      if (state.appliedCoupon) {
        state.available = state.available.map(c => ({ ...c, isApplied: false }));
        state.appliedCoupon = null;
      }
    },
  },
});

export const { applyCoupon, removeCoupon } = couponSlice.actions;
export default couponSlice.reducer;
