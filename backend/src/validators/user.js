import vine from "@vinejs/vine";

const createUserValidator = vine.create({
  pseudo: vine.string().trim().minLength(1).maxLength(50),
  first_name: vine.string().trim().minLength(1).maxLength(50),
  name: vine.string().trim().minLength(1).maxLength(50),
  email: vine.string().email().maxLength(100),
  password: vine
    .string()
    .trim()
    .minLength(1)
    .maxLength(18)
    .confirmed({ as: "password_confirmation" }),
  longitude: vine.number().range([-180, 180]).optional(),
  latitude: vine.number().range([-90, 90]).optional(),
  user_address: vine.string().trim().minLength(1).maxLength(255),
  search_radius_km: vine.number().withoutDecimals().min(1).max(30),
});

const patchUserValidator = vine.create({
  pseudo: vine.string().trim().minLength(1).maxLength(50).optional(),
  first_name: vine.string().trim().minLength(1).maxLength(50).optional(),
  name: vine.string().trim().minLength(1).maxLength(50).optional(),
  password: vine
    .string()
    .trim()
    .minLength(1)
    .maxLength(18)
    .confirmed({ as: "password_confirmation" })
    .optional(),
  longitude: vine.number().range([-180, 180]).optional(),
  latitude: vine.number().range([-90, 90]).optional(),
  user_address: vine.string().trim().minLength(1).maxLength(255).optional(),
  search_radius_km: vine.number().withoutDecimals().min(1).max(30).optional(),
});

const patchRoleByAdminValidator = vine.create({
  role_id: vine.number().withoutDecimals().positive(),
});

export { createUserValidator, patchUserValidator, patchRoleByAdminValidator };
