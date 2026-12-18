import { Router } from "express";
import {
  addPublication,
  patchPublication,
  deletePublication,
  findPublicationByCategoryId,
  findPublicationById,
  findPublicationsByRadius,
  findPublicationsByTitle,
  findPublicationByUserId,
  explorePublications,
  participate,
  unparticipate,
  myPublications,
  getAllPublicationsAdmin,
  adminDeletePublication,
} from "../controllers/publication.js";
import { createPublicationValidator, patchPublicationValidator, titleValidator} from "../validators/publication.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();
router.use(checkJWT);
router.get("/explore", explorePublications);
router.get("/mine", myPublications);

router.get("/admin", checkRole(ROLES.ADMIN), getAllPublicationsAdmin);
router.delete("/admin/:id", checkRole(ROLES.ADMIN), validate(idValidator, "params"), adminDeletePublication);

router.post("/", validate(createPublicationValidator, "body"),addPublication);
router.get("/:id", validate(idValidator, "params"), findPublicationById);
router.patch("/:id",validate(idValidator),validate(patchPublicationValidator, "body"), patchPublication);
router.delete("/:id", validate(idValidator, "params"), deletePublication);

router.delete("/:id/participate", validate(idValidator, "params"), unparticipate);
router.post("/:id/participate", validate(idValidator, "params"), participate);

export default router;