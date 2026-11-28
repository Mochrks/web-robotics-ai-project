import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ContactModalMode, ToastState } from "../../types";

interface ContactModalState {
  isOpen: boolean;
  mode: ContactModalMode;
  preselectedTopic: string;
}

interface UiState {
  activeSection: string;
  isMobileMenuOpen: boolean;
  isVideoModalOpen: boolean;
  contactModal: ContactModalState;
  toast: ToastState;
}

const initialState: UiState = {
  activeSection: "home",
  isMobileMenuOpen: false,
  isVideoModalOpen: false,
  contactModal: {
    isOpen: false,
    mode: "contact",
    preselectedTopic: "General Inquiry",
  },
  toast: {
    visible: false,
    message: "",
    type: "success",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },
    openVideoModal(state) {
      state.isVideoModalOpen = true;
      state.isMobileMenuOpen = false;
    },
    closeVideoModal(state) {
      state.isVideoModalOpen = false;
    },
    openContactModal(state, action: PayloadAction<{ mode: ContactModalMode; topic?: string }>) {
      state.contactModal = {
        isOpen: true,
        mode: action.payload.mode,
        preselectedTopic: action.payload.topic ?? "General Inquiry",
      };
      state.isMobileMenuOpen = false;
      state.isVideoModalOpen = false;
    },
    closeContactModal(state) {
      state.contactModal.isOpen = false;
    },
    showToast(state, action: PayloadAction<{ message: string; type?: ToastState["type"] }>) {
      state.toast = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type ?? "success",
      };
    },
    hideToast(state) {
      state.toast.visible = false;
    },
  },
});

export const {
  setActiveSection,
  toggleMobileMenu,
  closeMobileMenu,
  openVideoModal,
  closeVideoModal,
  openContactModal,
  closeContactModal,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
