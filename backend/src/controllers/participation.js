import * as participationModel from "../models/participation.js";
import { pool } from "../database/db.js";

const createParticipation = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const { id: publicationId } = req.val;

    const result = await participationModel.createParticipation(pool, {
      userId,
      publicationId,
    });

    switch (result.status) {
      case "NOT_FOUND":
        return res.status(404).json({
          message: "Publication not found",
        });

      case "ALREADY_JOINED":
        return res.status(409).json({
          message: "User already registered for this publication",
        });

      case "FULL":
        return res.status(409).json({
          message: "Maximum number of participants reached",
        });

      case "CREATED":
        return res.status(201).json({
          message: "Participation created successfully",
          participation: result.participation,
        });

      default:
        return res.status(500).json({
          message: "Internal server error",
        });
    }
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const getAllParticipations = async (req, res) => {
  try {
    const participations = await participationModel.readAllParticipations(pool);
    return res.status(200).json(participations);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { createParticipation, getAllParticipations };
