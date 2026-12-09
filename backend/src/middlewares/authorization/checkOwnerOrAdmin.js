import { ROLES } from "../../constants/roles.js";

export const checkOwnerOrAdmin = (req, res, next) => {
  const user = req.authenticatedUser;

  if (!user) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const isAdmin = user.role_label === ROLES.ADMIN;
  const isOwner = user.id === req.val.id;

  if (!isAdmin && !isOwner) {
    return res.status(403).json({
      message: "Action not allowed",
    });
  }

  return next();
};
