export const createParticipation = async (
  SQLClient,
  { userId, publicationId },
) => {
  const client = await SQLClient.connect();

  try {
    await client.query("BEGIN ISOLATION LEVEL READ COMMITTED");

    const { rows: publications } = await client.query(
      `SELECT id, max_participants
       FROM publication
       WHERE id = $1
       FOR UPDATE`,
      [publicationId],
    );

    const publication = publications[0];

    if (!publication) {
      await client.query("ROLLBACK");
      return { status: "NOT_FOUND" };
    }

    const { rows: existingParticipations } = await client.query(
      `SELECT id
       FROM participation
       WHERE user_id = $1
       AND publication_id = $2`,
      [userId, publicationId],
    );

    if (existingParticipations.length > 0) {
      await client.query("ROLLBACK");
      return { status: "ALREADY_JOINED" };
    }

    const { rows } = await client.query(
      `SELECT COUNT(*)::integer AS total
       FROM participation
       WHERE publication_id = $1`,
      [publicationId],
    );

    if (rows[0].total >= publication.max_participants) {
      await client.query("ROLLBACK");
      return { status: "FULL" };
    }

    const { rows: participations } = await client.query(
      `INSERT INTO participation (user_id, publication_id)
       VALUES ($1, $2)
       RETURNING *`,
      [userId, publicationId],
    );

    await client.query("COMMIT");

    return {
      status: "CREATED",
      participation: participations[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const readAllParticipations = async (SQLClient) => {
  const { rows } = await SQLClient.query(
    `SELECT
       p.id,
       p.user_id,
       p.publication_id,
       p.joined_at,
       u.pseudo,
       pub.title AS publication_title
     FROM participation AS p
     JOIN "user" AS u ON u.id = p.user_id
     JOIN publication AS pub ON pub.id = p.publication_id
     ORDER BY p.id ASC`,
  );

  return rows;
};
