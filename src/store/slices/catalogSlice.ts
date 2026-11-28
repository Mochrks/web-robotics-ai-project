import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CatalogState {
  selectedProductId: string | null;
  selectedServiceId: string | null;
}

const initialState: CatalogState = {
  selectedProductId: null,
  selectedServiceId: null,
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {
    selectProduct(state, action: PayloadAction<string>) {
      state.selectedProductId = action.payload;
      state.selectedServiceId = null;
    },
    selectService(state, action: PayloadAction<string>) {
      state.selectedServiceId = action.payload;
      state.selectedProductId = null;
    },
    clearSelection(state) {
      state.selectedProductId = null;
      state.selectedServiceId = null;
    },
  },
});

export const { selectProduct, selectService, clearSelection } = catalogSlice.actions;

export default catalogSlice.reducer;
