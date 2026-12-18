import * as CategoryModel from "../models/category.js";
import { pool } from "../database/db.js";

/**
 * @swagger
 * components:
 *   responses:
 *     InternalServerError:
 *       description: Internal server error
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Failed to fetch categories
 */
export const getAllCategories = async (req, res) => {
  try {
    const categories = await CategoryModel.readCategories(pool);
    res.status(200).json(categories);
  } catch (error) {
    console.error("Error PostgreSQL:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     CategoryNotFound:
 *       description: Category not found
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Category not found
 */
export const getCategory = async (req, res) => {
  try {
    const category = await CategoryModel.readCategory(pool, req.val.id);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch category" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     CategoryAlreadyExists:
 *       description: Category already exists
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Category with this label already exists
 */
export const createCategory = async (req, res) => {
  try {
    const { label, description, icon, icon_color, icon_background } = req.val;

    const category = await CategoryModel.createCategory(
      pool,
      label,
      description,
      icon,
      icon_color,
      icon_background,
    );
    res.status(201).json(category);
  } catch (error) {
    if (error.code === "23505") {
      // Unique violation
      return res
        .status(409)
        .json({ error: "Category with this label already exists" });
    }
    res.status(500).json({ error: "Failed to create category" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     CategoryUpdateBadRequest:
 *       description: Validation failed or no fields to update
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - $ref: '#/components/responses/ValidationError/content/application~1json/schema'
 *               - type: object
 *                 required: [error]
 *                 properties:
 *                   error:
 *                     type: string
 *                     example: No fields to update
 */
export const updateCategory = async (req, res) => {
  try {
    const { label, description, icon, icon_color, icon_background } = req.val;
    if (
      [label, description, icon, icon_color, icon_background].every(
        (value) => value == null,
      )
    ) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const category = await CategoryModel.updateCategory(
      pool,
      req.val.id,
      label,
      description,
      icon,
      icon_color,
      icon_background,
    );
    if (!category) {
      return res.status(404).json({
        error: "Category not found",
      });
    }
    res.status(200).json(category);
  } catch (error) {
    if (error.code === "23505") {
      // Unique violation
      return res
        .status(409)
        .json({ error: "Category with this label already exists" });
    }
    res.status(500).json({ error: "Failed to update category" });
  }
};

/**
 * @swagger
 * components:
 *   responses:
 *     CategoryDeleteConflict:
 *       description: Category is being used in a publication
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [error]
 *             properties:
 *               error:
 *                 type: string
 *                 example: Category is being used in a publication and cannot be deleted
 */
export const deleteCategory = async (req, res) => {
  try {
    const result = await CategoryModel.deleteCategory(pool, req.val.id);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Category not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    if (error.code === "23503") {
      // Foreign key violation
      return res.status(409).json({
        error: "Category is being used in a publication and cannot be deleted",
      });
    }
    res.status(500).json({ error: "Failed to delete category" });
  }
};
