import { createSlice, nanoid } from "@reduxjs/toolkit";
import * as authService from "../../services/authService.js";

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
  requestId: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStarted: (state, action) => {
      state.loading = true;
      state.error = null;
      state.requestId = action.payload;
    },
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.loading = false;
      state.error = null;
      state.requestId = null;
    },
    loginFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.requestId = null;
    },
    clearCredentials: () => ({ ...initialState }),
  },
});

export const { loginStarted, setCredentials, loginFailed, clearCredentials } =
  authSlice.actions;

export const loginAdmin = (credentials) => async (dispatch, getState) => {
  if (getState().auth.loading || getState().auth.token) return;

  const requestId = nanoid();
  dispatch(loginStarted(requestId));

  try {
    const { token, user } = await authService.login(credentials);
    const profile = await authService.getAuthenticatedUser(user.id, token);

    if (getState().auth.requestId !== requestId) return;

    if (profile.role_label !== "admin") {
      throw new Error("Accès réservé aux administrateurs.");
    }

    dispatch(setCredentials({ user: profile, token }));
  } catch (error) {
    if (getState().auth.requestId === requestId) {
      dispatch(loginFailed(error.message || "Connexion impossible."));
    }
  }
};

export default authSlice.reducer;
