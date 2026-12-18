import * as RoleModel from "../models/role.js";
import { pool } from "../database/db.js";
import { isSystemRole } from "../services/role.js";

export const getAllRoles = async (req, res) => {
  try {
    const roles = await RoleModel.readRoles(pool);
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch roles" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     RoleNotFound:
 *       description: Role not found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Role not found
 */
export const getRole = async (req, res) => {
  try {
    const role = await RoleModel.readRole(pool, req.val.id);
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch role" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     RoleAlreadyExists:
 *       description: Role already exists
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Role already exists
 */
export const createRole = async (req, res) => {
  try {
    const { label } = req.val;

    const role = await RoleModel.createRole(pool, label);
    res.status(201).json(role);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        error: "Role already exists",
      });
    }
    res.status(500).json({ error: "Failed to create role" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     RoleForbiddenError:
 *       description: Insufficient permissions or protected system role
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - type: object
 *                 required: [message]
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Action or page not allowed
 *               - type: object
 *                 required: [error]
 *                 properties:
 *                   error:
 *                     type: string
 *                     example: System roles cannot be modified or deleted
 */
export const updateRole = async (req, res) => {
  try {
    const existingRole = await RoleModel.readRole(pool, req.val.id);

    if (!existingRole) {
      return res.status(404).json({ error: "Role not found" });
    }

    if (isSystemRole(existingRole)) {
      return res.status(403).json({
        error: "System roles cannot be modified",
      });
    }

    const role = await RoleModel.updateRole(pool, req.val.id, req.val.label);

    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(200).json(role);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        error: "Role already exists",
      });
    }
    res.status(500).json({ error: "Failed to update role" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     RoleDeleteConflict:
 *       description: Role is referenced by other records
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Cannot delete role because it is referenced by other records
 */
export const deleteRole = async (req, res) => {
  try {
    const existingRole = await RoleModel.readRole(pool, req.val.id);

    if (!existingRole) {
      return res.status(404).json({ error: "Role not found" });
    }

    if (isSystemRole(existingRole)) {
      return res.status(403).json({
        error: "System roles cannot be deleted",
      });
    }

    const result = await RoleModel.deleteRole(pool, req.val.id);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.sendStatus(204);
  } catch (error) {
    console.error(error);
    if (error.code === "23503") {
      return res.status(409).json({
        error: "Cannot delete role because it is referenced by other records",
      });
    }
    res.status(500).json({ error: "Failed to delete role" });
  }
};
