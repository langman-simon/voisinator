import { createResourceSlice } from "../createResourceSlice.js";
import { getAllRoles } from "../../services/roleService.js";

export const roleResource = createResourceSlice("roles", getAllRoles);

export default roleResource.reducer;
