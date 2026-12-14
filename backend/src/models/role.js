// suppresion d'une partie des CRUD avec l'IA.
export const readRoles = async (SQLClient) => {
  const { rows } = await SQLClient.query("SELECT * FROM role ORDER BY id");
  return rows;
};

export const readRole = async (SQLClient, id) => {
  const { rows } = await SQLClient.query("SELECT * FROM role WHERE id = $1", [
    id,
  ]);
  return rows[0];
};

export const readRoleByLabel = async (SQLClient, label) => {
  const { rows } = await SQLClient.query(
    "SELECT id FROM role WHERE label = $1",
    [label],
  );
  return rows[0];
};
