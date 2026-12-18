import { createSlice } from "@reduxjs/toolkit";

const publicationSlice = createSlice({
  name: "publication",
  initialState: {
    publications: [],
  },
  reducers: {
    setPublications: (state, action) => {
      state.publications = action.payload;
    },
    clearPublications: (state) => {
      state.publications = [];
    },
  },
});

export const { setPublications, clearPublications } = publicationSlice.actions;

export default publicationSlice.reducer;
