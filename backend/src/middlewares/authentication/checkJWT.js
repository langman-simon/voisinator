import jwt from "jsonwebtoken";
import * as userModel from "../../models/user.js";
import { pool } from "../../database/db.js";

/**
 * @swagger
 * components:
 *   responses:
 *     UnauthorizedError:
 *       description: Authentication failed
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *           examples:
 *             missingHeader:
 *               value:
 *                 message: Missing authorization header
 *             invalidFormat:
 *               value:
 *                 message: Invalid authorization format
 *             invalidToken:
 *               value:
 *                 message: Invalid or expired token
 *             userNotFound:
 *               value:
 *                 message: User not found
 */
export const checkJWT = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      message: "Missing authorization header",
    });
  }

  if (!authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Invalid authorization format",
    });
  }

  const token = authorization.split(" ")[1];

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  try {
    const user = await userModel.readUserById(pool, {
      id: decoded.id,
    });

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = {
      id: user.id,
      pseudo: user.pseudo,
      email: user.email,
      role_id: user.role_id,
      role_label: user.role_label,
    };

    return next();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
