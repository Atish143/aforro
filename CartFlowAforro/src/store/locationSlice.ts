import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Address } from '../types';
import { DUMMY_ADDRESS } from '../data/dummyData';

interface LocationState {
  hasPermission: boolean;
  isServiceable: boolean;
  currentAddress: Address | null;
  deliveryType: 'instant' | 'slot';
}

const initialState: LocationState = {
  hasPermission: true,
  isServiceable: true,
  currentAddress: DUMMY_ADDRESS,
  deliveryType: 'instant',
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setPermission(state, action: PayloadAction<boolean>) {
      state.hasPermission = action.payload;
      if (!action.payload) {
        state.currentAddress = null;
        state.isServiceable = false;
      }
    },
    setServiceable(state, action: PayloadAction<boolean>) {
      state.isServiceable = action.payload;
    },
    setAddress(state, action: PayloadAction<Address>) {
      state.currentAddress = action.payload;
      state.isServiceable = action.payload.isServiceable;
      state.deliveryType = action.payload.deliveryType;
    },
    setDeliveryType(state, action: PayloadAction<'instant' | 'slot'>) {
      state.deliveryType = action.payload;
    },
  },
});

export const { setPermission, setServiceable, setAddress, setDeliveryType } =
  locationSlice.actions;
export default locationSlice.reducer;
