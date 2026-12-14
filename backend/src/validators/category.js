import vine from "@vinejs/vine";

/**
 * @swagger
 * components:
 *   schemas:
 *     CategoryUpdateInput:
 *       type: object
 *       minProperties: 1
 *       properties:
 *         label:
 *           type: string
 *           maxLength: 50
 *           example: Sport
 *         description:
 *           type: string
 *           maxLength: 255
 *           example: Activités sportives
 *         icon:
 *           type: string
 *           maxLength: 100
 *           example: football-outline
 *         icon_color:
 *           type: string
 *           example: '#43836A'
 *         icon_background:
 *           type: string
 *           example: '#E8F3ED'
 *     CategoryCreateInput:
 *       allOf:
 *         - $ref: '#/components/schemas/CategoryUpdateInput'
 *         - type: object
 *           required:
 *             - label
 *             - description
 *             - icon
 *             - icon_color
 *             - icon_background
 */

const createCategorySchema = vine.create({
  label: vine.string().trim().maxLength(50),
  description: vine.string().trim().maxLength(255),
  icon: vine.string().trim().maxLength(100),
  icon_color: vine.string().trim().hexCode(),
  icon_background: vine.string().trim().hexCode(),
});

const patchCategorySchema = vine.create({
  label: vine.string().trim().maxLength(50).optional(),
  description: vine.string().trim().maxLength(255).optional(),
  icon: vine.string().trim().maxLength(100).optional(),
  icon_color: vine.string().trim().hexCode().optional(),
  icon_background: vine.string().trim().hexCode().optional(),
});

export { createCategorySchema, patchCategorySchema };
