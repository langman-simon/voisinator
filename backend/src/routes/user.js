import { Router } from "express";
import {
  login,
  getUser,
  getAllUsers,
  register,
  patchUser,
  deleteUser,
  patchRoleByAdmin,
  getMe,
} from "../controllers/user.js";
import {
  createUserValidator,
  patchUserValidator,
  patchRoleByAdminValidator,
} from "../validators/user.js";
import { idValidator } from "../validators/id.js";
import { loginValidator } from "../validators/login.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";
import { checkOwnerOrAdmin } from "../middlewares/authorization/checkOwnerOrAdmin.js";

const router = Router();

router.post("/login", validate(loginValidator, "body"), login);
router.post("/register", validate(createUserValidator, "body"), register);

router.use(checkJWT);

router.get("/me", getMe);

router.get("/", checkRole(ROLES.ADMIN), getAllUsers);

router.get("/:id", validate(idValidator, "params"), checkOwnerOrAdmin, getUser);

router.patch(
  "/:id",
  validate(idValidator, "params"),
  checkOwnerOrAdmin,
  validate(patchUserValidator, "body"),
  patchUser,
);

router.patch(
  "/:id/role",
  checkRole(ROLES.ADMIN),
  validate(idValidator, "params"),
  validate(patchRoleByAdminValidator, "body"),
  patchRoleByAdmin,
);

router.delete(
  "/:id",
  validate(idValidator, "params"),
  checkOwnerOrAdmin,
  deleteUser,
);

export default router;
