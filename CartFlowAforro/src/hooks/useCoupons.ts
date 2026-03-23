import { useAppDispatch, useAppSelector } from './useAppSelector';
import { applyCoupon, removeCoupon } from '../store/couponSlice';

export const useCoupons = () => {
  const dispatch = useAppDispatch();
  const available = useAppSelector(state => state.coupons.available);
  const appliedCoupon = useAppSelector(state => state.coupons.appliedCoupon);

  const handleApply = (couponId: string) => {
    dispatch(applyCoupon(couponId));
  };

  const handleRemove = () => {
    dispatch(removeCoupon());
  };

  return {
    available,
    appliedCoupon,
    handleApply,
    handleRemove,
  };
};
