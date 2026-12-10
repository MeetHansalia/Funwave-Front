import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  userData: [],
  colorPalette: false,
  notifications: false,
  newOrderPageOpen: false,
};

const HeaderApiSlice = createSlice({
  name: "headerSlice",
  initialState,
  reducers: {
    paletteToggle: (state, { payload }) => {
      state.colorPalette = payload;
    },
    notificationsToggle: (state, { payload }) => {
      state.notifications = payload;
    },
    newOrderPageOpen: (state, { payload }) => {
      state.newOrderPageOpen = payload;
    },
  },
  extraReducers: (builder) => {
    builder;
    // .addCase(registerAction.pending, (state, { payload }) => {
    //   state.loading = true;
    //   state.error = null;
    // })
    // .addCase(registerAction.fulfilled, (state, { payload }) => {
    //   state.loading = false;
    //   state.error = null;
    // })
    // .addCase(registerAction.rejected, (state, { payload }) => {
    //   state.loading = false;
    //   state.error = payload;
    // })
  },
});

export const headerApiSliceReducer = HeaderApiSlice.reducer;

export const { paletteToggle, notificationsToggle, newOrderPageOpen } =
  HeaderApiSlice.actions;
