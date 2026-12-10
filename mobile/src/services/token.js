import { store } from "../store";
import { setCredentials, clearCredentials } from "../store/slices/userSlice";
export const getToken = () => store.getState().user.token;
export const saveToken = (token) => store.dispatch(setCredentials({ token, user: store.getState().user.user }));
export const removeToken = () => store.dispatch(clearCredentials());
