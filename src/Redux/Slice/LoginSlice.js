import { LoginApi } from '../API/LoginApi';
import { createSlice } from '@reduxjs/toolkit';

const LoginSlice = createSlice({
  name: 'Login',
  initialState: {
    LoginLoading: false,
    isError: false,
    isLoggedin: false,
    LoginData: [],
  },

  reducers: {
    logout: (state) => {
      state.isLoggedin = false;
      state.LoginData = [];
    },
    clearError: (state) => {
      state.isError = false;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(LoginApi.pending, (state, action) => {
      state.LoginLoading = true;
      state.isError = false;
    });
    builder.addCase(LoginApi.fulfilled, (state, action) => {
      state.LoginLoading = false;
      state.LoginData = action.payload;
      state.isLoggedin = true;
      state.isError = false;
    });
    builder.addCase(LoginApi.rejected, (state, action) => {
      state.LoginLoading = false;
      state.isError = true;
    });
  },
});

export const { logout, clearError } = LoginSlice.actions;

export default LoginSlice.reducer;
