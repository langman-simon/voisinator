import jwt from "jsonwebtoken";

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
export const checkJWT = (req, res, next) => {
  try {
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

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
