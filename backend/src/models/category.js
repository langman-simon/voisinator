export const readCategories = async (SQLClient) => {
  const { rows } = await SQLClient.query("SELECT * FROM category ORDER BY id");
  return rows;
};

export const readCategory = async (SQLClient, id) => {
  const { rows } = await SQLClient.query(
    "SELECT * FROM category WHERE id = $1",
    [id],
  );
  return rows[0];
};

export const createCategory = async (
  SQLClient,
  label,
  description,
  icon,
  icon_color,
  icon_background,
) => {
  const { rows } = await SQLClient.query(
    "INSERT INTO category (label, description, icon, icon_color, icon_background) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [label, description, icon, icon_color, icon_background],
  );
  return rows[0];
};

export const updateCategory = async (
  SQLClient,
  id,
  label,
  description,
  icon,
  icon_color,
  icon_background,
) => {
  const fieldsToUpdate = [];
  const values = [];

  if (label !== undefined && label !== null) {
    values.push(label);
    fieldsToUpdate.push(`label = $${values.length}`);
  }

  if (description !== undefined && description !== null) {
    values.push(description);
    fieldsToUpdate.push(`description = $${values.length}`);
  }

  if (icon !== undefined && icon !== null) {
    values.push(icon);
    fieldsToUpdate.push(`icon = $${values.length}`);
  }

  if (icon_color !== undefined && icon_color !== null) {
    values.push(icon_color);
    fieldsToUpdate.push(`icon_color = $${values.length}`);
  }

  if (icon_background !== undefined && icon_background !== null) {
    values.push(icon_background);
    fieldsToUpdate.push(`icon_background = $${values.length}`);
  }

  if (fieldsToUpdate.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);

  const query = `
  UPDATE category
  SET ${fieldsToUpdate.join(", ")}
  WHERE id = $${values.length}
  RETURNING *
  `;

  const { rows } = await SQLClient.query(query, values);
  return rows[0];
};

export const deleteCategory = async (SQLClient, id) => {
  return await SQLClient.query("DELETE FROM category WHERE id = $1", [id]);
};
