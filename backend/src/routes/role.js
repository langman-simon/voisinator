// corrigé avec l'IA car réduction des CRUD.
import { Router } from "express";
import * as RoleController from "../controllers/role.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();

router.use(checkJWT, checkRole(ROLES.ADMIN));

router.get("/", RoleController.getAllRoles);
router.get("/:id", validate(idValidator, "params"), RoleController.getRole);

export default router;
