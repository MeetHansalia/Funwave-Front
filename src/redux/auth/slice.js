import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  userData: null,
  isLoggedIn: false,
  error: null,
};

const AuthApiSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    userStore: (state, { payload }) => {
      state.userData = payload;
    },
    setIsLoggedIn: (state, { payload }) => {
      state.isLoggedIn = payload;
    },
    resetToInitialState() {
      return initialState;
    },
  },
});

export const registerApiSliceReducer = AuthApiSlice.reducer;

export const { userStore, setIsLoggedIn, resetToInitialState } =
  AuthApiSlice.actions;
