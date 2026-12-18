import * as userModel from "../models/user.js";
import { readRoleByLabel } from "../models/role.js";
import { pool } from "../database/db.js";
import { hashPassword, verifyPassword } from "../services/password.js";
import { getGeocodeFromAdress } from "../services/geolocalisation.js";
import jwt from "jsonwebtoken";
import { ROLES } from "../constants/roles.js";

const login = async (req, res) => {
  try {
    const { email, password } = req.val;

    const user = await userModel.readUserByEmail(pool, {
      email,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const isValid = await verifyPassword(user.password_hash, password);

    if (!isValid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const payload = {
      id: user.id,
      pseudo: user.pseudo,
      email: user.email,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(200).json({
      token,
      user: payload,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await userModel.readUserById(pool, {
      id: req.user.id,
    });
    if (!user) return res.status(401).json({ message: "User not found" });
    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const register = async (req, res) => {
  try {
    let {
      pseudo,
      first_name,
      name,
      email,
      latitude,
      longitude,
      user_address,
      search_radius_km,
    } = req.val;

    let { password } = req.val;

    const userExists = await userModel.checkIfUserExistByEmail(pool, {
      email,
    });

    if (userExists) {
      return res.status(409).json({ message: "User already exists" });
    }

    const role = await readRoleByLabel(pool, ROLES.USER);

    if (!role) {
      return res.status(500).json({ message: "Internal server error" });
    }

    const { id } = role;

    if ((latitude == null) !== (longitude == null)) {
      return res
        .status(400)
        .json({ message: "Latitude and longitude must be provided together" });
    }

    if (latitude == null && longitude == null) {
      const coords = await getGeocodeFromAdress(user_address);
      if (!coords)
        return res.status(400).json({ message: "Adresse introuvable" });
      ({ latitude, longitude } = coords);
    }

    password = await hashPassword(password);

    await userModel.createUser(pool, {
      role_id: id,
      pseudo,
      first_name,
      name,
      email,
      password,
      latitude,
      longitude,
      user_address,
      search_radius_km,
    });

    return res.status(201).json({ message: "User added successfully" });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ message: "User already exists" });
    }
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.val;

    const user = await userModel.readUserById(pool, { id });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.readAllUsers(pool);

    return res.status(200).json(users);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const getAllUsersV2 = async (req, res) => {
  try {
    const users = await userModel.readAllUsers(pool);

    return res.status(200).json({
      total: users.length,
      users: users,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const patchUser = async (req, res) => {
  try {
    let {
      id,
      pseudo,
      first_name,
      name,
      latitude,
      longitude,
      user_address,
      search_radius_km,
    } = req.val;

    let { password } = req.val;

    const fields = [
      pseudo,
      first_name,
      name,
      password,
      latitude,
      longitude,
      user_address,
      search_radius_km,
    ];

    if (fields.every((value) => value === undefined || value === null)) {
      return res.status(400).json({
        message: "No fields to update",
      });
    }

    const user = await userModel.readUserById(pool, { id });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (password !== undefined && password !== null && req.user.id !== id) {
      return res.status(403).json({
        message: "You cannot change another user's password",
      });
    }

    // généré par IA
    if ((latitude == null) !== (longitude == null)) {
      return res
        .status(400)
        .json({ message: "Latitude and longitude must be provided together" });
    }
    // généré par IA
    if (latitude != null && longitude != null && user_address == null) {
      return res.status(400).json({
        message: "An address must be provided with coordinates",
      });
    }

    if (
      user_address !== undefined &&
      user_address !== user.user_address &&
      latitude == null &&
      longitude == null
    ) {
      const coords = await getGeocodeFromAdress(user_address);
      if (!coords)
        return res.status(400).json({ message: "Adresse introuvable" });
      ({ latitude, longitude } = coords);
    }

    if (password !== undefined && password !== null) {
      password = await hashPassword(password);
    }

    await userModel.updateUser(pool, {
      id,
      pseudo,
      first_name,
      name,
      password,
      latitude,
      longitude,
      user_address,
      search_radius_km,
    });

    return res.status(200).json({
      message: "User updated successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const patchRoleByAdmin = async (req, res) => {
  try {
    const { id, role_id } = req.val;

    const { status } = await userModel.updateUserRole(pool, {
      id,
      role_id,
      adminId: req.user.id,
    });

    switch (status) {
      case "FORBIDDEN":
        return res.status(403).json({
          message: "Admin privileges required",
        });

      case "NOT_FOUND":
        return res.status(404).json({
          message: "User not found",
        });

      case "ROLE_NOT_FOUND":
        return res.status(404).json({
          message: "Role not found",
        });

      case "LAST_ADMIN":
        return res.status(409).json({
          message: "The last admin cannot change his role",
        });

      case "OWN_ROLE":
        return res.status(403).json({
          message: "An admin cannot change his own role",
        });

      case "UPDATED":
        return res.status(200).json({
          message: "User updated successfully",
        });

      default:
        throw new Error("Unexpected status");
    }
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.val;

    const { status } = await userModel.deleteUser(pool, {
      id,
      actorId: req.user.id,
    });

    switch (status) {
      case "UNAUTHORIZED":
        return res.status(401).json({
          message: "User not found",
        });

      case "FORBIDDEN":
        return res.status(403).json({
          message: "Action not allowed",
        });

      case "NOT_FOUND":
        return res.status(404).json({
          message: "User not found",
        });

      case "ADMIN_PROTECTED":
        return res.status(403).json({
          message: "User is an admin so he cannot be deleted",
        });

      case "DELETED":
        return res.status(200).json({
          message: "User deleted successfully",
        });

      default:
        throw new Error("Unexpected status");
    }
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export {
  login,
  register,
  getUser,
  getAllUsers,
  getMe,
  patchUser,
  deleteUser,
  patchRoleByAdmin,
};
