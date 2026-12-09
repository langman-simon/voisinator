import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer, { clearCredentials } from "./slices/authSlice.js";
import userReducer from "./slices/userSlice.js";
import publicationReducer from "./slices/publicationSlice.js";
import categoryReducer from "./slices/categorySlice.js";
import roleReducer from "./slices/roleSlice.js";
import participationReducer from "./slices/participationSlice.js";

const combinedReducer = combineReducers({
  auth: authReducer,
  users: userReducer,
  publications: publicationReducer,
  categories: categoryReducer,
  roles: roleReducer,
  participations: participationReducer,
});

const rootReducer = (state, action) => {
  if (clearCredentials.match(action)) {
    return combinedReducer(undefined, action);
  }

  return combinedReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  devTools: false,
});
