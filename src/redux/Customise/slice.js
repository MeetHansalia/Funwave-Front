import { createSlice } from "@reduxjs/toolkit";
import { CUSTOMISE_DEFAULTS } from "@/constants/customise";

const initialState = {
  loading: false,
  ...CUSTOMISE_DEFAULTS,
};

const CustomiseApiSlice = createSlice({
  name: "customiseSlice",
  initialState,
  reducers: {
    setCustomiseOpen: (state, { payload }) => {
      state.isOpen = Boolean(payload);
    },
    toggleCustomiseOpen: (state) => {
      state.isOpen = !state.isOpen;
    },
    setCustomiseTheme: (state, { payload }) => {
      state.theme = payload;
    },
    setCustomiseColor: (state, { payload }) => {
      state.color = payload;
    },
    setCustomiseDensity: (state, { payload }) => {
      state.density = payload;
    },
    setCustomiseLayout: (state, { payload }) => {
      state.layout = payload;
    },
    setCustomiseContainer: (state, { payload }) => {
      state.container = payload;
    },
    setCustomiseDirection: (state, { payload }) => {
      state.direction = payload;
    },
    resetCustomiseDefaults: (state) => {
      const { isOpen } = state;
      Object.assign(state, {
        loading: false,
        ...CUSTOMISE_DEFAULTS,
        isOpen,
      });
    },
  },
  extraReducers: (builder) => {
    builder;
  },
});

export const customiseApiSliceReducer = CustomiseApiSlice.reducer;

export const {
  setCustomiseOpen,
  toggleCustomiseOpen,
  setCustomiseTheme,
  setCustomiseColor,
  setCustomiseDensity,
  setCustomiseLayout,
  setCustomiseContainer,
  setCustomiseDirection,
  resetCustomiseDefaults,
} = CustomiseApiSlice.actions;
