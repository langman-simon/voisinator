import { Router } from "express";
import * as CategoryController from "../controllers/category.js";

import {
  createCategorySchema,
  patchCategorySchema,
} from "../validators/category.js";

import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();

router.get("/", CategoryController.getAllCategories);
router.get(
  "/:id",
  validate(idValidator, "params"),
  CategoryController.getCategory,
);
router.post(
  "/",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(createCategorySchema, "body"),
  CategoryController.createCategory,
);
router.patch(
  "/:id",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(idValidator, "params"),
  validate(patchCategorySchema, "body"),
  CategoryController.updateCategory,
);
router.delete(
  "/:id",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(idValidator, "params"),
  CategoryController.deleteCategory,
);

export default router;
