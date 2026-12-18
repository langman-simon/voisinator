export const createPublication = async (
  SQLClient,
  {
    userId,
    categoryId,
    title,
    description,
    eventStartAt,
    eventEndAt,
    longitude,
    latitude,
    eventAddress,
    maxParticipants,
    coverImage,
  },
) => {
  const result = await SQLClient.query(
    "INSERT INTO publication (user_id, category_id, title, description, event_start_at, event_end_at, longitude, latitude, event_address, max_participants, cover_image) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *",
    [
      userId,
      categoryId,
      title,
      description,
      eventStartAt,
      eventEndAt,
      longitude,
      latitude,
      eventAddress,
      maxParticipants,
      coverImage,
    ],
  );
  const rows = result.rows ?? result;
  return rows[0] ?? null;
};

export const updatePublication = async (
  SQLClient,
  {
    id,
    categoryId,
    title,
    description,
    eventStartAt,
    eventEndAt,
    longitude,
    latitude,
    eventAddress,
    maxParticipants,
    coverImage,
  },
) => {
  const fieldsToUpdate = [];
  const values = [];

  if (categoryId !== undefined && categoryId !== null) {
    values.push(categoryId);
    fieldsToUpdate.push(`category_id = $${values.length}`);
  }
  if (title !== undefined && title !== null) {
    values.push(title);
    fieldsToUpdate.push(`title = $${values.length}`);
  }
  if (description !== undefined && description !== null) {
    values.push(description);
    fieldsToUpdate.push(`description = $${values.length}`);
  }
  if (eventStartAt !== undefined && eventStartAt !== null) {
    values.push(eventStartAt);
    fieldsToUpdate.push(`event_start_at = $${values.length}`);
  }
  if (eventEndAt !== undefined && eventEndAt !== null) {
    values.push(eventEndAt);
    fieldsToUpdate.push(`event_end_at = $${values.length}`);
  }
  if (longitude !== undefined && longitude !== null) {
    values.push(longitude);
    fieldsToUpdate.push(`longitude = $${values.length}`);
  }
  if (latitude !== undefined && latitude !== null) {
    values.push(latitude);
    fieldsToUpdate.push(`latitude = $${values.length}`);
  }
  if (eventAddress !== undefined && eventAddress !== null) {
    values.push(eventAddress);
    fieldsToUpdate.push(`event_address = $${values.length}`);
  }
  if (maxParticipants !== undefined && maxParticipants !== null) {
    values.push(maxParticipants);
    fieldsToUpdate.push(`max_participants = $${values.length}`);
  }
  if (coverImage !== undefined && coverImage !== null) {
    values.push(coverImage);
    fieldsToUpdate.push(`cover_image = $${values.length}`);
  }

  if (fieldsToUpdate.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);
  const query = `UPDATE publication SET ${fieldsToUpdate.join(
    ", ",
  )} WHERE id = $${values.length}`;

  await SQLClient.query(query, values);
};

export const findPublicationById = async (SQLClient, { id, userId }) => {
  const { rows } = await SQLClient.query(
    `SELECT p.*,
       c.label AS category_label,
       EXISTS (
         SELECT 1 FROM participation
         WHERE publication_id = p.id AND user_id = $2
       ) AS is_participating
     FROM publication p
     JOIN category c ON c.id = p.category_id
     WHERE p.id = $1`,
    [id, userId ?? null],
  );
  return rows[0];
};

export const findPublicationsByTitle = async (SQLClient, { title }) => {
  const { rows } = await SQLClient.query(
    "SELECT * FROM publication WHERE title = $1",
    [title],
  );
  return rows;
};

export const findPublicationsByUserId = async (
  SQLClient,
  { userId, search },
) => {
  const { rows } = await SQLClient.query(
    `SELECT p.*, 
    c.label AS category_label
     FROM publication p
     JOIN category c ON c.id = p.category_id
     WHERE p.user_id = $1
       AND ($2::text IS NULL
            OR p.title ILIKE '%' || $2::text || '%'
            OR p.description ILIKE '%' || $2::text || '%')
     ORDER BY p.event_start_at DESC`,
    [userId, search ?? null],
  );
  return rows;
};

