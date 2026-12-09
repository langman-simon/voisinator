import { createResourceSlice } from "../createResourceSlice.js";
import { getAllUsers } from "../../services/userService.js";

export const userResource = createResourceSlice("users", getAllUsers);

export default userResource.reducer;
