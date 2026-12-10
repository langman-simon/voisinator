import { getAllUsers } from "./userService.js";

export function rolesFromUsers(users) {
  const roles = new Map();
  for (const user of users) {
    if (user.role_id == null || !user.role_label) continue;
    const id = Number(user.role_id);
    const role = roles.get(id) || { id, label: user.role_label, users_count: 0 };
    role.users_count += 1;
    roles.set(id, role);
  }
  return [...roles.values()].sort((a, b) => a.id - b.id);
}

export const getAllRoles = async (token, signal) =>
  rolesFromUsers(await getAllUsers(token, signal));
