"use client";

import { configureStore } from "@reduxjs/toolkit";
import { CUSTOMISE_DEFAULTS } from "@/constants/customise";
import {
  readStoredAccentColor,
  readStoredCustomiseTheme,
} from "@/lib/customise-theme";
import rootReducer from "./rootReducers";

export function makeStore() {
  const isBrowser = typeof window !== "undefined";

  return configureStore({
    reducer: rootReducer,
    preloadedState: {
      customiseApiSlice: {
        loading: false,
        ...CUSTOMISE_DEFAULTS,
        theme: isBrowser ? readStoredCustomiseTheme() : CUSTOMISE_DEFAULTS.theme,
        color: isBrowser ? readStoredAccentColor() : CUSTOMISE_DEFAULTS.color,
      },
    },
  });
}
