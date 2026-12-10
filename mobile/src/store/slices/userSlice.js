import { createSlice } from "@reduxjs/toolkit";

const initialState = { user: null, token: null };
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    updateProfile: (state, action) => {
      if (state.user) state.user = { ...state.user, ...action.payload };
    },
    clearCredentials: () => initialState,
  },
});
export const { setCredentials, updateProfile, clearCredentials } = userSlice.actions;
export default userSlice.reducer;
