import { createSlice } from "@reduxjs/toolkit";
import {
  SIDEBAR_DEFAULT_OPEN_SECTIONS,
  SIDEBAR_DEFAULT_OPTION,
} from "@/constants/sidebar";

const initialState = {
  loading: false,
  selectedOption: SIDEBAR_DEFAULT_OPTION,
  collapsed: false,
  openSections: [...SIDEBAR_DEFAULT_OPEN_SECTIONS],
};

const SidebarApiSlice = createSlice({
  name: "sidebarSlice",
  initialState,
  reducers: {
    setSelectedOption: (state, { payload }) => {
      state.selectedOption = payload;
    },
    toggleSidebar: (state) => {
      state.collapsed = !state.collapsed;
    },
    setSidebarCollapsed: (state, { payload }) => {
      state.collapsed = Boolean(payload);
    },
    toggleSection: (state, { payload }) => {
      const sectionId = payload;
      if (state.openSections.includes(sectionId)) {
        state.openSections = state.openSections.filter((id) => id !== sectionId);
      } else {
        state.openSections.push(sectionId);
      }
    },
    setSectionOpen: (state, { payload }) => {
      const { sectionId, open } = payload;
      const isOpen = state.openSections.includes(sectionId);
      if (open && !isOpen) {
        state.openSections.push(sectionId);
      } else if (!open && isOpen) {
        state.openSections = state.openSections.filter((id) => id !== sectionId);
      }
    },
  },
  extraReducers: (builder) => {
    builder;
  },
});

export const sidebarApiSliceReducer = SidebarApiSlice.reducer;

export const {
  setSelectedOption,
  toggleSidebar,
  setSidebarCollapsed,
  toggleSection,
  setSectionOpen,
} = SidebarApiSlice.actions;
