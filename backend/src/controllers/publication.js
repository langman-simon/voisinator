import * as publicationModel from "../models/publication.js";
import * as publicationService from "../services/geolocalisation.js";
import * as userModel from "../models/user.js";
import { pool } from "../database/db.js";

const addPublication = async (req, res) => {
  const {
    categoryId,
    title,
    description,
    eventStartAt,
    eventEndAt,
    eventAddress,
    maxParticipants,
    coverImage,
  } = req.body;

  const userId = req.user.id;

  if (
    !categoryId ||
    !title ||
    !eventStartAt ||
    !eventEndAt ||
    !eventAddress ||
    !maxParticipants
  ) {
    return res.status(400).json({ message: "Champs obligatoires manquants" });
  }

  try {
    const coords = await publicationService.getGeocodeFromAdress(eventAddress);
    if (!coords) {
      return res.status(400).json({ message: "Adresse introuvable" });
    }

    const publication = await publicationModel.createPublication(pool, {
      userId,
      categoryId,
      title,
      description,
      eventStartAt,
      eventEndAt,
      eventAddress,
      longitude: coords.longitude,
      latitude: coords.latitude,
      maxParticipants,
      coverImage,
    });
    return res.status(201).json(publication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const patchPublication = async (req, res) => {
  const id = req.params.id;
  const {
    categoryId,
    title,
    description,
    eventStartAt,
    eventEndAt,
    eventAddress,
    maxParticipants,
    coverImage,
  } = req.body;

  try {
    const publication = await publicationModel.findPublicationById(pool, {
      id,
    });

    if (!publication) {
      return res.status(404).json({ message: "Publication not found" });
    }

    if (publication.user_id !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Vous n'êtes pas l'auteur de cette publication" });
    }

    /*Will be undefined if no changes --> keep the last address*/
    let longitude;
    let latitude;

    /*Need it if the user want to change the address, have to recalculate it*/
    if (eventAddress != null && eventAddress !== publication.event_address) {
      const coords =
        await publicationService.getGeocodeFromAdress(eventAddress);
      if (!coords) {
        return res.status(400).json({ message: "Adresse introuvable" });
      }
      longitude = coords.longitude;
      latitude = coords.latitude;
    }

    await publicationModel.updatePublication(pool, {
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
    });
    return res.status(200).json({ message: "Publication mise à jour !" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const deletePublication = async (req, res) => {
  const id = req.params.id;
  try {
    const publication = await publicationModel.findPublicationById(pool, {
      id,
    });

    if (!publication) {
      return res.status(404).json({ message: "Publication introuvable" });
    }

    if (publication.user_id !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Vous n'êtes pas l'auteur de cette publication" });
    }

    await publicationModel.deletePublication(pool, { id });
    return res.status(200).json({ message: "Publication supprimée" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const findPublicationById = async (req, res) => {
  const id = req.params.id;
  const userId = req.user.id;
  try {
    const publication = await publicationModel.findPublicationById(pool, {
      id,
      userId,
    });
    if (!publication)
      return res.status(404).json({ message: "Publication introuvable" });
    return res.status(200).json(publication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const findPublicationsByTitle = async (req, res) => {
  const title = req.params.title;
  try {
    const publication = await publicationModel.findPublicationsByTitle(pool, {
      title,
    });
    if (!publication)
      return res.status(404).json({ message: "Publication introuvable" });
    return res.status(200).json(publication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const findPublicationByUserId = async (req, res) => {
  const userId = req.params.userId;
  try {
    const publication = await publicationModel.findPublicationsByUserId(pool, {
      userId,
    });
    if (!publication)
      return res.status(404).json({ message: "Publication introuvable" });
    return res.status(200).json(publication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const findPublicationByCategoryId = async (req, res) => {
  const categoryId = req.params.categoryId;
  try {
    const publication = await publicationModel.findPublicationByCategoryId(
      pool,
      { categoryId },
    );
    if (!publication)
      return res.status(404).json({ message: "Publication introuvable" });
    return res.status(200).json(publication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const findPublicationsByRadius = async (req, res) => {
  const { latitude, longitude, kmRadius } = req.params;

  try {
    const publications = await publicationModel.findPublicationsByRadius(pool, {
      latitude,
      longitude,
      kmRadius,
    });
    if (!publications)
      return res
        .status(404)
        .json({ message: "Aucun évènement dans votre rayon de recherche" });
    return res.status(200).json(publications);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

//Made by ai
const findPublicationsForExplore = async (
  SQLClient,
  { latitude, longitude, kmRadius, search, categoryId },
) => {
  const { rows } = await SQLClient.query(
    `SELECT * FROM (
       SELECT p.*,
         c.label AS category_label,
         c.color AS category_color,
         6371 * acos(LEAST(1,
           cos(radians($1)) * cos(radians(p.latitude)) *
           cos(radians(p.longitude) - radians($2)) +
           sin(radians($1)) * sin(radians(p.latitude))
         )) AS "distanceKm"
       FROM publication p
       JOIN category c ON c.id = p.category_id
       WHERE p.event_end_at >= NOW()
         AND ($4::text IS NULL OR p.title ILIKE '%' || $4 || '%')
         AND ($5::int IS NULL OR p.category_id = $5)
     ) AS r
     WHERE "distanceKm" <= $3
     ORDER BY event_start_at ASC`,
    [latitude, longitude, kmRadius, search, categoryId],
  );
  return rows;
};

//Made by ai
const explorePublications = async (req, res) => {
  try {
    const user = await userModel.readUserById(pool, { id: req.user.id });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const kmRadius = Number(req.query.radiusKm) || user.search_radius_km;
    const search = req.query.search?.trim() || null;
    const categoryId = req.query.categoryId
      ? Number(req.query.categoryId)
      : null;
    const publications = await publicationModel.findPublicationsForExplore(
      pool,
      {
        latitude: user.latitude,
        longitude: user.longitude,
        kmRadius,
        search,
        categoryId,
        userId: req.user.id,
      },
    );

    return res.status(200).json(publications);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

const participate = async (req, res) => {
  try {
    const publicationId = Number(req.params.id);
    const userId = req.user.id;

    const participation = await publicationModel.joinPublication(pool, {
      userId,
      publicationId,
    });

    if (participation) {
      return res.status(201).json({ message: "Participation enregistrée" });
    }

    // Échec : on cherche la raison pour répondre clairement
    const publication = await publicationModel.findPublicationById(pool, {
      id: publicationId,
    });
    if (!publication) {
      return res.status(404).json({ message: "Publication introuvable" });
    }
    if (publication.user_id === userId) {
      return res
        .status(403)
        .json({ message: "Tu es l'auteur de cet événement" });
    }
    if (
      await publicationModel.isParticipating(pool, { userId, publicationId })
    ) {
      return res
        .status(409)
        .json({ message: "Tu participes déjà à cet événement" });
    }
    if (publication.nb_participations >= publication.max_participants) {
      return res.status(409).json({ message: "Événement complet" });
    }
    return res.status(409).json({ message: "Événement terminé" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const unparticipate = async (req, res) => {
  try {
    const removed = await publicationModel.leavePublication(pool, {
      userId: req.user.id,
      publicationId: Number(req.params.id),
    });
    if (!removed) {
      return res
        .status(404)
        .json({ message: "Tu ne participes pas à cet événement" });
    }
    return res.status(200).json({ message: "Participation annulée" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const myPublications = async (req, res) => {
  try {
    const search = req.query.search?.trim() || null;
    const publications = await publicationModel.findPublicationsByUserId(pool, {
      userId: req.user.id,
      search,
    });
    return res.status(200).json(publications);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getAllPublicationsAdmin = async (req, res) => {
  try {
    const publications =
      await publicationModel.findAllPublicationsForAdmin(pool);
    return res.status(200).json(publications);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const adminDeletePublication = async (req, res) => {
  try {
    const deleted = await publicationModel.deletePublication(pool, {
      id: Number(req.params.id),
    });
    if (!deleted) {
      return res.status(404).json({ message: "Publication introuvable" });
    }
    return res.status(200).json({ message: "Publication supprimée" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export {
  addPublication,
  patchPublication,
  deletePublication,
  findPublicationById,
  findPublicationsByTitle,
  findPublicationByUserId,
  findPublicationByCategoryId,
  findPublicationsByRadius,
  findPublicationsForExplore,
  explorePublications,
  participate,
  unparticipate,
  myPublications,
  getAllPublicationsAdmin,
  adminDeletePublication,
};
