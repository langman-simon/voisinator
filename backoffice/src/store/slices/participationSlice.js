import { createResourceSlice } from "../createResourceSlice.js";
import { getAllParticipations } from "../../services/participationService.js";

export const participationResource = createResourceSlice(
  "participations",
  getAllParticipations,
);

export default participationResource.reducer;
