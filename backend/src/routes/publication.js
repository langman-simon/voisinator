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
} from "../controllers/publication.js";
import { createPublicationValidator, patchPublicationValidator, titleValidator} from "../validators/publication.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
//import { ROLES } from "../constants/roles.js";
//import { authorization } from "../middlewares/authorization";

const router = Router();
router.get("/explore", checkJWT, explorePublications);
router.get("/mine", checkJWT, myPublications);
router.get("/:id",checkJWT, /*authorization(ROLES.USER),*/ validate(idValidator, "params"), findPublicationById);
router.get("/:categoryId",validate(idValidator, "params"), findPublicationByCategoryId);
router.get("/:title",validate(titleValidator), findPublicationsByTitle);
router.get("/:latitude/:longitude/:kmRadius", findPublicationsByRadius);
router.get("/:userId",validate(idValidator, "params"), findPublicationByUserId);
router.post("/",checkJWT, validate(createPublicationValidator, "body"),addPublication);
router.patch("/:id",validate(idValidator),validate(patchPublicationValidator, "body"), patchPublication);
router.delete("/:id",checkJWT, validate(idValidator, "params"), deletePublication);
router.delete("/:id/participate", checkJWT, validate(idValidator, "params"), unparticipate);
router.post("/:id/participate", checkJWT, validate(idValidator, "params"), participate);
export default router;