export const findPublicationsByCategory = async (SQLClient, { categoryId }) => {
  const { rows } = await SQLClient.query(
    "SELECT * from publication WHERE category_id = $1",
    [categoryId],
  );
  return rows;
};

export const findPublicationsByRadius = async (
  SQLClient,
  { latitude, longitude, kmRadius },
) => {
  /*Query made by AI*/
  const { rows } = await SQLClient.query(
    `SELECT * FROM (
       SELECT *,
         6371 * acos(LEAST(1,
           cos(radians($1)) * cos(radians(latitude)) *
           cos(radians(longitude) - radians($2)) +
           sin(radians($1)) * sin(radians(latitude))
         )) AS "distanceKm"
       FROM publication
     ) AS p
     WHERE "distanceKm" <= $3
     ORDER BY "distanceKm"`,
    [latitude, longitude, kmRadius],
  );
  return rows;
};

export const deletePublication = async (SQLClient, { id }) => {
  const { rowCount } = await SQLClient.query(
    "DELETE FROM publication WHERE id = $1",
    [id],
  );
  return rowCount > 0;
};

export const findPublicationsForExplore = async (
  SQLClient,
  { latitude, longitude, kmRadius, search, categoryId, userId },
) => {
  const { rows } = await SQLClient.query(
    `SELECT * FROM (
       SELECT p.*,
         c.label AS category_label,
         6371 * acos(LEAST(1,
           cos(radians($1)) * cos(radians(p.latitude)) *
           cos(radians(p.longitude) - radians($2)) +
           sin(radians($1)) * sin(radians(p.latitude))
         )) AS "distanceKm"
       FROM publication p
       JOIN category c ON c.id = p.category_id
       WHERE p.event_end_at >= NOW()
         AND p.user_id <> $6
         AND ($4::text IS NULL OR p.title ILIKE '%' || $4::text || '%')
         AND ($5::int IS NULL OR p.category_id = $5::int)
     ) AS p
     WHERE "distanceKm" <= $3
     ORDER BY event_start_at ASC`,
    [latitude, longitude, kmRadius, search ?? null, categoryId ?? null, userId],
  );
  return rows;
};

export const joinPublication = async (SQLClient, { userId, publicationId }) => {
  const { rows } = await SQLClient.query(
    `WITH updated AS (
       UPDATE publication
       SET nb_participations = nb_participations + 1
       WHERE id = $2
         AND user_id <> $1
         AND nb_participations < max_participants
         AND event_end_at >= NOW()
         AND NOT EXISTS (
           SELECT 1 FROM participation
           WHERE user_id = $1 AND publication_id = $2
         )
       RETURNING id
     )
     INSERT INTO participation (user_id, publication_id)
     SELECT $1, id FROM updated
     RETURNING *`,
    [userId, publicationId],
  );
  return rows[0] ?? null;
};

export const leavePublication = async (
  SQLClient,
  { userId, publicationId },
) => {
  const { rows } = await SQLClient.query(
    `WITH deleted AS (
       DELETE FROM participation
       WHERE user_id = $1 AND publication_id = $2
       RETURNING publication_id
     )
     UPDATE publication
     SET nb_participations = nb_participations - 1
     WHERE id IN (SELECT publication_id FROM deleted)
     RETURNING id`,
    [userId, publicationId],
  );
  return rows.length > 0;
};

export const isParticipating = async (SQLClient, { userId, publicationId }) => {
  const { rows } = await SQLClient.query(
    "SELECT 1 FROM participation WHERE user_id = $1 AND publication_id = $2",
    [userId, publicationId],
  );
  return rows.length > 0;
};

export const findAllPublicationsForAdmin = async (SQLClient) => {
  const { rows } = await SQLClient.query(
    `SELECT p.id, p.title, p.description, p.event_start_at, p.event_end_at,
            p.event_address, p.max_participants, p.nb_participations,
            p.cover_image, p.created_at,
            p.category_id, c.label AS category_label,
            p.user_id, u.pseudo AS author_pseudo
     FROM publication p
     JOIN category c ON c.id = p.category_id
     JOIN "user" u ON u.id = p.user_id
     ORDER BY p.created_at DESC`,
  );
  return rows;
};
