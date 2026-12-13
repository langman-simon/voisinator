import { Router } from "express";
import * as RoleController from "../controllers/role.js";
import { createRoleSchema, patchRoleSchema } from "../validators/role.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();

// all routes below require authentication and admin role
router.use(checkJWT, checkRole(ROLES.ADMIN));

router.get("/", RoleController.getAllRoles);
router.get("/:id", validate(idValidator, "params"), RoleController.getRole);
router.post("/", validate(createRoleSchema, "body"), RoleController.createRole);
router.patch(
  "/:id",
  validate(idValidator, "params"),
  validate(patchRoleSchema, "body"),
  RoleController.updateRole,
);
router.delete(
  "/:id",
  validate(idValidator, "params"),
  RoleController.deleteRole,
);

export default router;
