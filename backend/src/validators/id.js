import vine from "@vinejs/vine";

/**
 * @swagger
 * components:
 *   parameters:
 *     IdParameter:
 *       name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: integer
 *         example: 1
 */
export const idValidator = vine.create({
  id: vine.number().withoutDecimals().positive(),
});
