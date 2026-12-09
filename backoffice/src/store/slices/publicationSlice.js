import { createResourceSlice } from "../createResourceSlice.js";
import { getAllPublications } from "../../services/publicationService.js";

export const publicationResource = createResourceSlice(
  "publications",
  getAllPublications,
);

export default publicationResource.reducer;
