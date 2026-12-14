import * as RoleModel from "../models/role.js";
import { pool } from "../database/db.js";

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
