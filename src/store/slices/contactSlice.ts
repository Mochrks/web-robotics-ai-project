import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ContactSubmission } from "../../types";

interface ContactState {
  submissions: ContactSubmission[];
}

const initialState: ContactState = {
  submissions: [],
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    addSubmission(state, action: PayloadAction<ContactSubmission>) {
      state.submissions.unshift(action.payload);
    },
  },
});

export const { addSubmission } = contactSlice.actions;

export default contactSlice.reducer;
