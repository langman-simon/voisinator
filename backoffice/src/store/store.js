// inpsiration :
// https://medium.com/@moishkugel/simple-login-and-logout-with-redux-fc59cd8d748b
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
  },
});
