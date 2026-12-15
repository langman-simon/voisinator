// inpsiration :
// https://medium.com/@moishkugel/simple-login-and-logout-with-redux-fc59cd8d748b
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import publicationReducer from "./slices/publicationSlice";
import categoryReducer from "./slices/categorySlice";
import roleReducer from "./slices/roleSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    publication: publicationReducer,
    category: categoryReducer,
    role: roleReducer,
  },
});
