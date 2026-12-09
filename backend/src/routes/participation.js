import { Router } from "express";
import {
  createParticipation,
  getAllParticipations,
} from "../controllers/participation.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();

router.post(
  "/:id",
  checkJWT,
  validate(idValidator, "params"),
  checkRole(ROLES.USER, ROLES.ADMIN),
  createParticipation,
);

router.get("/", checkJWT, checkRole(ROLES.ADMIN), getAllParticipations);

export default router;
