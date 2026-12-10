import vine from "@vinejs/vine";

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
