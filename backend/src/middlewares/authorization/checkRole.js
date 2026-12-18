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
  return (req, res, next) => {
    const user = req.authenticatedUser;

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!roleList.includes(user.role_label)) {
      return res.status(403).json({
        message: "Action or page not allowed",
      });
    }

    return next();
  };
};
