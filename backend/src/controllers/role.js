import * as RoleModel from "../models/role.js";
import { pool } from "../db.js";

export const getAllRoles = async (req, res) => {
  try {
    const roles = await RoleModel.readRoles(pool);
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getRole = async (req, res) => {
  try {
    const role = await RoleModel.readRole(pool, req.val.id);
    if (!role) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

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
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateRole = async (req, res) => {
  try {
    const { label } = req.val;

    const role = await RoleModel.updateRole(pool, req.val.id, label);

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
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteRole = async (req, res) => {
  try {
    const result = await RoleModel.deleteRole(pool, req.val.id);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Role not found" });
    }
    res.status(204);
  } catch (error) {
    if (error.code === "23503") {
      return res.status(409).json({
        error: "Cannot delete role because it is referenced by other records",
      });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};
