import { createResourceSlice } from "../createResourceSlice.js";
import { getAllCategories } from "../../services/categoryService.js";

export const categoryResource = createResourceSlice(
  "categories",
  getAllCategories,
);

export default categoryResource.reducer;
