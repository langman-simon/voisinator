import { errors } from "@vinejs/vine";

/**
 * @swagger
 * components:
 *   responses:
 *     ValidationError:
 *       description: Validation failed
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [errors]
 *             properties:
 *               errors:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: The label field must be defined
 *                     rule:
 *                       type: string
 *                       example: required
 *                     field:
 *                       type: string
 *                       example: label
 */
export const validate = (validator, type) => {
  return async (req, res, next) => {
    try {
      let validatedData;
      if (type === "params") {
        validatedData = await validator.validate(req.params);
      }
      if (type === "body") {
        validatedData = await validator.validate(req.body);
      }
      req.val = {
        ...(req.val ?? {}),
        ...validatedData,
      };
      next();
    } catch (error) {
      if (error instanceof errors.E_VALIDATION_ERROR) {
        return res.status(400).json({ errors: error.messages });
      }

      next(error);
    }
  };
};
