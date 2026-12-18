import { ROLES } from "../constants/roles.js";

export const isSystemRole = (role) => {
  return Object.values(ROLES).includes(role.label);
};
