import vine from "@vinejs/vine";

/**
 * @swagger
 * components:
 *   schemas:
 *     RoleInput:
 *       type: object
 *       required:
 *         - label
 *       properties:
 *         label:
 *           type: string
 *           maxLength: 30
 *           example: moderator
 */

const createRoleSchema = vine.create({
  label: vine.string().trim().maxLength(30),
});

const patchRoleSchema = vine.create({
  label: vine.string().trim().maxLength(30),
});

export { createRoleSchema, patchRoleSchema };
