import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import couponReducer from './couponSlice';
import locationReducer from './locationSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    coupons: couponReducer,
    location: locationReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
