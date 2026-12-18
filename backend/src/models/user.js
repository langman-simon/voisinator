import { ROLES } from "../constants/roles.js";

export const createUser = async (
  SQLClient,
  {
    role_id,
    pseudo,
    first_name,
    name,
    email,
    password,
    longitude,
    latitude,
    user_address,
    search_radius_km,
  },
) => {
  const { rows } = await SQLClient.query(
    `INSERT INTO "user" (
      role_id,
      pseudo,
      first_name,
      name,
      email,
      password_hash,
      longitude,
      latitude,
      user_address,
      search_radius_km
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      role_id,
      pseudo,
      first_name,
      name,
      email,
      password,
      longitude,
      latitude,
      user_address,
      search_radius_km,
    ],
  );
  return rows[0];
};

export const readUserById = async (SQLClient, { id }) => {
  const { rows } = await SQLClient.query(
    `SELECT
      u.id,
      u.role_id,
      u.pseudo,
      u.first_name,
      u.name,
      u.email,
      u.longitude,
      u.latitude,
      u.user_address,
      u.search_radius_km,
      u.created_at,
      r.label AS role_label
    FROM "user" AS u
    JOIN role AS r ON u.role_id = r.id
    WHERE u.id = $1`,
    [id],
  );

  return rows[0];
};

export const readAllUsers = async (SQLClient) => {
  const { rows } = await SQLClient.query(
    `SELECT
      u.id,
      u.role_id,
      u.pseudo,
      u.first_name,
      u.name,
      u.email,
      u.longitude,
      u.latitude,
      u.user_address,
      u.search_radius_km,
      u.created_at,
      r.label AS role_label
    FROM "user" AS u
    JOIN role AS r ON u.role_id = r.id
    ORDER BY u.id ASC`,
  );

  return rows;
};

export const readUserByEmail = async (SQLClient, { email }) => {
  const { rows } = await SQLClient.query(
    `SELECT
      id,
      role_id,
      pseudo,
      first_name,
      name,
      email,
      password_hash,
      longitude,
      latitude,
      user_address,
      search_radius_km,
      created_at
    FROM "user"
    WHERE email = $1`,
    [email],
  );
  return rows[0];
};

export const updateUser = async (
  SQLClient,
  {
    id,
    role_id,
    pseudo,
    first_name,
    name,
    password,
    longitude,
    latitude,
    user_address,
    search_radius_km,
  },
) => {
  const fields = {
    role_id,
    pseudo,
    first_name,
    name,
    password_hash: password,
    longitude,
    latitude,
    user_address,
    search_radius_km,
  };

  const fieldsToUpdate = [];
  const values = [];

  for (const [column, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null) {
      values.push(value);
      fieldsToUpdate.push(`${column} = $${values.length}`);
    }
  }

  if (fieldsToUpdate.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);

  const { rows } = await SQLClient.query(
    `UPDATE "user"
    SET ${fieldsToUpdate.join(", ")}
    WHERE id = $${values.length}`,
    values,
  );
  return rows[0];
};

export const deleteUser = async (SQLClient, { id, actorId }) => {
  const client = await SQLClient.connect();

  try {
    await client.query("BEGIN ISOLATION LEVEL READ COMMITTED");

    await lockAdminRole(client);

    const actor = await readUserById(client, { id: actorId });

    if (!actor) {
      await client.query("ROLLBACK");
      return { status: "UNAUTHORIZED" };
    }

    if (
      actor.role_label !== ROLES.ADMIN &&
      (actor.role_label !== ROLES.USER || actor.id !== id)
    ) {
      await client.query("ROLLBACK");
      return { status: "FORBIDDEN" };
    }

    const user = await readUserById(client, { id });

    if (!user) {
      await client.query("ROLLBACK");
      return { status: "NOT_FOUND" };
    }

    if (user.role_label === ROLES.ADMIN) {
      await client.query("ROLLBACK");
      return { status: "ADMIN_PROTECTED" };
    }

    const { rows: affectedPublications } = await client.query(
      `SELECT p.id
        FROM publication AS p
        WHERE p.user_id <> $1
        AND EXISTS (
                    SELECT 1
                    FROM participation AS part
                    WHERE part.publication_id = p.id
                    AND part.user_id = $1
                  )
      ORDER BY p.id
      FOR UPDATE OF p`,
      [id],
    );

    await client.query(
      `DELETE FROM participation
       WHERE user_id = $1
       OR publication_id IN (
         SELECT id
         FROM publication
         WHERE user_id = $1
       )`,
      [id],
    );

    for (const publication of affectedPublications) {
      await client.query(
        `UPDATE publication
            SET nb_participations = (
            SELECT COUNT(*)
            FROM participation
            WHERE publication_id = $1
        )
        WHERE id = $1`,
        [publication.id],
      );
    }

    await client.query(
      `DELETE FROM publication
       WHERE user_id = $1`,
      [id],
    );

    const { rowCount } = await client.query(
      `DELETE FROM "user"
       WHERE id = $1`,
      [id],
    );

    await client.query("COMMIT");

    return { status: rowCount > 0 ? "DELETED" : "NOT_FOUND" };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const checkIfUserExistByEmail = async (SQLClient, { email }) => {
  const { rows } = await SQLClient.query(
    `SELECT EXISTS(
      SELECT 1
      FROM "user"
      WHERE email = $1
    ) AS exists`,
    [email],
  );

  return rows[0].exists;
};

export const checkIfUserExistById = async (SQLClient, { id }) => {
  const { rows } = await SQLClient.query(
    `SELECT EXISTS(
      SELECT 1
      FROM "user"
      WHERE id = $1
    ) AS exists`,
    [id],
  );

  return rows[0].exists;
};

export const countAdmins = async (SQLClient) => {
  const { rows } = await SQLClient.query(
    `SELECT COUNT(*)::int AS admin_count
     FROM "user" AS u
     JOIN role AS r ON r.id = u.role_id
     WHERE r.label = $1`,
    ["admin"],
  );

  return rows[0].admin_count;
};

export const lockAdminRole = async (SQLClient) => {
  await SQLClient.query(
    `SELECT id
     FROM role
     WHERE label = $1
     FOR UPDATE`,
    ["admin"],
  );
};

export const updateUserRole = async (SQLClient, { id, role_id, adminId }) => {
  const client = await SQLClient.connect();

  try {
    await client.query("BEGIN ISOLATION LEVEL READ COMMITTED");

    await lockAdminRole(client);

    const admin = await readUserById(client, { id: adminId });

    if (admin?.role_label !== ROLES.ADMIN) {
      await client.query("ROLLBACK");
      return { status: "FORBIDDEN" };
    }

    const user = await readUserById(client, { id });

    if (!user) {
      await client.query("ROLLBACK");
      return { status: "NOT_FOUND" };
    }

    if (
      user.role_label === ROLES.ADMIN &&
      Number(role_id) !== Number(user.role_id)
    ) {
      const adminCount = await countAdmins(client);

      if (adminCount === 1) {
        await client.query("ROLLBACK");
        return { status: "LAST_ADMIN" };
      }

      if (user.id === admin.id) {
        await client.query("ROLLBACK");
        return { status: "OWN_ROLE" };
      }
    }

    await updateUser(client, { id, role_id });

    await client.query("COMMIT");

    return { status: "UPDATED" };
  } catch (error) {
    await client.query("ROLLBACK");
    if (error.code === "23503") {
      return { status: "ROLE_NOT_FOUND" };
    }
    throw error;
  } finally {
    client.release();
  }
};
