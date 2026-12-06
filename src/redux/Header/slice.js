import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    userData: [],
    colorPalette: false,
};

const HeaderApiSlice = createSlice({
    name: "headerSlice",
    initialState,
    reducers: {
        paletteToggle: (state, { payload }) => {
            state.colorPalette = payload;
        },
    },
    extraReducers: (builder) => {
        builder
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

export const {
    paletteToggle,
} = HeaderApiSlice.actions;