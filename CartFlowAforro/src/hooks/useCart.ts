import { useAppDispatch, useAppSelector } from './useAppSelector';
import {
  addItem,
  removeItem,
  updateQuantity,
  updateOption,
  clearCart,
} from '../store/cartSlice';
import { Product } from '../types';
import { calculateOrderSummary, getItemCount } from '../utils/priceUtils';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.cart.items);
  const appliedCoupon = useAppSelector(state => state.coupons.appliedCoupon);

  const summary = calculateOrderSummary(items, appliedCoupon);
  const itemCount = getItemCount(items);

  const handleAddItem = (product: Product, optionId?: string) => {
    dispatch(addItem({ product, optionId }));
  };

  const handleRemoveItem = (productId: string) => {
    dispatch(removeItem(productId));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    dispatch(updateQuantity({ productId, quantity }));
  };

  const handleUpdateOption = (productId: string, optionId: string) => {
    dispatch(updateOption({ productId, optionId }));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const getItemQuantity = (productId: string): number => {
    const item = items.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId: string): boolean => {
    return items.some(i => i.product.id === productId);
  };

  return {
    items,
    summary,
    itemCount,
    handleAddItem,
    handleRemoveItem,
    handleUpdateQuantity,
    handleUpdateOption,
    handleClearCart,
    getItemQuantity,
    isInCart,
  };
};
