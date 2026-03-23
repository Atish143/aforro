import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  isLoggedIn: boolean;
  userName: string | null;
  phoneNumber: string | null;
}

const initialState: AuthState = {
  isLoggedIn: true,
  userName: 'Rahul',
  phoneNumber: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ userName: string; phone: string }>) {
      state.isLoggedIn = true;
      state.userName = action.payload.userName;
      state.phoneNumber = action.payload.phone;
    },
    logout(state) {
      state.isLoggedIn = false;
      state.userName = null;
      state.phoneNumber = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
