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

/**
 * @swagger
 * tags:
 *   - name: Category
 *     description: Category management
 */
const router = Router();

/**
 * @swagger
 * /category:
 *   get:
 *     tags:
 *       - Category
 *     summary: Get all categories
 *     description: Authenticated user or administrator access required.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.get(
  "/",
  checkJWT,
  checkRole(ROLES.USER, ROLES.ADMIN),
  CategoryController.getAllCategories,
);
/**
 * @swagger
 * /category/{id}:
 *   get:
 *     tags:
 *       - Category
 *     summary: Get a category by ID
 *     description: Authenticated user or administrator access required.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     responses:
 *       200:
 *         description: Category successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       404:
 *         $ref: '#/components/responses/CategoryNotFound'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.get(
  "/:id",
  checkJWT,
  checkRole(ROLES.USER, ROLES.ADMIN),
  validate(idValidator, "params"),
  CategoryController.getCategory,
);
/**
 * @swagger
 * /category:
 *   post:
 *     tags:
 *       - Category
 *     summary: Create a category
 *     description: Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryCreateInput'
 *     responses:
 *       201:
 *         description: Category successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       409:
 *         $ref: '#/components/responses/CategoryAlreadyExists'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.post(
  "/",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(createCategorySchema, "body"),
  CategoryController.createCategory,
);
/**
 * @swagger
 * /category/{id}:
 *   patch:
 *     tags:
 *       - Category
 *     summary: Update a category
 *     description: Partially updates a category. Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryUpdateInput'
 *     responses:
 *       200:
 *         description: Category successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         $ref: '#/components/responses/CategoryUpdateBadRequest'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       404:
 *         $ref: '#/components/responses/CategoryNotFound'
 *       409:
 *         $ref: '#/components/responses/CategoryAlreadyExists'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.patch(
  "/:id",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(idValidator, "params"),
  validate(patchCategorySchema, "body"),
  CategoryController.updateCategory,
);
/**
 * @swagger
 * /category/{id}:
 *   delete:
 *     tags:
 *       - Category
 *     summary: Delete a category
 *     description: Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     responses:
 *       204:
 *         description: Category successfully deleted
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       404:
 *         $ref: '#/components/responses/CategoryNotFound'
 *       409:
 *         $ref: '#/components/responses/CategoryDeleteConflict'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.delete(
  "/:id",
  checkJWT,
  checkRole(ROLES.ADMIN),
  validate(idValidator, "params"),
  CategoryController.deleteCategory,
);

export default router;
