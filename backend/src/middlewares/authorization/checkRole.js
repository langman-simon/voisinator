import * as userModel from "../../models/user.js";
import { pool } from "../../database/db.js";

/**
 * @swagger
 * components:
 *   responses:
 *     ForbiddenError:
 *       description: Insufficient permissions
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: Action or page not allowed
 *     ProtectedInternalServerError:
 *       description: Internal server error
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - type: object
 *                 required: [message]
 *                 properties:
 *                   message:
 *                     type: string
 *                     example: Internal server error
 *               - type: object
 *                 required: [error]
 *                 properties:
 *                   error:
 *                     type: string
 *                     example: Failed to fetch roles
 */
export const checkRole = (...roleList) => {
  return async (req, res, next) => {
    try {
      const user = await userModel.readUserById(pool, {
        id: req.user.id,
      });

      if (!user) {
        return res.status(401).json({
          message: "User not found",
        });
      }

      if (!roleList.includes(user.role_label)) {
        return res.status(403).json({
          message: "Action or page not allowed",
        });
      }

      req.authenticatedUser = user;

      return next();
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        message: "Internal server error",
      });
    }
  };
};
