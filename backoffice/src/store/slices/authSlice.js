// inspiration :
// https://medium.com/@moishkugel/simple-login-and-logout-with-redux-fc59cd8d748b
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    connectedUser: null,
    token: null,
  },
  reducers: {
    login: (state, action) => {
      state.connectedUser = action.payload.connectedUser;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.connectedUser = null;
      state.token = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
