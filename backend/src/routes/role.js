import { Router } from "express";
import * as RoleController from "../controllers/role.js";
import { createRoleSchema, patchRoleSchema } from "../validators/role.js";
import { idValidator } from "../validators/id.js";
import { validate } from "../middlewares/validations/validate.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

/**
 * @swagger
 * tags:
 *   - name: Role
 *     description: Role management
 */
const router = Router();

// all routes below require authentication and admin role
router.use(checkJWT, checkRole(ROLES.ADMIN));

/**
 * @swagger
 * /role:
 *   get:
 *     tags:
 *       - Role
 *     summary: Get all roles
 *     description: Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Roles successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Role'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.get("/", RoleController.getAllRoles);
/**
 * @swagger
 * /role/{id}:
 *   get:
 *     tags:
 *       - Role
 *     summary: Get a role by ID
 *     description: Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     responses:
 *       200:
 *         description: Role successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       404:
 *         $ref: '#/components/responses/RoleNotFound'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.get("/:id", validate(idValidator, "params"), RoleController.getRole);
/**
 * @swagger
 * /role:
 *   post:
 *     tags:
 *       - Role
 *     summary: Create a new role
 *     description: Administrator access required.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       201:
 *         description: Role successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       409:
 *         $ref: '#/components/responses/RoleAlreadyExists'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.post("/", validate(createRoleSchema, "body"), RoleController.createRole);
/**
 * @swagger
 * /role/{id}:
 *   patch:
 *     tags:
 *       - Role
 *     summary: Update a role
 *     description: Administrator access required. System roles cannot be modified.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleInput'
 *     responses:
 *       200:
 *         description: Role successfully updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Role'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/RoleForbiddenError'
 *       404:
 *         $ref: '#/components/responses/RoleNotFound'
 *       409:
 *         $ref: '#/components/responses/RoleAlreadyExists'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.patch(
  "/:id",
  validate(idValidator, "params"),
  validate(patchRoleSchema, "body"),
  RoleController.updateRole,
);
/**
 * @swagger
 * /role/{id}:
 *   delete:
 *     tags:
 *       - Role
 *     summary: Delete a role
 *     description: Administrator access required. System roles cannot be deleted.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdParameter'
 *     responses:
 *       204:
 *         description: Role successfully deleted
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/RoleForbiddenError'
 *       404:
 *         $ref: '#/components/responses/RoleNotFound'
 *       409:
 *         $ref: '#/components/responses/RoleDeleteConflict'
 *       500:
 *         $ref: '#/components/responses/ProtectedInternalServerError'
 */
router.delete(
  "/:id",
  validate(idValidator, "params"),
  RoleController.deleteRole,
);

export default router;
