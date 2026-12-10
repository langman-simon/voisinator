import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import { clearCredentials } from "./slices/authSlice.js";

const initialState = {
  items: [],
  loading: false,
  saving: false,
  error: null,
  mutationError: null,
  requestId: null,
  mutationId: null,
};

function handleUnauthorized(error, token, dispatch, getState) {
  if (error.status === 401 && token && getState().auth.token === token) {
    dispatch(clearCredentials());
  }
}

export function createResourceSlice(name, fetchAll) {
  const load = createAsyncThunk(
    `${name}/load`,
    async (_, { getState, dispatch, rejectWithValue, signal }) => {
      const token = getState().auth.token;

      try {
        if (!token) throw new Error("Session indisponible.");

        const items = await fetchAll(token, signal);

        if (!Array.isArray(items)) {
          throw new Error("Le serveur ne retourne pas une liste valide.");
        }

        return items;
      } catch (error) {
        handleUnauthorized(error, token, dispatch, getState);
        return rejectWithValue(error.message || "Chargement impossible.");
      }
    },
  );

  const slice = createSlice({
    name,
    initialState: { ...initialState, items: [] },
    reducers: {
      mutationStarted: (state, action) => {
        state.saving = true;
        state.mutationError = null;
        state.mutationId = action.payload;
      },
      mutationFinished: (state, action) => {
        if (state.mutationId !== action.payload) return;
        state.saving = false;
        state.mutationId = null;
      },
      mutationFailed: (state, action) => {
        if (state.mutationId !== action.payload.id) return;
        state.saving = false;
        state.mutationId = null;
        state.mutationError = action.payload.message;
      },
      clearMutationError: (state) => {
        state.mutationError = null;
      },
    },
    extraReducers: (builder) => {
      builder
        .addCase(load.pending, (state, action) => {
          state.loading = true;
          state.error = null;
          state.requestId = action.meta.requestId;
        })
        .addCase(load.fulfilled, (state, action) => {
          if (state.requestId !== action.meta.requestId) return;
          state.items = action.payload;
          state.loading = false;
          state.requestId = null;
        })
        .addCase(load.rejected, (state, action) => {
          if (state.requestId !== action.meta.requestId) return;
          state.loading = false;
          state.requestId = null;
          state.error = action.meta.aborted ? null : (action.payload || action.error.message);
        });
    },
  });

  const mutate = (operation) => async (dispatch, getState) => {
    const token = getState().auth.token;
    if (!token || getState()[name].saving) return false;

    const id = nanoid();
    dispatch(slice.actions.mutationStarted(id));

    try {
      await operation(token);

      if (getState()[name].mutationId !== id) return false;

      const result = await dispatch(load());
      if (getState()[name].mutationId !== id) return false;
      dispatch(slice.actions.mutationFinished(id));
      return { refreshed: load.fulfilled.match(result) };
    } catch (error) {
      handleUnauthorized(error, token, dispatch, getState);
      dispatch(
        slice.actions.mutationFailed({
          id,
          message: error.message || "Opération impossible.",
        }),
      );
      return false;
    }
  };

  return {
    name,
    reducer: slice.reducer,
    load,
    mutate,
    clearMutationError: slice.actions.clearMutationError,
  };
}
